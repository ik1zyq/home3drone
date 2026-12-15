## Accesa / Spenta
@s: Stato della luce nella pianta (in Live comanda Home Assistant).
@m: Accesa|Spenta
@p: luce|lampada|plafoniera|lampadario|faretto|applique|lampione|striscia led
In Edit sceglie se la luce è accesa o spenta: così vedi come illumina in 2D (luce proiettata) e in 3D (luce e alone). Lo stato resta salvato nella pianta («Demo Luci on/off» del menu 3D li cambia tutti insieme).

In Live, se la luce è collegata a un'entità, lo stato lo decide Home Assistant e questi pulsanti non servono.

## ID/entità della luce
@s: Entità light o switch di Home Assistant che comanda questa luce.
@m: ID/entità
@p: luce|lampada|plafoniera|lampadario|faretto|applique|lampione|striscia led
Collega la luce a un'entità di Home Assistant. In Live la luce si accende e si spegne come quella vera, con il suo colore e la sua luminosità. Un doppio tocco in Live la accende o spegne; un tocco lungo apre il pannello con intensità, temperatura colore e colore (secondo ciò che la luce supporta).

Se l'entità non è disponibile compare tra le Segnalazioni con un «!».

## Altezza da terra (luce)
@s: Altezza a cui sta la luce, in cm.
@m: Altezza da terra
@p: luce|lampada|plafoniera|lampadario|faretto|applique|lampione|striscia led
Altezza della luce dal pavimento (conta in 3D). Di partenza è quella tipica del tipo di luce. Per le lampade da scrivania vedi anche «Appoggia».

## Intensità
@s: Quanto illumina, in % (100 = normale).
@m: Intensità
@p: luce|lampada|plafoniera|lampadario|faretto|applique|lampione|striscia led
Regola la forza della luce in pianta e in 3D (da 0 a 500; di partenza 100). Serve per bilanciare le luci tra loro: per esempio abbassarla per un faretto troppo abbagliante, o alzarla per una luce che sembra debole.

## Raggio luce
@s: Fino a dove arriva la luce, in cm.
@m: Raggio luce
@p: luce|lampada|plafoniera|lampadario|faretto|applique|lampione|striscia led
Distanza massima a cui la luce arriva (da 50 a 3000 cm; di partenza dipende dal tipo: lampione 20 m, faretto esterno 12 m, faretto incassato 6 m, lampade da tavolo 2,5 m, le altre 4,2 m).

In 2D la luce accesa disegna un'area con questo raggio, sfumata dal centro al bordo e tagliata dai muri. Il vetro la lascia passare (finestre, porte «A vetri»); porte piene, cancelli e portoni la fermano. Si può regolare quanto è marcata in Impostazioni generali › Sito e bussola, «Luce proiettata».

## Appoggia
@s: La lampada da scrivania si posa sul mobile sotto o sta a terra.
@m: Appoggia
@p: luce|lampada|plafoniera|lampadario|faretto|applique|lampione|striscia led
Solo per le lampade da scrivania (anche articolata). «Appoggiato»: si posa sul mobile che ha sotto. «Pavimento»: sta sempre a terra.

## Inclinazione verso il basso (faretto esterno)
@s: Quanto il fascio del faretto esterno punta in basso, in gradi.
@m: Inclinazione verso il basso
@p: faretto esterno
@v: 1.1.908
Di partenza 35° (da 5° a 80°). Più è alta, più il fascio cade vicino al muro; più è bassa, più il fascio arriva lontano. Il faretto si appoggia al muro più vicino e illumina verso l'esterno, in avanti e in basso.

## Lunghezza (striscia LED)
@s: Lunghezza della striscia LED, in cm.
@m: Lunghezza
@p: striscia led
Lunghezza della striscia (da 10 a 600 cm). Si ruota con «Rotazione» o con la maniglia sulla pianta.

## Segui in 3D (luce)
@s: In Live 3D la camera va a vedere quando la luce si accende.
@m: Segui in 3D
@p: luce|lampada|plafoniera|lampadario|faretto|applique|lampione|striscia led
Con la casella accesa, in Live 3D quando questa luce cambia stato la camera si sposta a guardarla (volo del drone), se «Segui eventi» del menu 3D è acceso. «Distanza volo» regola a che distanza si ferma (vuoto = automatica); «Prova volo» lo fa partire subito, in 3D, per controllare.
