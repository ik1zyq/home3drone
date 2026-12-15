## Piano (pannello)
@s: Nome, numero, quota e altezza del piano corrente.
@m: Quota = altezza del pavimento
@p: piano
Il pannello descrive il piano che stai guardando (quello evidenziato tra i pulsanti dei piani). Da qui lo rinomini, ne cambi la posizione in altezza, ne aggiungi altri sopra o sotto, lo sposti, lo duplichi o lo elimini.

Ogni piano ha la sua pianta (muri, stanze, dispositivi); in 3D i piani si impilano in base alla quota.

## Numero
@s: Numero del piano sul pulsante (0 = terra, negativi = interrati).
@m: Numero
@p: piano
Numero del piano: 0 per il piano terra, 1, 2… per i piani sopra, −1 per un seminterrato, −2… per gli interrati. Se il nome è uno di quelli automatici («Piano terra», «Piano 1», «Seminterrato», «Interrato 2»…) cambiando il numero il nome si aggiorna da solo; un nome scelto a mano non si tocca. L'altezza vera è la quota.

## Quota
@s: Altezza del pavimento dal suolo, in cm.
@m: Quota
@p: piano
Altezza del pavimento di questo piano rispetto a terra (0 = livello del suolo). In 3D sposta tutto il piano su o giù. Quando aggiungi o sposti piani le quote si ricalcolano impilandoli (quota del piano sotto + sua altezza); cambiarla a mano serve per dislivelli o mezzi piani, e se superi un altro piano l'ordine si riordina da solo.

## Altezza
@s: Altezza interna del piano, in cm.
@m: Altezza
@p: piano
Altezza dei muri di questo piano, dal pavimento al soffitto (cm). Va da 150 a 600 cm. Cambia l'altezza dei muri in 3D; la quota dei piani sopra non si aggiorna da sola finché non aggiungi o sposti un piano, quindi dopo averla cambiata controlla la quota di quelli sopra.

## Piano sopra / sotto
@s: Aggiunge un piano nuovo sopra o sotto quello corrente.
@m: ＋ Piano sopra|＋ Piano sotto
@p: piano
Crea un piano nuovo sopra o sotto quello corrente, con la stessa altezza, e lo seleziona. Vi vengono copiati i muri perimetrali del piano accanto (così il contorno è già pronto); il resto parte vuoto e i piani esistenti non vengono toccati. Il nome segue il numero (Piano 1, Seminterrato…).

## Sposta su / giù
@s: Cambia l'ordine del piano rispetto agli altri.
@m: ▲ Sposta su|▼ Sposta giù
@p: piano
Scambia il piano corrente con quello sopra o sotto, e le quote si ricalcolano per tenerli impilati. Serve se li hai creati in ordine sbagliato. I nomi automatici seguono il nuovo numero.

## Duplica piano
@s: Crea una copia completa del piano corrente.
@m: Duplica piano
@p: piano
Copia il piano con tutto il suo contenuto (muri, stanze, aperture, dispositivi, scale, tetti). Comodo per piani simili: poi modifichi solo le differenze. Nella copia le entità di Home Assistant e i collegamenti Zigbee dei dispositivi sono tolti (e i comandi delle aperture svuotati), per non comandare lo stesso dispositivo da due punti: vanno ricollegati.

## Elimina piano
@s: Elimina il piano corrente e tutto ciò che contiene.
@m: Elimina piano…
@p: piano
Chiede conferma indicando quanti muri, stanze e dispositivi contiene, poi elimina il piano. I piani sopra scendono a riempire il vuoto (se elimini il piano terra, quello sopra diventa il nuovo piano terra). Si può annullare con ↶. Il pulsante compare solo se ci sono almeno due piani.
