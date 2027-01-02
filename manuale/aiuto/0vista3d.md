## Vista dall'alto
@s: Porta la camera 3D sopra la casa, inquadrata.
@m: #vtopb
Porta la camera 3D a guardare la casa dall'alto, inquadrandola intera; se la casa riempie meglio lo schermo girata di 90° la gira. Un secondo tocco torna alla vista inclinata normale. Cambia solo la camera: non modifica la pianta.

## Modalità notte
@s: Simula la notte in 3D.
@m: #nbtn
Scurisce la scena come di notte, così le luci accese si vedono e fanno la loro luce. Serve per provare l'illuminazione. Vale solo per questa vista: non cambia la pianta né i dispositivi.

## Demo Luci on/off
@s: Accende o spegne tutte le luci della pianta.
@m: #luci3
Se almeno una luce è spenta le accende tutte, altrimenti le spegne tutte. Attenzione: cambia lo stato delle luci nella pianta (si annulla con ↶). Non comanda i dispositivi reali di Home Assistant. Utile per vedere l'effetto delle luci in 3D.

## Cielo
@s: Mostra il cielo (e il sole) dietro la casa.
@m: #skbtn
Accende o spegne il cielo: sfondo, sole e luce del giorno calcolati con la posizione del Sito (latitudine, longitudine, nord), la data e l'ora. Di notte mostra anche le stelle (si spengono in Impostazioni, «Cielo: stelle di notte»). Spento, lo sfondo è neutro.

## Barra del tempo
@s: Sceglie data e ora del sole e le fa scorrere.
@m: #tbsw
@v: 1.1.937
Mostra in basso la barra con data, ora e i comandi per far scorrere il tempo (◀◀, ▶, ■, «Adesso», velocità). Muove il sole e quindi ombre e luce. Spenta, la vista torna all'ora attuale. La barra sta in basso a sinistra: i pulsanti Comandi in basso e le Segnalazioni restano accanto alla barra se c'è posto, altrimenti salgono sopra di essa (anche se ridimensioni la finestra).

## Luce reale
@s: Fa seguire alla vista 3D il sole e l'ora vera.
@m: #lrsw
@v: 1.1.938
Spenta (come parte), in Live la vista 3D usa la stessa luce neutra e chiara dell'Edit, che si vede bene anche di sera; l'ora del giorno non la scurisce. Accesa, in Live la luce segue il sole e l'ora vera, quindi la sera è buio. Compare solo se nel Sito sono indicate latitudine e longitudine. In Edit la luce è sempre neutra, quindi lì non cambia nulla. Con la «Barra del tempo» accesa decidi tu l'ora. Si ricorda come gli altri comandi di questo menu. Con la «Barra del tempo» accesa compare acceso e non cliccabile (la luce è comunque quella reale, all'ora che scegli); spenta la barra, torna com'era.

## Barra automatica
@s: In Live 3D la barra in alto si nasconde se non tocchi.
@m: #basw
Solo in Live 3D, acceso di partenza: dopo 10 secondi senza toccare lo schermo la barra in alto si dissolve e la vista 3D occupa tutto lo spazio. Un tocco, il movimento del mouse o un tasto la riportano (il tocco fa anche la sua azione normale). Non sparisce se c'è un menu aperto; sparisce anche quando parte il drone. In Edit e in 2D la barra resta sempre. Spento il pulsante, la barra resta fissa; nell'indirizzo si spegne con autobar=0. Si ricorda come gli altri comandi di questo menu.

## Altezza camera in Live
@s: In Live mostra o nasconde la casella «Altezza» della camera.
@m: #hqsw
La casella con l'altezza della camera dal suolo, sotto il pulsante 3D, in Edit c'è sempre. In Live compare di partenza (acceso); spegnendo questo pulsante in Live sparisce. Si nasconde da sola se si sovrappone a un altro elemento. Si ricorda finché non ricarichi la pagina.

## Orologio
@s: Scrive l'ora sul cielo della vista 3D.
@m: #cksw
A ogni tocco cambia: spento → ora → ora e data. Con la camera bassa, quando il cielo è in vista, la scritta è grande; guardando la casa dall'alto diventa piccola per non coprirla. Non si vede con le viste «Struttura + Zigbee» e «Solo Zigbee». Mostra l'ora vera; se in Edit muovi la barra del sole mostra l'ora simulata. La scelta si ricorda su questo dispositivo; in Edit «Imposta come aspetto della pianta» la salva per tutti. Con l'indirizzo: clock=time oppure clock=date.
@v: 1.1.952

## Stile orologio
@s: Scegli colore e aspetto dell'ora e della temperatura (compare solo con l'orologio o la temperatura accesi).
@m: #cssw
È una riga di cinque pallini sotto «Orologio» e «Temperatura», visibile solo se uno dei due è acceso. Tocca il pallino dello stile che vuoi, in ordine: classico (bianco), neon (azzurro luminoso), ambra (giallo-arancio, cifre regolari), scuro (cifre scure, per i cieli chiari) e automatico (metà chiaro e metà scuro: scuro col cielo di giorno, chiaro di notte o a cielo spento). Posizione e grandezza restano automatiche. Si ricorda su questo dispositivo; in Edit «Imposta come aspetto della pianta» lo salva per tutti. Con l'indirizzo: clockstyle=neon (anche classic, amber, dark, auto).
@v: 1.1.953

## Temperatura
@s: Scrive la temperatura esterna sul cielo della vista 3D, accanto all'ora o da sola.
@m: #tpsw
A ogni tocco passa da spenta ad accesa. La temperatura compare a destra dell'ora, più piccola, e la data resta centrata sotto l'ora; se l'orologio è spento compare da sola, nello stesso punto e con lo stesso stile. Il valore è quello della stazione meteo disegnata in pianta (la sua entità di temperatura); se in pianta non c'è, o la sua entità non risponde, è quello dell'entità weather scelta nelle impostazioni del meteo (se è in °F viene convertito in °C). Il dato viene da Home Assistant, quindi si vede in Live: se nessuna delle due fonti ha un valore non compare niente. In Edit la scritta «--°» serve solo a vedere dove va. Non si vede con le viste «Struttura + Zigbee» e «Solo Zigbee». La scelta si ricorda su questo dispositivo; in Edit «Imposta come aspetto della pianta» la salva per tutti. Con l'indirizzo: temperature=1 (oppure 0).
@v: 1.1.1037

## Tetto
@s: Tetto nascosto, visibile o trasparente (a ogni tocco passa al successivo).
@m: #rmsw
Ogni tocco cambia modo: nascosto → visibile → trasparente → nascosto. Nascosto permette di vedere dentro la casa; trasparente mostra il tetto ma lascia vedere l'interno. Con il tetto nascosto anche il volo del drone lo ignora come ostacolo, perché non c'è.

## Arredi
@s: Arredi spenti, neon o pieni (a ogni tocco passa al successivo).
@m: #arsw
Ogni tocco cambia il modo di mostrare gli arredi: spenti (non si vedono), neon (solo i contorni luminosi) o pieni. Gli arredi spenti alleggeriscono molto la vista sui dispositivi lenti. Il modo si ricorda su questo dispositivo.

## Ombre arredi
@s: Gli arredi fanno ombra (solo con arredi pieni).
@m: #arsh
Attiva le ombre degli arredi. Ha effetto solo con gli arredi pieni (con il neon il pulsante appare attenuato). Le ombre costano molta potenza grafica: sui tablet lenti conviene tenerle spente.

## Segui eventi
@s: La camera 3D segue gli eventi in Live.
@m: #fwbtn
In Live, quando un dispositivo segnala un evento (per esempio un movimento) la camera 3D va a vederlo, con una pausa tra due eventi dello stesso dispositivo. Funziona solo in Live. Spento, la camera resta dove l'hai messa. Si ricorda su questo dispositivo: spegnilo una volta sul telefono e ci resta.

## Terreno trasparente
@s: Terreno trasparente per vedere i piani interrati (con Cielo acceso).
@m: #gtbtn
Rende il terreno trasparente. Con il terreno pieno i muri di un seminterrato restano sotto il suolo e da sopra se ne vedono solo i bordi; trasparente, si vedono interi. Serve solo se c'è almeno un piano sotto il suolo (quota negativa) e si vede solo con il Cielo acceso, perché il terreno è parte del cielo. Se guardi un solo piano sotto il suolo («Fino al piano scelto» o «Solo il piano scelto», in Live come in Edit), il terreno resta trasparente anche con l'interruttore spento, altrimenti quel piano non si vedrebbe. Con «Tutti» e con la vista esplosa decide l'interruttore. Per vedere la differenza scegli un piano a quota zero o sopra.

## Blocco di terra
@s: Blocco di terra attorno ai piani interrati.
@m: #sbbtn
Mostra o nasconde il blocco di terra attorno ai piani sotto il suolo (quota negativa). Senza piani interrati non c'è niente da mostrare e l'interruttore non cambia nulla. Non compare nella vista esplosa dei piani.

## Meteo
@s: Meteo in 3D: spento, leggero o pieno.
@m: #wxsw
Ogni tocco cambia livello: spento, leggero o pieno. Mostra pioggia, nuvole e simili in 3D in base all'entità meteo di Home Assistant (campo qui sotto) oppure a una prova. «Leggero» è più economico per i dispositivi lenti. Pioggia, neve e grandine cadono sopra la casa, entro l'ingombro dei muri più un margine del 40% (almeno 3 m per lato), dal suolo a 40 m. Da lontano i puntini diventano più piccoli e trasparenti, ma restano sopra la casa.

## Entità meteo
@s: Entità meteo di Home Assistant da usare (weather.…).
@m: #wxe
Nome dell'entità «weather.» di Home Assistant da cui prendere il meteo reale (per esempio weather.casa). Si salva nella pianta.

## Prova meteo
@s: Simula un meteo a scelta.
@m: #wxp
Scegli un meteo da simulare per vederlo in 3D senza aspettare che accada. «Meteo reale» torna ai dati dell'entità.

## Imposta come aspetto della pianta
@s: Salva la vista attuale come predefinita della pianta.
@m: #vdefE
Salva nella pianta l'aspetto attuale (giorno o notte, tetto, arredi, meteo…): sarà quello di partenza per tutti i dispositivi che aprono la pianta, salvo le scelte fatte su un singolo dispositivo.

L'aspetto ha tre livelli, dal più debole al più forte:
- Aspetto della pianta: quello che salvi con questo pulsante, solo in Edit. Sta dentro la pianta e vale per tutti i dispositivi.
- Scelte del dispositivo: quello che cambi da un tablet o dal PC resta su quel dispositivo (separato per Live ed Edit e per ogni pianta) e non modifica la pianta né il server.
- Indirizzo: i parametri come furniture=2 o weather=off valgono solo per quella schermata.

Chi è in Live non scrive mai la pianta: le sue scelte restano sul suo dispositivo.

## Ripristina aspetto della pianta
@s: Cancella le scelte di questo dispositivo e torna all'aspetto della pianta.
@m: #vdefL
Compare in Live. Cancella le scelte di vista fatte su questo dispositivo per la pianta aperta e torna all'aspetto salvato nella pianta. Non modifica la pianta.

## Piani visibili in 3D
@s: Quali piani mostrare: tutti, solo uno, fino a uno, o vista esplosa.
@m: #fmb
Sceglie quali piani vedere in 3D:
- Tutti i piani: la casa intera.
- Solo il piano scelto: gli altri spariscono.
- Fino al piano scelto: il piano scelto e quelli sotto; i piani sopra sono nascosti (utile per guardare dentro un piano senza il resto sopra).
- Vista esplosa: i piani si separano in verticale per vederli tutti uno sopra l'altro.

Il piano «scelto» è quello selezionato nell'elenco dei piani.

## Pavimenti
@s: Mostra o nasconde i pavimenti, con opacità regolabile.
@m: #pvbtn
Accende o spegne i pavimenti dei piani in 3D. Quando è acceso compare il cursore sotto, per regolarne la trasparenza: con pavimenti più trasparenti si vedono meglio i piani sotto.

## Muri trasparenti
@s: Rende i muri semitrasparenti per vedere dentro.
@m: #mwbtn
Rende i muri semitrasparenti: si vedono dispositivi e stanze dietro i muri senza dover nascondere il tetto o i piani. Sotto compare il cursore per scegliere quanto.

## Contorni
@s: Disegna i bordi di muri e stanze e scurisce i muri.
@m: #ctbtn
Evidenzia la struttura con linee di contorno e muri di tono scuro: aiuta a leggere la pianta in 3D, soprattutto con muri trasparenti. Cambia solo l'aspetto.
