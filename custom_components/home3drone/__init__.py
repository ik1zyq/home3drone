import os
import base64
import binascii
import json
import time
import logging

from homeassistant.core import HomeAssistant
from homeassistant.components.http import HomeAssistantView, StaticPathConfig
import homeassistant.helpers.config_validation as cv

_LOGGER = logging.getLogger(__name__)
DOMAIN = "home3drone"
CONFIG_SCHEMA = cv.empty_config_schema(DOMAIN)

# indirizzo da cui l'integrazione serve l'editor (cartella "www" qui accanto)
URL_EDITOR = "/home3drone_app"
# indirizzo da cui si servono le immagini (cartella /config/home3drone/immagini)
URL_IMMAGINI = "/home3drone_img"

def _leggi_versione():
    """Versione dal manifest: finisce nell'indirizzo del pannello, così dopo ogni aggiornamento il browser non riusa la pagina vecchia."""
    try:
        with open(os.path.join(os.path.dirname(__file__), "manifest.json"), encoding="utf-8") as f:
            return str(json.load(f).get("version", "0"))
    except Exception:
        return "0"


VERSIONE = _leggi_versione()

VUOTA = {"ts": 0, "s": {"v": 1, "walls": [], "openings": [], "rooms": [], "devs": []}}
PIANTA_MAX = 5 * 1024 * 1024  # 5 MB: una pianta vera pesa poche decine di KB
MSG_ADMIN = "Solo gli amministratori di Home Assistant possono modificare le piante"


def _admin(request):
    """True solo se chi chiama è un utente amministratore di Home Assistant (sicurezza: gli altri possono solo leggere)."""
    u = request.get("hass_user")
    return bool(u is not None and getattr(u, "is_admin", False))


def _pianta_valida(d):
    """La pianta deve avere la forma {ts, s:{walls:[...], openings:[...]}}: altro non viene salvato."""
    return (
        isinstance(d, dict)
        and "ts" in d
        and isinstance(d.get("s"), dict)
        and isinstance(d["s"].get("walls"), list)
        and isinstance(d["s"].get("openings"), list)
    )


def _registra_pannello(hass: HomeAssistant):
    """Voce "Home3Drone" nel menu laterale (se fallisce, il resto funziona lo stesso)."""
    try:
        from homeassistant.components import frontend

        frontend.async_register_built_in_panel(
            hass,
            "iframe",
            sidebar_title="Home3Drone",
            sidebar_icon="mdi:quadcopter",
            frontend_url_path="home3drone",
            config={"url": URL_EDITOR + "/index.html?v=" + VERSIONE},
            require_admin=False,
        )
    except Exception as e:
        # tipico: pannello già registrato (riga yaml + integrazione aggiunta insieme)
        _LOGGER.debug("Home3Drone: voce di menu non registrata: %s", e)


async def async_setup(hass: HomeAssistant, config: dict):
    data_dir = hass.config.path("home3drone")
    await hass.async_add_executor_job(os.makedirs, data_dir, 0o755, True)
    img_dir = os.path.join(data_dir, "immagini")
    await hass.async_add_executor_job(os.makedirs, img_dir, 0o755, True)
    hass.http.register_view(Home3DroneDataView(hass, data_dir))
    hass.http.register_view(Home3DronePlansView(hass, data_dir))
    hass.http.register_view(Home3DroneImageView(hass, img_dir))
    try:
        await hass.http.async_register_static_paths(
            [StaticPathConfig(URL_IMMAGINI, img_dir, cache_headers=False)]
        )
    except Exception as e:
        _LOGGER.error("Home3Drone: impossibile servire le immagini: %s", e)

    # serve l'editor: http://IP-di-HA:8123/home3drone_app/index.html
    www = os.path.join(os.path.dirname(__file__), "www")
    try:
        await hass.http.async_register_static_paths(
            [StaticPathConfig(URL_EDITOR, www, cache_headers=False)]
        )
    except Exception as e:
        _LOGGER.error("Home3Drone: impossibile servire l'editor: %s", e)

    # vecchio modo: riga "home3drone:" in configuration.yaml
    if DOMAIN in config:
        _registra_pannello(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry):
    """Nuovo modo: integrazione aggiunta da Dispositivi e servizi."""
    _registra_pannello(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry):
    try:
        from homeassistant.components import frontend

        frontend.async_remove_panel(hass, "home3drone")
    except Exception as e:
        _LOGGER.debug("Home3Drone: voce di menu non rimossa: %s", e)
    return True


import re

PREDEFINITA = "Casa Mia"  # nome della prima pianta in una nuova installazione


def _nome(raw):
    """Nome pianta ripulito: lettere, numeri, spazio, - e _ (max 40). Vuoto = pianta predefinita."""
    n = re.sub(r"[^\w \-]", "", str(raw or ""), flags=re.UNICODE).strip()[:40].strip()
    return n


def _nomi(data_dir):
    """Nomi delle piante presenti (file pianta_NOME.json), in ordine alfabetico."""
    out = []
    for f in sorted(os.listdir(data_dir)):
        if f.startswith("pianta_") and f.endswith(".json"):
            n = f[7:-5]
            if n and _nome(n) == n:
                out.append(n)
    return out


def _pred(data_dir):
    """Nome della pianta predefinita (la scrive predefinita.txt). Se quella pianta
    non esiste ma ce ne sono altre, vale la prima; senza piante, il nome di base."""
    try:
        with open(os.path.join(data_dir, "predefinita.txt"), "r", encoding="utf-8") as f:
            n = _nome(f.read())
    except Exception:
        n = ""
    n = n or PREDEFINITA
    esistenti = [x for x in _nomi(data_dir) if not x.startswith("CANC_")]
    if esistenti and n not in esistenti:
        return esistenti[0]
    return n


def _file(data_dir, nome):
    # ogni pianta è pianta_NOME.json; nome vuoto = la pianta predefinita
    return os.path.join(data_dir, "pianta_" + (nome or _pred(data_dir)) + ".json")


def _elenco(data_dir):
    out = _nomi(data_dir)
    p = _pred(data_dir)
    if p not in out:
        out.insert(0, p)
    return out


def _leggi(path):
    if not os.path.exists(path):
        return VUOTA
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def _scrivi(path, data):
    # scrittura atomica: prima un file temporaneo, poi la sostituzione
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False)
    os.replace(tmp, path)


def _elimina(path, definitiva=False):
    """Elimina una pianta. Di norma NON cancella: rinomina il file in CANC_<file>
    (con data e ora prima di .json se esiste già), così resta recuperabile a mano
    (togli CANC_) e il server non lo legge più. definitiva=True cancella davvero
    (usato dal rinomina, che ha già scritto il nuovo file)."""
    if not os.path.exists(path):
        return None
    if definitiva:
        os.remove(path)
        return None
    cartella, base = os.path.split(path)
    nuovo = os.path.join(cartella, "CANC_" + base)
    if os.path.exists(nuovo):
        radice = base[:-5] if base.endswith(".json") else base
        nuovo = os.path.join(
            cartella,
            "CANC_" + radice + "_" + time.strftime("%y%m%d-%H%M%S") + ".json",
        )
    os.replace(path, nuovo)
    return os.path.basename(nuovo)


class Home3DroneDataView(HomeAssistantView):
    """Una pianta per file: /api/home3drone/data?nome=Casa (senza nome = pianta predefinita)."""

    url = "/api/home3drone/data"
    name = "api:home3drone:data"
    requires_auth = True  # richiede il login a Home Assistant

    def __init__(self, hass, data_dir):
        self._hass = hass
        self._dir = data_dir

    def _path(self, request):
        return _file(self._dir, _nome(request.query.get("nome")))

    async def get(self, request):
        try:
            data = await self._hass.async_add_executor_job(_leggi, self._path(request))
            return self.json(data)
        except Exception as e:
            _LOGGER.error("Errore lettura pianta: %s", e)
            return self.json_message("Errore lettura file", 500)

    async def post(self, request):
        if not _admin(request):
            return self.json_message(MSG_ADMIN, 403)
        try:
            raw = await request.read()
            if len(raw) > PIANTA_MAX:
                return self.json_message("Pianta troppo grande", 413)
            try:
                data = json.loads(raw.decode("utf-8"))
            except (ValueError, UnicodeDecodeError):
                return self.json_message("Il contenuto non è un JSON valido", 400)
            if not _pianta_valida(data):
                return self.json_message("Il contenuto non è una pianta di Home3Drone", 400)
            await self._hass.async_add_executor_job(_scrivi, self._path(request), data)
            return self.json_message("Salvato con successo")
        except Exception as e:
            _LOGGER.error("Errore scrittura pianta: %s", e)
            return self.json_message("Errore scrittura file", 500)

    async def delete(self, request):
        if not _admin(request):
            return self.json_message(MSG_ADMIN, 403)
        try:
            definitiva = request.query.get("definitiva") == "1"
            copia = await self._hass.async_add_executor_job(
                _elimina, self._path(request), definitiva
            )
            return self.json({"message": "Eliminata", "copia": copia})
        except Exception as e:
            _LOGGER.error("Errore eliminazione pianta: %s", e)
            return self.json_message("Errore eliminazione file", 500)


def _imposta_pred(data_dir, nome):
    """Rinomina la pianta predefinita: cambia il nome del suo file e predefinita.txt."""
    nome = _nome(nome)
    if not nome or nome.startswith("CANC_"):
        return "Nome non valido"
    vecchio = _pred(data_dir)
    if nome != vecchio and nome in _nomi(data_dir):
        return "Esiste già una pianta con questo nome"
    if nome != vecchio:
        fv = os.path.join(data_dir, "pianta_" + vecchio + ".json")
        if os.path.exists(fv):
            os.replace(fv, os.path.join(data_dir, "pianta_" + nome + ".json"))
    with open(os.path.join(data_dir, "predefinita.txt"), "w", encoding="utf-8") as f:
        f.write(nome)
    return None


def _scegli_pred(data_dir, nome):
    """Sceglie quale pianta è predefinita: cambia solo il nome in predefinita.txt, senza rinominare file."""
    nome = _nome(nome)
    if not nome or nome.startswith("CANC_"):
        return "Nome non valido"
    if nome not in _nomi(data_dir):
        return "Pianta non trovata"
    with open(os.path.join(data_dir, "predefinita.txt"), "w", encoding="utf-8") as f:
        f.write(nome)
    return None


class Home3DronePlansView(HomeAssistantView):
    url = "/api/home3drone/piante"
    name = "api:home3drone:piante"
    requires_auth = True

    def __init__(self, hass, data_dir):
        self._hass = hass
        self._dir = data_dir

    async def get(self, request):
        try:
            n = await self._hass.async_add_executor_job(_elenco, self._dir)
            return self.json({"piante": n, "predefinita": _pred(self._dir)})
        except Exception as e:
            _LOGGER.error("Errore elenco piante: %s", e)
            return self.json_message("Errore elenco", 500)

    async def post(self, request):
        """Rinomina la pianta predefinita (campo predefinita) oppure sceglie quale pianta è predefinita (campo scegli)."""
        if not _admin(request):
            return self.json_message(MSG_ADMIN, 403)
        try:
            body = await request.json()
            if body.get("scegli") is not None:
                # sceglie la pianta predefinita tra quelle esistenti (nessun file rinominato)
                fn, arg = _scegli_pred, body.get("scegli")
            else:
                fn, arg = _imposta_pred, body.get("predefinita")
            err = await self._hass.async_add_executor_job(fn, self._dir, arg)
            if err:
                return self.json_message(err, 400)
            return self.json({"predefinita": _pred(self._dir)})
        except Exception as e:
            _LOGGER.error("Errore rinomina pianta predefinita: %s", e)
            return self.json_message("Errore rinomina", 500)


IMG_EXT = {".png", ".jpg", ".jpeg", ".webp", ".gif"}
IMG_MAX = 8 * 1024 * 1024  # 8 MB


def _img_nome(raw):
    """Nome file ripulito (solo il nome, niente cartelle) con estensione immagine ammessa; '' se non valido."""
    n = os.path.basename(str(raw or "").replace("\\", "/"))
    base, ext = os.path.splitext(n)
    ext = ext.lower()
    base = re.sub(r"[^\w \-.]", "_", base, flags=re.UNICODE).strip(" .")[:60]
    if not base or ext not in IMG_EXT:
        return ""
    return base + ext


def _img_ok(b):
    """Controlla che i byte siano davvero un'immagine PNG, JPEG, GIF o WEBP."""
    return (
        b[:8] == b"\x89PNG\r\n\x1a\n"
        or b[:3] == b"\xff\xd8\xff"
        or b[:6] in (b"GIF87a", b"GIF89a")
        or (b[:4] == b"RIFF" and b[8:12] == b"WEBP")
    )


def _salva_img(img_dir, nome, dati, sovrascrivi):
    path = os.path.join(img_dir, nome)
    if os.path.exists(path) and not sovrascrivi:
        return "esiste"
    with open(path, "wb") as f:
        f.write(dati)
    return ""


class Home3DroneImageView(HomeAssistantView):
    """Carica un'immagine di sottofondo in /config/home3drone/immagini (corpo JSON: nome, dati in base64)."""

    url = "/api/home3drone/immagine"
    name = "api:home3drone:immagine"
    requires_auth = True

    def __init__(self, hass, img_dir):
        self._hass = hass
        self._dir = img_dir

    async def post(self, request):
        if not _admin(request):
            return self.json_message(MSG_ADMIN, 403)
        try:
            body = await request.json()
            nome = _img_nome(body.get("nome"))
            if not nome:
                return self.json_message("Nome o tipo di file non valido (PNG, JPG, WEBP o GIF)", 400)
            try:
                dati = base64.b64decode(str(body.get("dati") or ""), validate=True)
            except (binascii.Error, ValueError):
                return self.json_message("Dati non validi", 400)
            if not dati or len(dati) > IMG_MAX:
                return self.json_message("Immagine vuota o più grande di 8 MB", 413)
            if not _img_ok(dati):
                return self.json_message("Il file non è un'immagine valida", 400)
            err = await self._hass.async_add_executor_job(
                _salva_img, self._dir, nome, dati, bool(body.get("sovrascrivi"))
            )
            if err:
                return self.json({"esiste": True, "nome": nome}, status_code=409)
            return self.json({"nome": nome})
        except Exception as e:
            _LOGGER.error("Errore caricamento immagine: %s", e)
            return self.json_message("Errore caricamento immagine", 500)
