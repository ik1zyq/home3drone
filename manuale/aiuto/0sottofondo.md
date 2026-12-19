## Sfoglia
@m: sfoglia…
@p: sottofondo
@s: Sceglie l'immagine dal dispositivo e la carica in Home Assistant.
Sceglie l'immagine dal tuo dispositivo (PNG, JPG, WEBP o GIF, massimo 8 MB) e la carica nella cartella /config/home3drone/immagini/, poi scrive il nome nel campo File. Serve il collegamento a Home Assistant. Se nella cartella c'è già un file con lo stesso nome ti chiede se sostituirlo.
@v: 1.1.949

## File dell'immagine
@m: file
@p: sottofondo
@s: Nome dell'immagine nella cartella delle immagini, o indirizzo completo.
Il nome del file che sta in /config/home3drone/immagini/ (per esempio piano0.png) oppure un indirizzo web completo. Sotto il campo compare «Immagine trovata» con le misure in pixel, oppure l'avviso che non la trova. Il sottofondo vale per il piano che stai guardando.
@v: 1.1.949

## Opacità
@m: opacità
@p: sottofondo
@s: Quanto si vede l'immagine, da 5 a 100.
Regola quanto si vede l'immagine rispetto alla pianta che disegni: con valori bassi resta chiara e non copre muri e stanze, con valori alti si vede bene il disegno da ricalcare.
@v: 1.1.949

## Larghezza
@m: larghezza
@p: sottofondo
@s: Larghezza dell'immagine sulla pianta, in centimetri.
La larghezza che l'immagine occupa sulla pianta, in centimetri; l'altezza segue le proporzioni. Per portarla alla scala giusta è più comodo «Calibra scala», che la calcola da sola da una distanza che conosci.
@v: 1.1.949

## Posizione X e Y
@m: x
@p: sottofondo
@s: Posizione dell'angolo in alto a sinistra dell'immagine, in cm.
La posizione dell'angolo in alto a sinistra dell'immagine sulla pianta, in centimetri. In alternativa trascini l'immagine sulla pianta con il mouse o con il dito, se non è bloccata.
@v: 1.1.949

## Rotazione
@m: rotazione
@p: sottofondo
@s: Ruota l'immagine, in gradi.
Ruota l'immagine attorno al suo angolo in alto a sinistra, in gradi (anche con i decimali). Per raddrizzare un disegno storto sono più comodi «Raddrizza orizz.» e «Raddrizza vert.».
@v: 1.1.949

## Calibra scala
@m: calibra scala
@p: sottofondo
@s: Porta l'immagine alla scala giusta da una distanza che conosci.
Per dare all'immagine la scala giusta: premi il pulsante, clicca sulla pianta due punti di cui conosci la distanza reale (per esempio un muro quotato), scrivi la distanza vera in centimetri e premi «Applica». L'immagine si ingrandisce o si riduce attorno al primo punto, che resta fermo. Per rifare la misura clicca di nuovo sulla pianta; con «Annulla» esci senza cambiare nulla.
@v: 1.1.949

## Raddrizza orizz.
@m: raddrizza orizz.
@p: sottofondo
@s: Rende orizzontale una linea del disegno.
Clicca due punti lungo una linea del disegno che deve diventare orizzontale (per esempio un muro): l'immagine ruota attorno al primo punto fino a metterla in piano.
@v: 1.1.949

## Raddrizza vert.
@m: raddrizza vert.
@p: sottofondo
@s: Rende verticale una linea del disegno.
Clicca due punti lungo una linea del disegno che deve diventare verticale: l'immagine ruota attorno al primo punto fino a metterla in piedi.
@v: 1.1.949

## Mostra
@m: mostra
@p: sottofondo
@s: Mostra o nasconde l'immagine in Edit.
Nasconde o mostra l'immagine mentre modifichi la pianta, senza toglierla. In Live il sottofondo non si vede mai.
@v: 1.1.949

## Blocca
@m: blocca
@p: sottofondo
@s: Impedisce di spostare l'immagine trascinandola.
Con «Blocca» non puoi più spostare l'immagine trascinando sulla pianta: serve a non muoverla per sbaglio dopo averla messa a posto. «Calibra scala» e «Raddrizza» funzionano comunque.
@v: 1.1.949

## Rimuovi
@m: rimuovi
@p: sottofondo
@s: Toglie l'immagine da questo piano.
Toglie l'immagine di sottofondo dal piano che stai guardando. Il file resta nella cartella delle immagini di Home Assistant.
@v: 1.1.949

## Fine
@m: fine
@p: sottofondo
@s: Chiude il pannello Sottofondo.
Esce dalla modalità Sottofondo e torna alla selezione normale.
@v: 1.1.949

## Distanza reale
@m: distanza reale
@p: calibra scala
@s: La distanza vera tra i due punti cliccati, in cm.
Scrivi la distanza vera tra i due punti che hai cliccato, in centimetri. Il numero proposto è quello misurato oggi sulla pianta: se l'immagine è già in scala coincide.
@v: 1.1.949

## Applica
@m: applica
@p: calibra scala
@s: Ridimensiona l'immagine in base alla distanza scritta.
Ridimensiona l'immagine in modo che i due punti cliccati distino quanto hai scritto. Il primo punto resta fermo. Con Annulla (undo) torni indietro.
@v: 1.1.949

## Annulla
@m: annulla
@p: calibra scala|raddrizza
@s: Esce senza cambiare l'immagine.
Esce dalla misura senza cambiare nulla.
@v: 1.1.949
