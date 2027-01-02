## Fotovoltaico: direzione, inclinazione, tetto
@s: Orientamento dei pannelli: direzione in gradi, inclinazione e quota.
@m: Direzione|Inclinazione|Altezza bordo basso|Sul tetto
@p: fotovoltaico
@v: 1.1.912
«Direzione»: 0° = verso l'alto della pianta, in senso orario (di base 180°, verso il basso). La striscia gialla è il bordo basso, da dove parte il cavo. «Altezza bordo basso»: 50 cm = struttura a terra, 250 cm = pensilina. Con «Sul tetto» direzione, inclinazione e quota si prendono dal tetto sotto il centro del campo.

## Batteria: ID/entità
@s: Sensore della carica; la barra cambia colore con la percentuale.
@m: ID/entità
@p: batteria
@v: 1.1.912
Senza entità collegata la batteria mostra 70% di anteprima in Edit. La barra è verde sopra il 50%, arancione tra il 20% e il 50%, rossa sotto il 20%.

## Stazione meteo: direzione del vento
@s: La freccia arancione indica da dove viene il vento.
@m: Rotazione
@p: stazione meteo
@v: 1.1.912
La freccia arancione è riferita al nord impostato in «Sito e bussola». In 3D le coppette girano più veloci col vento.

## Tenda da sole: motore e prova
@s: Collega la tenda a una cover: la lunghezza del telo segue lo stato.
@m: Motore (entità cover)|Inverti|Apertura di prova
@p: tenda da sole
@v: 1.1.912
Il telo si allunga secondo lo stato e la posizione della cover. «Inverti» serve se la cover dice «aperta» quando la tenda è ritratta. «Apertura di prova» mostra una percentuale fissa senza Home Assistant. «Direzione» 0° = la tenda si apre verso destra, con il muro dal lato opposto; la maniglia in pianta la ruota a mano.

## Display: sorgente
@s: Entità immagine, file o indirizzo, oppure stato dell'allarme.
@m: Sorgente
@p: display
@v: 1.1.912
«Entità HA»: un'entità camera o image, mostra l'ultima immagine (non è un video fluido). «File o indirizzo»: un'immagine nella cartella delle immagini o un indirizzo web. «Allarme»: un'entità alarm_control_panel; icona e colore seguono lo stato (verde disinserito, arancione parziale, rosso inserito), solo stato e nessun comando.

## Display: testo
@s: Testo fisso, Prima e Dopo, e che cosa fa se è troppo lungo.
@m: Testo fisso|Prima|Dopo|Testo lungo
@p: display
@v: 1.1.912
Il testo fisso vale solo senza entità; con un'entità compare «Prima» + valore + «Dopo» (vuoto = unità dell'entità). Se non ci sta, «Scorre» lo fa scorrere da destra a sinistra (in 3D e in Live 2D; in Edit 2D resta fermo e finisce con «…»; in 2D il testo non supera mai la larghezza del display), «Rimpicciolisce» lo riduce fino alla metà e poi lo tronca con «…».

## Display: struttura trasparente
@s: Senza scatola e senza sfondo nero: restano solo disegno e scritta.
@m: Struttura
@p: display
@v: 1.1.912
Con «Trasparente» il display non ha scatola né sfondo nero. In Edit si vede un contorno sottile per ritrovarlo.

## Display: direzione a parete
@s: Un display a parete non si aggancia ai muri: lo posizioni tu.
@m: Direzione|Bifacciale|Quota centro
@p: display
@v: 1.1.912
Con Alt il passo è di 1 cm. «Direzione» è il verso in cui guarda lo schermo (0° = verso l'alto della pianta, in senso orario; la freccia in 2D mostra dove guarda). Mettilo sul muro, scegli il verso e usa «Sporgenza» per appoggiarlo alla faccia (metà spessore del muro + 2 cm). «Bifacciale» fa leggere la scritta anche dal retro.

## Telecamera: cono e maniglie
@s: Direzione, apertura e portata si regolano con le maniglie in pianta.
@m: Direzione|Apertura|Portata|Apertura verticale
@p: telecamera|campanello
@v: 1.1.912
La maniglia blu (punta) cambia direzione e portata, le arancioni l'apertura (con Alt 1° alla volta). Direzione 0° = verso l'alto, in senso orario. «Apertura verticale» e «Inclinazione» valgono solo in 3D (0° = orizzontale, 90° = verso il basso; vuoto = 25°, citofono 8°).

## Telecamera: figure e immagine
@s: Figura neon (solo in 3D) nel cono e immagine accanto alla telecamera.
@m: Figura persona|Figura auto|Figura animale|Visualizza cam
@p: telecamera|campanello
@v: 1.1.935
Con «Persona» o «Veicolo» attivi mostra in 3D la figura neon (persona rossa 175 cm in cammino, auto SUV verde 450 cm, tutte a forme piene e rivolte verso la telecamera) nel cono, a metà della portata; «Figura animale» mostra il cane giallo, e serve l'entità «Animale» (la casella resta spenta finché non la indichi); in 3D, quando per quel rilevamento c'è la figura, il simbolo con la scritta non si vede più e resta solo la figura (negli altri casi, come «Movimento», il simbolo resta); in 2D non compare, lì restano cono, simbolo e onde; l'auto non compare se la telecamera è dentro una stanza. «Visualizza cam» (spenta di base): in Live 3D, durante un rilevamento, accanto alla telecamera compare l'immagine dell'entità camera scelta in «ID/entità». In Live (2D e 3D) un doppio tocco sulla telecamera apre o chiude l'immagine a mano, anche senza rilevamento; un tocco lungo apre le azioni: il faretto (solo se indicato in questo campo) e la sirena dello stesso dispositivo di Home Assistant, quando c'è (la sirena chiede conferma). Il riquadro dell'immagine ha una X in alto a destra per chiuderlo.

## Telecamera: luce bianca
@s: Entità light della luce della telecamera (faretto).
@m: Luce bianca della telecamera
@p: telecamera|campanello
@v: 1.1.935
Entità light del faretto. In Live, tieni premuto sulla telecamera: nel pannello delle azioni il faretto si accende e si spegne con un tocco e «Regola…» apre intensità e colore. Il doppio tocco sulla telecamera apre invece l'immagine.
