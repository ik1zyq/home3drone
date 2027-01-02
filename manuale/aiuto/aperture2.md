## Stile del portone
@s: Portone garage basculante o ad ante.
@m: Stile
@p: portone
Sceglie come si apre il portone garage: basculante (il pannello si alza) oppure ad ante (si apre come un cancello a battente, con le impostazioni delle ante).

## Durata apertura
@s: Secondi che impiega ad aprirsi (cancello e portone).
@m: Durata apertura
@p: cancello|portone
Durata in secondi dell'animazione di apertura o chiusura, da 2 a 60 (di partenza 10 per il cancello, 15 per il portone). Serve a farlo muovere come quello vero. «Prova apertura» usa al massimo 5 s per non farti aspettare.

## Comando
@s: Entità di Home Assistant che apre o chiude (cover, switch, button, script).
@m: Comando
@p: cancello|portone
Entità che parte quando in Live tocchi due volte il cancello o il portone, dopo una conferma. Può essere una cover, un interruttore, un pulsante o uno script.

Se lasci vuoto e l'entità di stato è una cover, comanda quella. Senza nessun comando, in Live il cancello o il portone mostra solo lo stato.

## Ingresso del Tour in casa
@s: Questo portoncino è dove il Tour a piedi entra in casa.
@m: Ingresso del Tour in casa
@p: porta
Solo per i portoncini. Segna la porta da cui il Tour a piedi (demo o dati reali) entra in casa. Serve una stanza normale dietro la porta; se più portoncini hanno la spunta vale il primo.

## Partenza del Tour in casa
@s: Il Tour a piedi parte da questo cancello.
@m: Partenza del Tour in casa
@p: cancello
Con la casella accesa il Tour a piedi parte da 10 m fuori da questo cancello. Senza nessuna spunta usa il cancello più vicino che sia ad almeno 4 m dalla porta d'ingresso.

## Partenza del Volo Drone
@s: Il volo demo del drone parte da qui, da terra.
@m: Partenza del Volo Drone
@p: porta|cancello
Il volo demo del drone parte da terra da questo punto (cancello o portoncino).

## Serratura Smart: lato
@s: Mette una serratura smart al posto della maniglia sul lato scelto.
@m: Al posto della maniglia sul
@p: porta
Sostituisce la maniglia, sul lato scelto, con una serratura smart (con unità di riconoscimento facciale sull'altro lato, se lasci la casella). I lati sono indicati come «interno» ed «esterno» in base alle stanze vicine. «Nessuna» lascia la maniglia.

## Entità serratura
@s: Entità lock di Home Assistant della serratura smart.
@m: Entità serratura
@p: porta
Entità «lock.» della serratura. Dopo il collegamento compare lo stato letto (per esempio «chiusa») o «non trovata o non disponibile».

## Unità riconoscimento viso
@s: Disegna anche l'unità di riconoscimento facciale sul lato opposto.
@m: Unità riconoscimento viso
@p: porta
Aggiunge, sul lato opposto alla serratura, il disegno dell'unità di riconoscimento facciale. Toglila se non ce l'hai.
