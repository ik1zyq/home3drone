## Tipo
@s: Muro, recinzione, ringhiera o siepe.
@m: Tipo
@p: muro|recinzione|ringhiera|siepe
Il pannello descrive il muro selezionato; lo stesso pannello serve per recinzioni, ringhiere e siepi, che sono muri di un altro «Tipo», con altezza e aspetto diversi. Gli estremi si spostano trascinando i pallini sulla pianta; muri che si toccano restano agganciati.

Con questo menu cambi la natura dell'elemento. Passando da muro a recinzione, ringhiera o siepe spessore e altezza vengono riportati ai valori tipici (altezza: recinzione e siepe 150 cm, ringhiera 100 cm; spessore: recinzione 6, ringhiera 5, siepe 60); tornando a muro spessore 20 cm e altezza del piano. Puoi sempre rifinirli dopo.

## Stile (recinzione)
@s: Aspetto della recinzione: rete, doghe, sbarre o pieno.
@m: Stile
@p: recinzione
Sceglie come si disegna la recinzione in 3D: rete metallica, doghe di legno, sbarre o pannello pieno. In 2D resta una linea.

## Quota base
@s: Altezza da terra a cui parte la recinzione, ringhiera o siepe.
@m: Quota base
@p: recinzione|ringhiera|siepe
Altezza dal pavimento del piano a cui parte l'elemento (0 = a terra; fino a 1000 cm). Serve per mettere una ringhiera sopra un muretto o un balcone, o una siepe in una fioriera.

## Sul muro
@s: Appoggia l'elemento sopra il muro sotto di lui.
@m: Sul muro
@p: recinzione|ringhiera|siepe
Cerca un muro sotto al centro dell'elemento e porta la quota base in cima a quel muro. Se non ne trova nessuno ti avvisa e la mette a terra.

## A terra
@s: Rimette la quota base a zero.
@m: A terra
@p: recinzione|ringhiera|siepe
Porta la quota base a 0: l'elemento parte dal pavimento del piano.

## Lunghezza
@s: Lunghezza del muro, in cm.
@m: Lunghezza
@p: muro|recinzione|ringhiera|siepe
Cambia la lunghezza muovendo il secondo estremo lungo la stessa direzione. Il primo estremo resta fermo; i muri agganciati al secondo estremo lo seguono. Minimo 10 cm.

## Spessore
@s: Spessore del muro, in cm.
@m: Spessore
@p: muro|recinzione|ringhiera|siepe
Spessore in cm (da 5 a 60; per le siepi fino a 200). Il muro è centrato sulla linea disegnata: cambiando lo spessore cresce da entrambi i lati.

## Altezza
@s: Altezza del muro, in cm.
@m: Altezza
@p: muro|recinzione|ringhiera|siepe
Altezza in cm da 50 a 600 (di partenza 270). In 3D è l'altezza vera; gli elementi sul muro (finestre, porte) vanno controllati se la riduci molto.

## Colore interno
@s: Colore del lato interno del muro (Auto = come l'esterno).
@m: Colore interno
@p: muro
Colore della faccia rivolta verso una stanza. «Auto» usa il colore dell'esterno (o quello della finitura se c'è). Serve per avere, per esempio, intonaco colorato fuori e pareti chiare dentro.

## Colore
@s: Colore del muro in 3D (Auto = colore predefinito).
@m: Colore
@p: muro|recinzione|ringhiera|siepe
Colore del muro (o della recinzione, ringhiera, siepe) in 3D. «Auto» usa il colore predefinito, che puoi cambiare per tutti in «Colori default»; con un colore tuo l'elemento non cambia più con i default.

## Finitura interno
@s: Trama del lato interno (mattoni, intonaco, pietra).
@m: Finitura interno
@p: muro
Trama applicata alla faccia interna del muro in 3D. «Auto» segue la finitura interna di default («Colori default»); «Colore pieno» toglie la trama e usa il colore interno.

## Finitura
@s: Trama dell'esterno del muro (mattoni, intonaco, pietra).
@m: Finitura
@p: muro
Trama applicata all'esterno del muro in 3D: mattoni a vista, intonaco ruvido o pietra. «Auto» segue la finitura di default («Colori default»); «Colore pieno» usa solo il colore. In 2D non si vede.

La scritta sotto spiega quale faccia è considerata interna: tra due stanze entrambe le facce sono interne (la finitura esterna non si vede); con una sola stanza vicina l'esterno è sull'altro lato.

## Lato interno
@s: Quale faccia del muro è quella interna.
@m: Lato interno
@p: muro
Di norma il lato interno si capisce dalle stanze vicine («Auto»). Se non ci sono stanze, o vuoi forzarlo, scegli tu da che lato sta l'interno: il colore interno va su quel lato, la finitura sull'altro.

## Sgancia dai muri vicini
@s: Sposta questo muro senza trascinare quelli agganciati.
@m: Sgancia dai muri vicini|Annulla sgancio
@p: muro|recinzione|ringhiera|siepe
@v: 1.1.910
Compare quando il muro è agganciato ad altri. Dopo «Sgancia» trascini il muro da solo; a fine spostamento si riaggancia agli estremi vicini (compare l'avviso «Muro riagganciato»). «Annulla sgancio» lo lascia dov'era.

## Elimina (muro)
@s: Elimina l'elemento selezionato.
@m: Elimina
@p: muro|recinzione|ringhiera|siepe
Elimina l'elemento insieme a porte e finestre che ci sono sopra. Si può annullare con ↶.
