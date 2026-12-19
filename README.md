# Home3Drone

**Crea la tua casa in 2D e 3D, guardala e controllala al volo.**
*Build your home in 2D and 3D, watch it and control it on the fly.*

Pianta interattiva **2D/3D** per **Home Assistant**: disegni la casa (muri, stanze, piani, tetti, arredi, dispositivi) e la vedi dal vivo con lo stato reale delle tue entità: luci, sensori, telecamere, energia e allarmi sul disegno, con un drone virtuale che vola dove succede qualcosa. Si usa in **Edit** (su PC, per disegnare) e in **Live** (su tablet a muro, telefono o TV, per guardare e comandare).

> Progetto personale, nato per divertimento e realizzato in *vibe coding* con Claude. Uso **non commerciale**, nessuna garanzia: leggi `LICENSE` e `AUTORE_E_LICENZA.md`.

## Cosa fa
- Pianta 2D (SVG) e vista 3D (three.js), più piani, tetti, scale, arredi, piante, piscina.
- Dispositivi collegati alle entità di Home Assistant: luci, sensori, telecamere, serrature, speaker, fotovoltaico e batteria, display, antifurto e altro.
- Live: stati in tempo reale, doppio tocco per comandare, meteo, sole e luna reali, volo del drone che segue gli allarmi e tour in casa (anche in demo).
- **Mappa della rete Zigbee (ZHA)**: collegamenti tra router, coordinator e sensori, con la qualità del segnale (LQI), in 2D e in 3D. Tocca un collegamento per i dettagli. Serve ZHA e un utente amministratore; senza ZHA la funzione resta nascosta.

## Requisiti
Home Assistant 2024.7 o più recente. Per la mappa Zigbee: integrazione **ZHA** e utente amministratore.

## Installazione
**Con il Marketplace di Home Assistant** (dalla versione 2026.11 di Home Assistant, dove HACS è integrato e si chiama Marketplace): *Impostazioni → Marketplace → Add from link* (in alto a destra), scrivi `ik1zyq/home3drone` e premi *Add*; se chiede il tipo, scegli *Integrazione*. Poi scarica, riavvia Home Assistant e vai in *Impostazioni → Dispositivi e servizi → Aggiungi integrazione → Home3Drone*.

**Con HACS** (versioni di Home Assistant precedenti alla 2026.11, con HACS installato): HACS → menu ⋮ → *Repository personalizzati* → `https://github.com/ik1zyq/home3drone`, tipo *Integrazione* → scarica → riavvia → aggiungi l'integrazione come sopra.

**A mano:** copia la cartella `custom_components/home3drone` in `/config/custom_components/`, riavvia, poi aggiungi l'integrazione come sopra.

Dopo l'installazione compare la voce **Home3Drone** nel menu laterale. L'editor è servito anche da `http://IP-di-HA:8123/home3drone_app/index.html`.

### Dopo un aggiornamento
Il Marketplace di Home Assistant, dopo ogni aggiornamento, ricorda di riavviare. Di norma per Home3Drone **non serve**: basta ricaricare la pagina con **Ctrl+F5** (sul tablet, chiudere e riaprire l'app). Il riavvio serve solo se le note della versione lo dicono espressamente. Riavviare, in ogni caso, non fa danni.

## Dati
La pianta si salva da sola nella cartella `/config/home3drone/` di Home Assistant. Immagini senza percorso (display immagine) si cercano in `/config/www/home3drone/`. In *Impostazioni → Dati* puoi salvare, caricare ed esportare la pianta; nella cartella `esempi/` ci sono un appartamento e una villa da caricare per provare, insieme agli script Python (`genera_villa.py`, `genera_case.py`) con cui sono state generate.

## Manuale
Il manuale d'uso completo è il file `Home3Drone_Manuale_d_uso.pdf` (anche dentro l'app, nel pulsante di aiuto).

## Video

[![Guarda il video su YouTube](https://img.youtube.com/vi/rIxUQ--1dzE/hqdefault.jpg)](https://youtu.be/rIxUQ--1dzE)


## Sostieni il progetto
❤️ Home3Drone è gratuito. Il progetto è stato realizzato per la comunità, con lo spirito di apprendere, costruire e condividere con il prossimo.

Sentiti libero di supportare lo sviluppatore abbonandoti al suo canale YouTube: https://www.youtube.com/channel/UCjcRwyrW7FgjIZdhUF6n3ng/join — o in qualunque altro modo ritieni opportuno. È un modo per dirmi «grazie» e non è una condizione per usare il progetto.

## Licenza
Licenza Home3Drone per uso non commerciale (`LICENSE`, italiano con traduzione inglese). Crediti delle librerie in `THIRD_PARTY_NOTICES.md`. Autore: Roberto Bonetto, IK1ZYQ.
