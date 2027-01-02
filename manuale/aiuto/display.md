## Montaggio (display)
@s: Dove sta il display: a parete, appoggiato, a pavimento o sul tetto.
@m: Montaggio
@p: display
- A parete: si appende a un muro, con «Quota centro» e «Sporgenza».
- Appoggiato: sta su un mobile o a terra (televisore, schermo su un tavolo) e lo ruoti con «Guarda verso».
- A pavimento: disteso a terra; è l'unico montaggio in cui l'immagine si vede anche in 2D.
- Sul tetto: segue la falda sotto il display e sparisce se nascondi il tetto in 3D.

## Sporgenza
@s: Quanto il display si stacca dalla parete, in cm.
@m: Sporgenza
@p: display
Un display a parete messo sull'asse di un muro finisce dentro il muro e non si vede. Con «Sporgenza» lo porti fuori verso la faccia verso cui guarda: se serve, il pannello scrive da solo il valore giusto.

## Immagine da file
@s: Dove mettere il file e come caricarlo con «Sfoglia…».
@m: Immagine|Dal dispositivo
@p: display immagine
@v: 1.1.940
Con la sorgente «File o indirizzo» scrivi il nome di un file (per esempio foto.png) oppure un indirizzo web completo. I file stanno nella cartella /config/home3drone/immagini/ di Home Assistant, la stessa del sottofondo. «Sfoglia…» sceglie l'immagine dal tuo dispositivo, la carica in quella cartella e scrive il nome nel campo (PNG, JPG, WEBP o GIF, massimo 8 MB; serve il collegamento a Home Assistant). Se nella cartella c'è già un file con lo stesso nome ti chiede se sostituirlo.

## Aggiorna ogni
@s: Ogni quanti secondi rilegge l'immagine.
@m: Aggiorna ogni
@p: display immagine
Con un'entità di Home Assistant, se lasci vuoto, l'immagine si rinnova ogni 5 secondi. Con un file o un indirizzo, se lasci vuoto non si aggiorna mai: va bene per una foto fissa, mentre per un'immagine che cambia (per esempio una webcam) metti un tempo.

## Mostra l'immagine in 2D
@s: Miniatura dell'immagine nella pianta 2D, larga quanto il display.
@m: Mostra l'immagine in 2D
Per i display con immagine montati a parete o appoggiati. In 2D compare una piccola immagine larga quanto il display, dal lato verso cui guarda, in Edit e in Live. Con il montaggio a pavimento o sul tetto l'immagine si vede già dentro il display. È spenta di partenza: ogni miniatura è un'immagine in più da caricare da Home Assistant e sui tablet lenti pesa. In 3D non cambia nulla.

## Ruota come il display (2D)
@m: Ruota come il display
Compare con «Mostra l'immagine in 2D». Di partenza la miniatura sta sempre dritta, così si legge. Con la casella accesa si inclina come il display: capovolta se il display guarda in basso, di lato su un muro verticale. Serve solo se vuoi vedere l'immagine orientata come sulla parete.
