# v.1.5.4 sicurezza: sul server solo gli amministratori salvano/cancellano; contenuto controllato. Home Assistant finto, dati inventati.
import asyncio, importlib.util, json, os, sys, tempfile, types

BASE = os.environ.get("H3D_INIT") or os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "custom_components", "home3drone", "__init__.py")
if not os.path.exists(BASE):
    BASE = "/mnt/user-data/outputs/home3drone-repo/custom_components/home3drone/__init__.py"

# moduli finti di Home Assistant
def mod(name, **kw):
    m = types.ModuleType(name); m.__dict__.update(kw); sys.modules[name] = m; return m
class View:
    def json(self, data, status_code=200): return (status_code, data)
    def json_message(self, msg, status_code=200): return (status_code, {"message": msg})
for n in ["homeassistant", "homeassistant.core", "homeassistant.components", "homeassistant.components.http",
          "homeassistant.components.frontend", "homeassistant.helpers", "homeassistant.helpers.config_validation",
          "homeassistant.config_entries", "homeassistant.helpers.typing", "homeassistant.const"]:
    mod(n)
sys.modules["homeassistant.core"].HomeAssistant = object
sys.modules["homeassistant.components.http"].HomeAssistantView = View
sys.modules["homeassistant.components.http"].StaticPathConfig = lambda *a, **k: None
sys.modules["homeassistant.helpers.config_validation"].empty_config_schema = lambda d: {}
sys.modules["homeassistant.config_entries"].ConfigEntry = object
sys.modules["homeassistant.helpers.typing"].ConfigType = dict
sys.modules["homeassistant"].components = sys.modules["homeassistant.components"]
sys.modules["homeassistant.components"].frontend = sys.modules["homeassistant.components.frontend"]
sys.modules["homeassistant.helpers"].config_validation = sys.modules["homeassistant.helpers.config_validation"]

spec = importlib.util.spec_from_file_location("home3drone_init", BASE, submodule_search_locations=None)
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)

class Hass:
    async def async_add_executor_job(self, f, *a): return f(*a)
class User:
    def __init__(self, a): self.is_admin = a
class Req(dict):
    def __init__(self, user, body=b"", query=None):
        super().__init__(); 
        if user is not None: self["hass_user"] = user
        self._b = body; self.query = query or {}
    async def read(self): return self._b
    async def json(self): return json.loads(self._b.decode())

ko = 0
def ck(c, msg):
    global ko
    print(("OK " if c else "KO ") + msg)
    if not c: ko = 1

PIANTA = json.dumps({"ts": 1, "s": {"v": 1, "walls": [], "openings": [], "rooms": [], "devs": []}}).encode()
def run(c): return asyncio.get_event_loop().run_until_complete(c) if False else asyncio.run(c)

d = tempfile.mkdtemp(); img = os.path.join(d, "immagini"); os.makedirs(img)
dv = m.Home3DroneDataView(Hass(), d); pv = m.Home3DronePlansView(Hass(), d); iv = m.Home3DroneImageView(Hass(), img)
adm, usr = User(True), User(False)

r = run(dv.post(Req(usr, PIANTA, {"nome": "Prova"}))); ck(r[0] == 403, "utente normale: salvataggio rifiutato (403) → %s" % (r,))
ck(not os.path.exists(os.path.join(d, "pianta_Prova.json")), "utente normale: nessun file scritto")
r = run(dv.post(Req(None, PIANTA, {"nome": "Prova"}))); ck(r[0] == 403, "senza utente: rifiutato")
r = run(dv.post(Req(adm, PIANTA, {"nome": "Prova"}))); ck(r[0] == 200 and os.path.exists(os.path.join(d, "pianta_Prova.json")), "amministratore: salva → %s" % (r,))
r = run(dv.get(Req(usr, b"", {"nome": "Prova"}))); ck(r[0] == 200, "utente normale: può leggere")
for nome, body in [("non JSON", b"{ciao"), ("lista", b"[1,2]"), ("senza s", b'{"ts":1}'), ("walls non lista", b'{"ts":1,"s":{"walls":"x","openings":[]}}'), ("senza ts", b'{"s":{"walls":[],"openings":[]}}')]:
    r = run(dv.post(Req(adm, body, {"nome": "Brutta"})))
    ck(r[0] in (400, 500) and not os.path.exists(os.path.join(d, "pianta_Brutta.json")), "contenuto sbagliato (%s): rifiutato, nulla scritto → %s" % (nome, r[0]))
grande = json.dumps({"ts": 1, "s": {"walls": [], "openings": [], "x": "a" * (6 * 1024 * 1024)}}).encode()
r = run(dv.post(Req(adm, grande, {"nome": "Grande"}))); ck(r[0] == 413 and not os.path.exists(os.path.join(d, "pianta_Grande.json")), "pianta enorme: rifiutata (413)")
r = run(dv.delete(Req(usr, b"", {"nome": "Prova", "definitiva": "1"}))); ck(r[0] == 403 and os.path.exists(os.path.join(d, "pianta_Prova.json")), "utente normale: cancellazione rifiutata, file intatto")
r = run(pv.post(Req(usr, json.dumps({"scegli": "Prova"}).encode()))); ck(r[0] == 403, "utente normale: non cambia la pianta predefinita")
r = run(pv.post(Req(adm, json.dumps({"scegli": "Prova"}).encode()))); ck(r[0] == 200, "amministratore: cambia la predefinita")
png = __import__("base64").b64encode(b"\x89PNG\r\n\x1a\n" + b"0" * 30).decode()
r = run(iv.post(Req(usr, json.dumps({"nome": "a.png", "dati": png}).encode()))); ck(r[0] == 403 and not os.listdir(img), "utente normale: caricamento immagine rifiutato")
r = run(dv.delete(Req(adm, b"", {"nome": "Prova"}))); ck(r[0] == 200 and not os.path.exists(os.path.join(d, "pianta_Prova.json")), "amministratore: cancella (copia CANC_ recuperabile)")
sys.exit(ko)
