## Drone: orbita e missione
@s: Camera automatica del Live 3D: orbita intorno alla casa o missione tra i POI.
@m: #drb
@v: 1.1.0
Il drone è una camera automatica per la vista 3D, pensata per lasciare la casa in vista su un tablet o un monitor fisso.

Ha due modi di lavorare:
- Orbita: se i POI sono meno di 2, la camera gira lentamente intorno alla casa, oscillando avanti e indietro lungo un arco.
- Missione: con almeno 2 POI (punti di vista che salvi tu) la camera vola da uno all'altro, si ferma a inquadrare, poi riparte. Arrivata all'ultimo torna al primo, all'infinito.

Quando parte da solo: solo in Live 3D, con «Orbita automatica» spuntata, dopo il tempo di inattività impostato senza che tocchi lo schermo.

Quando si ferma:
- al primo tocco, movimento del mouse, rotellina o tasto;
- quando scatta un allarme: la camera va sull'evento (vedi «Segui allarme»);
- se la pagina non è visibile.

Per provarlo senza aspettare e senza passare in Live ci sono i pulsanti «Prova» (orbita) e «Prova missione».

Non fa niente in 2D: il drone esiste solo nella vista 3D.

## Orbita automatica
@s: Abilita la partenza automatica del drone dopo un po' senza toccare lo schermo.
@m: orbita automatica | usata solo quando i poi
@p: drone
Questa spunta abilita la partenza automatica del drone in Live 3D, sia per l'orbita sia per la missione: se è tolta il drone non parte da solo (resta possibile solo con i pulsanti «Prova»).

Quale dei due modi parte lo decide il numero di POI: meno di 2 = orbita, 2 o più = missione.

Parte dopo il tempo di «Parte dopo» senza tocchi, solo in Live; in Edit non parte mai da solo.

## Parte dopo
@s: Secondi senza tocchi prima che il drone parta (minimo 3).
@m: parte dopo
@p: drone
Secondi di inattività (nessun tocco, nessun movimento del mouse sulla vista) dopo i quali il drone parte da solo in Live. Il minimo è 3.

Esempio: con 20 il drone parte dopo 20 secondi che nessuno tocca lo schermo, e al primo tocco si ferma e ti ridà i comandi.

Vale per l'orbita e per la missione.

## Altezza
@s: Quota della camera in orbita, in metri (minimo 1).
@m: altezza
@p: drone
Quota a cui gira la camera durante l'orbita, in metri dal suolo. Minimo 1.

La camera guarda sempre il centro della casa: più alta è la quota, più la vista è dall'alto. Con 6 m (predefinito) si vede bene il tetto e le facciate.

Vale solo per l'orbita; nella missione la quota è quella di ciascun POI.

## Distanza
@s: Raggio dell'orbita in metri dal centro; vuoto = automatica.
@m: distanza
@p: drone
Raggio dell'orbita, in metri dal centro della casa. Se lasci il campo vuoto la distanza si calcola da sola in base alle dimensioni della casa, così la inquadra tutta.

Aumentala se la casa non entra nello schermo, riducila per un'inquadratura più stretta. Vale solo per l'orbita.

## Tempo
@s: Secondi per un'oscillazione completa dell'orbita (avanti e indietro).
@m: tempo
@p: drone
Durata, in secondi, di un'oscillazione completa dell'orbita: la camera va fino a un estremo dell'arco, torna indietro fino all'altro e poi ritorna al punto di partenza. Più è alto, più il movimento è lento.

Attenzione: è un tempo diverso da quelli della missione. «Tempo» riguarda solo l'orbita; per la missione servono «Velocità» o «Secondi per volare», e la sosta.

## Arco
@s: Ampiezza in gradi dell'oscillazione dell'orbita (da 20 a 360).
@m: arco
@p: drone
Ampiezza dell'oscillazione dell'orbita, in gradi. Con 160 la camera si sposta di 80° da una parte e 80° dall'altra rispetto al punto da cui parte; con 360 gira tutto intorno alla casa.

Il valore è tenuto tra 20 e 360. Vale solo per l'orbita.

## Prova orbita
@s: Fa partire l'orbita per 20 secondi, anche in Edit.
@m: prova
@p: drone
Avvia l'orbita per circa 20 secondi, anche in Edit e anche se «Orbita automatica» non è spuntata, così puoi regolare altezza, distanza, tempo e arco senza aspettare.

Serve la vista 3D aperta. Un tocco la ferma prima dei 20 secondi.

## Velocità
@s: Velocità di volo tra i POI in m/s; vuoto = usa i secondi per tratta.
@m: velocità
@p: drone
@v: 1.1.818
Velocità di volo della missione in metri al secondo. Con la velocità impostata ogni tratto dura quanto serve per percorrerlo: un tratto lungo, o con il giro intorno ai muri, dura di più di uno corto. La durata di un tratto non scende sotto i 2,5 secondi.

Se lasci il campo vuoto vale «Secondi per volare da un POI al successivo».

Esempio: 3 m/s è una camminata veloce, adatta a una casa; 10 m/s è un volo deciso, adatto a un giardino grande.

## Secondi per volare da un POI al successivo
@s: Durata di ogni tratto se non imposti la velocità.
@m: secondi per volare
@p: drone
Durata di ogni tratto della missione quando non imposti la velocità. Tutti i tratti durano questo tempo, indipendentemente dalla lunghezza: un tratto lungo va più veloce di uno corto.

Se per arrivare al POI la camera deve girare intorno ai muri il tratto dura di più, fino a 2,5 volte questo valore.

## Sosta su ogni POI
@s: Secondi di attesa su ogni POI (se il POI non ha la sua).
@m: sosta su ogni
@p: drone
Secondi in cui il drone resta fermo su ogni POI prima di ripartire verso il successivo.

Ogni POI può avere una sosta sua (campo «sosta» sulla riga del POI): se è vuoto vale questa. Con 0 il drone non si ferma e passa subito al POI dopo.

## POI: i punti di vista
@s: I POI sono le inquadrature della missione: ne servono almeno 2.
@m: poi
@p: drone
Un POI è una vista 3D salvata: posizione, direzione e distanza della camera. L'elenco sotto «Missione» ne mostra altezza e distanza dal centro della vista.

Come si crea una missione:
- Entra nella vista 3D e portati con il mouse dove vuoi la prima inquadratura.
- Premi «Aggiungi POI qui».
- Ripeti per gli altri punti di vista.
- Premi «Prova missione» per vederla.

Sulla riga di ogni POI: sosta, «Vai», «Aggiorna qui», frecce per cambiare l'ordine e ✕ per toglierlo.

Il POI può stare anche fuori dalla casa, in alto o dentro una stanza: vedi «Come vola tra i POI».

## Aggiungi POI qui
@s: Salva la vista 3D attuale come nuovo POI.
@m: aggiungi poi qui
@p: drone
Salva come nuovo POI la vista 3D attuale: posizione, direzione e distanza della camera. Il POI è aggiunto in fondo all'elenco: usa le frecce per spostarlo.

Per salvarlo bene: porta prima la vista nel punto voluto, poi premi il pulsante. Servono almeno 2 POI per la missione.

## Sosta del POI
@s: Attesa su questo POI; vuoto = quella predefinita.
@m: sosta
@p: drone
@v: 1.1.816
Secondi di attesa su questo POI. Se lo lasci vuoto vale la sosta predefinita della missione (il numero grigio nel campo).

Esempio: sosta lunga sul POI che inquadra il portone, breve sugli altri.

## Vai al POI
@s: Porta la vista 3D su questo POI.
@m: vai
@p: drone
Porta la vista 3D sul POI, per controllare l'inquadratura o ritoccarla. Poi puoi spostare la vista e premere «Aggiorna qui» per salvare la nuova inquadratura al posto di quella vecchia.

## Aggiorna il POI
@s: Sostituisce il POI con la vista 3D attuale.
@m: aggiorna qui
@p: drone
Sostituisce il POI con la vista 3D attuale: dopo «Vai», muovi la vista come vuoi e premi «Aggiorna qui». La sosta del POI non cambia.

## Prova missione
@s: Fa partire subito la missione dal POI 1, anche in Edit.
@m: prova missione
@p: drone
@v: 1.1.815
Fa partire subito la missione dal POI 1, anche in Edit, senza Live e senza aspettare il tempo di inattività. Non ha limite di tempo: si ferma con un tocco, la rotellina o un tasto.

Mentre vola, in 3D i POI sono numerati e quello verso cui sta andando è giallo; nel pannello la sua riga diventa gialla. Così vedi subito dove sta andando e cosa sta facendo.

Con «Prova missione» controlli anche che il percorso non attraversi muri o pavimenti.

## Come vola tra i POI
@s: Aggira muri e pavimenti, entra da porte e finestre esterne.
@m: con almeno 2 poi il drone vola
@p: drone
Il drone non attraversa muri, pavimenti e tetti e resta a distanza di sicurezza dalla struttura (almeno 2 metri): se il tragitto diretto è bloccato, ricalcola il percorso e compare l'avviso «Evito ostacolo… ricalcolo rotta». Se il tetto è nascosto nella vista 3D non viene considerato.

Se il punto di vista di un POI è dentro una stanza (le stanze vanno disegnate) la camera entra dalla porta o finestra esterna più vicina: si allinea al centro dell'apertura, si gira a guardarla, passa e poi raggiunge il POI. Per uscire fa il percorso inverso.

Le porte non vengono aperte: nel Live la porta è aperta o chiusa come lo è in realtà, e la camera passa comunque (è una camera, non una persona).

Il drone non usa le scale: se due POI sono su piani diversi cambia piano all'esterno, a distanza dalle solette.

Limite: se la stanza è chiusa e non ha aperture verso l'esterno non c'è un percorso da calcolare e il volo è in linea retta.

## Segui allarme
@s: Cosa fa la camera quando scatta un sensore o una telecamera.
@m: segui allarme | quando un sensore, una porta o una telecamera scatta
@p: drone
Quando un sensore, una porta o una telecamera scatta, la camera 3D vola sull'evento. Funziona solo sui dispositivi con la spunta «Segui in 3D» nelle loro proprietà.

Le fasi, in ordine:
1. Volo fino all'evento.
2. Sosta minima, contata dall'arrivo.
3. Se il dispositivo è ancora attivo resta ancora, fino alla sosta massima (una per porte e sensori, una per le telecamere).
4. Ritorno alla vista di prima.

Un allarme ferma subito il drone. I campi che lasci vuoti usano il valore predefinito, scritto in chiaro nel campo.

## Allarme: volo
@s: Secondi del volo verso l'evento.
@m: 1 · volo
@p: drone
Durata, in secondi, del volo fino al dispositivo che ha dato l'allarme. Vuoto = valore predefinito.

## Allarme: sosta minima
@s: Secondi minimi sull'evento, contati dall'arrivo.
@m: 2 · sosta minima
@p: drone
Secondi in cui la camera resta sull'evento dopo l'arrivo, in ogni caso, anche se il dispositivo smette subito di essere attivo.

## Allarme: sosta massima porte e sensori
@s: Tempo massimo sull'evento se il sensore resta attivo.
@m: 3 · sosta massima porte
@p: drone
Se alla fine della sosta minima il sensore o la porta è ancora attivo, la camera resta su di lui fino a questo massimo, poi torna alla vista di prima. Se si disattiva prima, la camera torna subito.

## Allarme: sosta massima telecamere
@s: Tempo massimo sull'evento per le telecamere.
@m: 3 · sosta massima telecamere
@p: drone
Come la sosta massima di porte e sensori, ma per gli eventi delle telecamere.

## Allarme: ritorno
@s: Secondi del volo di ritorno alla vista di prima.
@m: 4 · ritorno
@p: drone
Durata, in secondi, del volo che riporta la camera alla vista in cui era prima dell'allarme.
