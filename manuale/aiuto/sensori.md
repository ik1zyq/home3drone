## Sensore: ID/entità
@s: binary_sensor di Home Assistant: in Live si accende quando scatta.
@m: ID/entità
@p: sensore movimento|sensore presenza|sensore generico
Va scelta un'entità binary_sensor (movimento, presenza, contatto…). In Live un pallino arancione compare accanto al simbolo quando il sensore è attivo, grigio quando è a riposo. Se scegli l'entità e il Nome è vuoto, prende il nome dell'entità.

L'effetto (se l'hai attivato qui sotto) compare solo finché il sensore è attivo.

## Sensore temperatura: ID/entità
@s: Entità sensor: il valore compare accanto al simbolo.
@m: ID/entità
@p: sensore temperatura
Va scelta un'entità sensor (per esempio la temperatura di una stanza). In Live il valore con la sua unità di misura compare accanto al simbolo. Se il Nome è vuoto, prende il nome dell'entità.

Il simbolo ha un piccolo display: in Live 3D, con la camera molto vicina, mostra lo stesso valore.

## Sensore temperatura: Entità umidità
@s: Facoltativa: l'umidità si alterna alla temperatura sul display.
@m: Entità umidità
@p: sensore temperatura
@v: 1.1.891
Entità sensor dell'umidità (facoltativa). Con la camera 3D molto vicina al sensore, in Live il display mostra la temperatura e, a turno, l'umidità. Se la lasci vuota il display mostra solo la temperatura.

## Interruttore: ID/entità
@s: switch, light, binary_sensor o event di Home Assistant.
@m: ID/entità
@p: interruttore
Accetta entità switch, light, binary_sensor ed event. In Live un pallino mostra se è acceso.

## Presa: ID/entità
@s: Entità switch della presa.
@m: ID/entità
@p: presa
Va scelta un'entità switch. In Live un pallino mostra se la presa è accesa.

## Ripetitore Zigbee: ID/entità
@s: Facoltativa: un'entità del ripetitore (update, button, sensor) per riconoscere il nodo Zigbee.
@m: ID/entità
@p: ripetitore
Il ripetitore Zigbee (per esempio quelli IKEA), nella sezione «Altro» del menu, si posiziona liberamente, anche in altezza. Non ha comandi: la spia 3D e il pallino in Live seguono lo stato del suo nodo Zigbee (verde online, rosso offline, grigio se non è collegato). Per collegarlo scegli un'entità del ripetitore oppure usa «Collega a nodo Zigbee…» nel pannello.

## Coordinatore Zigbee: nodo
@s: Il coordinatore si collega al suo nodo con «Collega a nodo Zigbee…».
@m: Nodo Zigbee
@p: coordinatore
Il coordinatore Zigbee (per esempio Sonoff o SMLIGHT) si posiziona liberamente, anche in altezza. Non ha comandi: la spia 3D e il pallino in Live seguono lo stato del suo nodo (verde online, rosso offline, grigio se non è collegato). Non ha il campo ID/entità: nel pannello usa «Collega a nodo Zigbee…» e scegli il nodo «coordinator», anche se l'Hub è già collegato allo stesso nodo. Se più dispositivi (per esempio hub e coordinatore) sono collegati allo stesso nodo, le linee della rete partono da tutti.

## Serratura: ID/entità
@s: Entità lock: lo stato compare accanto al simbolo.
@m: ID/entità
@p: serratura
Va scelta un'entità lock. In Live accanto al simbolo compare lo stato (chiusa, aperta…) con un pallino del colore corrispondente.

## Termostato: ID/entità
@s: Entità climate: mostra la temperatura attuale.
@m: ID/entità
@p: termostato
Va scelta un'entità climate. In Live accanto al simbolo compare la temperatura attuale misurata, non quella impostata. Per impostare la temperatura, in Live fai doppio tocco (o doppio clic) oppure tieni premuto sul termostato: si apre un pannello con − e + (usa passo, minimo e massimo dell'entità); la richiesta parte a Home Assistant poco dopo l'ultimo tocco. Non c'è se l'entità non permette di impostare la temperatura.

## Telecamera: ID/entità
@s: Entità camera della telecamera.
@m: ID/entità
@p: telecamera|campanello
È l'entità camera di Home Assistant. Serve per «Visualizza cam» (l'immagine accanto alla telecamera in Live 3D). I rilevamenti (persona, veicolo…) hanno entità a parte, più sotto.

## Rilevamento: persona, veicolo, animale, movimento
@s: binary_sensor che dice quando la telecamera rileva quel tipo.
@m: Persona|Veicolo|Animale|Movimento|Suonato
@p: telecamera|campanello
@c: label
Ogni tipo ha il suo binary_sensor (quelli della tua telecamera, per esempio «Persona rilevata»); l'elenco propone prima quelli che hanno il nome giusto. Quando scatta, in Live compare il simbolo del tipo davanti alla telecamera; in 3D, se per quel tipo hai attivato la figura, al posto del simbolo vedi la figura.

«Segui in 3D» accanto a ciascun tipo è attivo solo dopo aver scelto l'entità: la camera 3D va a guardare quando quel tipo viene rilevato.

## Prova rilevamento
@s: Simula un rilevamento, senza Home Assistant.
@m: Persona|Veicolo|Animale|Movimento|Suonato
@p: telecamera|campanello
@c: !label
Simula per qualche secondo quel rilevamento per vedere come appare in pianta e in 3D (simboli e, in 3D, figura), senza aspettare che scatti davvero.

## Effetto in Live 2D
@s: Disegna in 2D l'area in cui il sensore è attivo.
@m: #fxh|#fxs
@p: sensore movimento|sensore presenza|sensore generico|interruttore
Mostra in pianta, finché il sensore è attivo, un'onda o una pulsazione che occupa la zona che il sensore «copre» (i muri, la stanza, un cono o un cerchio). Serve a capire a colpo d'occhio dove c'è movimento. Di base è spento.

## Segui in 3D (dispositivo)
@s: In Live 3D la camera va a guardare quando il dispositivo scatta.
@m: Segui in 3D
@p: sensore|interruttore|presa|serratura|termostato|speaker
Con la casella accesa, in Live 3D quando questo dispositivo cambia stato la camera si sposta a guardarlo (volo del drone), se «Segui eventi» del menu 3D è acceso. «Distanza volo» regola a che distanza si ferma (vuoto = automatica); «Prova volo» lo fa partire subito per controllare.

## Distanza volo (dispositivo)
@s: A che distanza la camera guarda il dispositivo (cm, vuoto = automatica).
@m: Distanza volo
@p: sensore|interruttore|presa|serratura|termostato|speaker|telecamera|campanello|luce|lampada|plafoniera|lampadario|faretto|applique|lampione|striscia
Quanto si avvicina la camera 3D quando vola a guardare questo dispositivo. Lasciala vuota per la distanza automatica; mettila più bassa per un primo piano, più alta per vedere anche l'ambiente intorno.

## Prova volo (dispositivo)
@s: Fa partire subito il volo verso il dispositivo, in 3D.
@m: Prova volo
@p: sensore|interruttore|presa|serratura|termostato|speaker|telecamera|campanello|luce|lampada|plafoniera|lampadario|faretto|applique|lampione|striscia
Esegue subito il volo, come quando il dispositivo scatta in Live, così regoli «Distanza volo» senza aspettare un evento. Serve la vista 3D.
