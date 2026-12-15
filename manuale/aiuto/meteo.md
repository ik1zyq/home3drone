## Entità della stazione meteo
@s: Ogni misura ha il suo sensor di Home Assistant; sono tutte facoltative.
@m: ID/entità temperatura|Entità
@p: stazione meteo
Temperatura, umidità, pressione, vento, raffica, direzione del vento, pioggia di oggi, intensità della pioggia, indice UV e luminosità: ognuna si collega al suo sensor, e puoi lasciare vuote quelle che la tua stazione non ha.

L'elenco propone prima i sensori che hanno il tipo giusto (per esempio «temperatura» per la temperatura); se non ne trova mostra tutti i sensor. I valori vengono convertiti da soli: °F in °C, m/s, mph e nodi in km/h, inHg, Pa, kPa e mmHg in hPa, pollici in mm.

Senza nessuna entità, in Edit la stazione mostra valori d'esempio.
