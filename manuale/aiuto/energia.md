## Fotovoltaico: ID/entità
@s: Sensore con la potenza prodotta (W, kW o MW).
@m: ID/entità
@p: fotovoltaico
Va scelto un sensor che dà la potenza istantanea prodotta dall'impianto: l'unità (W, kW, MW) viene riconosciuta da sola. La potenza compare come scritta sul campo (sotto 1 kW in W, sopra in kW) e decide quanto sono luminosi i pannelli in 3D.

Senza entità la scritta mostra «—».

## Potenza massima (kWp)
@s: La potenza di picco dell'impianto, usata come fondo scala.
@m: Potenza massima
@p: fotovoltaico
Serve da fondo scala: la produzione attuale divisa per questa potenza decide quanto sono accesi i pannelli in 3D e quanto corrono i tratti gialli del cavo. Se la lasci vuota usa 0,4 kWp per pannello (il valore «auto» mostrato nel campo); mettila uguale alla potenza di targa dell'impianto per avere un effetto fedele.

## Auto: entità
@s: Tre entità: percentuale di carica, in carica, collegata.
@m: ID/entità carica|Entità in carica|Entità collegata
@p: auto
Ognuna è facoltativa. «ID/entità carica» è la percentuale della batteria dell'auto (barra sull'auto). «Entità in carica» e «Entità collegata» sono interruttori o sensori on/off: la prima accende il contorno verde (sta caricando), la seconda quello blu (è collegata ma non carica).

## Tipo (auto)
@s: Cambiando il tipo le misure tornano a quelle del modello.
@m: Tipo
@p: auto
Sceglie la forma dell'auto. Attenzione: cambiando tipo Lunghezza, Larghezza e Altezza vengono riportate ai valori di quel modello, anche se le avevi modificate.
