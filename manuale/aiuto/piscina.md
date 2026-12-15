## Profondità
@s: Profondità della vasca, in cm.
@m: Profondità
@p: piscina
Profondità della vasca dal bordo al fondo (da 50 a 500 cm). Serve in 3D e per calcolare il volume d'acqua.

## Livello acqua sotto il bordo
@s: Di quanto l'acqua sta sotto il bordo, in cm.
@m: Livello acqua
@p: piscina
Distanza tra il bordo e la superficie dell'acqua. Insieme a profondità e superficie dà il volume d'acqua mostrato sotto; in 3D abbassa o alza l'acqua.

## Misure da entità (piscina)
@s: Mostra nella vasca temperatura, pH, cloro e livello letti da Home Assistant.
@m: Temperatura: entità|pH: entità|Cloro/ORP: entità|Livello: entità
@p: piscina
Collega a ogni misura un sensore di Home Assistant (sensor, input_number o number). Compare un'etichetta con un pallino colorato nella vasca, in 2D (Edit e Live): il semaforo.

Verde = valore nella fascia buona, arancione = fascia di attenzione (più larga), rosso = fuori. Le soglie vuote usano i valori tipici (per esempio temperatura 24–30 °C, pH 7,0–7,6; cloro in mV o mg/l; livello in %). Se l'unità non è riconosciuta devi scrivere tu le soglie, altrimenti non c'è il semaforo.

## Soglie del semaforo
@s: Fascia verde e fascia arancione della misura.
@m: Verde da|Arancione da
@p: piscina
Scrivi i valori minimo e massimo della fascia verde (tutto ok) e di quella arancione (attenzione, più larga); fuori è rosso. Vuoto = valori tipici, mostrati in grigio nel campo.

## Luci e copertura
@s: Luci della piscina e copertura: solo lo stato.
@m: Luci: entità|Copertura: entità
@p: piscina
Mostrano solo lo stato: i comandi restano in Home Assistant. In 3D, con le luci accese l'acqua si illumina; con la copertura chiusa un telo copre la vasca.
