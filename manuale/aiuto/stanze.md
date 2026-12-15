## Nome sul pavimento (3D)
@s: Scrive il nome della stanza sul pavimento in 3D.
@m: Nome sul pavimento
@p: stanza
In 3D il nome della stanza viene scritto sul pavimento, insieme alla temperatura (se c'è un sensore di temperatura dentro) e al brano in riproduzione (se attivi la casella sotto). Si accende e spegne per tutte le stanze con «Nomi stanze» del menu 3D. Non compare se la stanza non ha un nome.

## Mostra brano in riproduzione
@s: In Live mostra sotto il nome il brano suonato dagli speaker della stanza.
@m: Mostra brano in riproduzione
@p: stanza
In Live, sotto il nome della stanza compare il brano in riproduzione degli speaker che hai messo dentro la stanza (se sono più di uno, il primo più «+N»). Serve che gli speaker siano collegati a un'entità media player.

## Senza pavimento
@s: La stanza conta come stanza ma in 3D non ha il pavimento (vuoti, doppie altezze).
@m: Senza pavimento
@p: stanza
Per un vuoto, una doppia altezza o un'apertura sul piano sotto: lo spazio resta una stanza (i muri verso di esso hanno la faccia interna) ma in 3D non si disegna il pavimento, così si vede il piano sotto.

## Presenza da entità
@s: Illumina la stanza quando un sensore dice che c'è qualcuno.
@m: ID/entità
@p: stanza
Collega la stanza a un'entità di Home Assistant che indica la presenza (un sensore di movimento o presenza, una persona, un tracker, un interruttore). Quando è «acceso» la stanza si illumina: in 2D il riquadro diventa più marcato, in 3D il pavimento si accende. Sotto compare lo stato letto («presenza» o «libera»).

Serve a vedere a colpo d'occhio dove c'è qualcuno in casa.

## Mostra presenza con
@s: Sceglie come si vede la stanza occupata: colore, bordo luminoso o entrambi.
@m: Mostra presenza con
@p: stanza
Di base la stanza occupata si colora più piena (in 2D) o si accende (in 3D), come prima. Con «Bordo luminoso» la stanza resta com'è ma compare una cornice ambra con un alone: in 2D è un contorno spesso 4 px, in 3D una striscia sempre accesa sul perimetro del pavimento. «Colore e bordo» li unisce. Il bordo è utile con colori chiari o scuri, dove il solo riempimento cambia poco, e con schermi piccoli come il telefono. Il colore del bordo è lo stesso per tutte le stanze.

## Prova (pavimento illuminato)
@s: Simula la presenza per vedere come si illumina la stanza.
@m: Prova (pavimento illuminato)
@p: stanza
Accende la stanza come se ci fosse qualcuno, senza bisogno dell'entità, per vedere l'effetto. È temporanea: si spegne da sola dopo qualche secondo (vedi «Durata delle prove» in Sito e bussola) e non viene salvata. In 3D, con la stanza selezionata, il pavimento resta com'è e la selezione si vede come contorno azzurro, così l'effetto si legge anche mentre cambi le proprietà.

## Colore (stanza)
@s: Colore della stanza (riquadro in 2D, pavimento in 3D).
@m: Colore
@p: stanza
In 2D colora il riquadro della stanza, in 3D il suo pavimento. «Auto» usa il colore predefinito («Colori default»: pavimento stanze).

## Soffitto
@s: Colore del soffitto, visto dal piano di sotto in 3D.
@m: Soffitto
@p: stanza
Il soffitto di questa stanza si vede in 3D dal piano sotto. «Bianco» torna al colore di partenza.

## Trasforma in Area
@s: Trasforma la stanza in un'area esterna (erba, ghiaia…).
@m: Trasforma in Area
@p: stanza
Per giardini e vialetti disegnati come stanza per sbaglio: diventa un'area esterna (di partenza erba, poi scegli la superficie nel pannello). Un'area non ha pavimento interno, nome sul pavimento né presenza.

## Vertici
@s: Come modificare la forma della stanza.
@m: Vertici:
@p: stanza
Sulla pianta compaiono dei cerchi sui vertici: trascina un cerchio pieno per spostare quel vertice; tocca il cerchio vuoto a metà di un lato per aggiungere un nuovo vertice. Selezionando un vertice compare «Elimina vertice». Le stanze rettangolari hanno prima «Forma libera».
