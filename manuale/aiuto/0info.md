## Avvia una demo o un tour
@s: Volo del drone o passeggiata in casa, con valori simulati o reali.
@m: #demosel
Tre modi per far girare la casa da sola (solo in Live 3D):
- **Demo: volo drone (dati simulati)**: un giro continuo attorno alla casa, che si avvicina e si alza a turno. Un tocco non lo ferma: si esce con «■ Esci» nella barra «Demo · Volo Drone» in basso, o da qui. Nella stessa barra un cursore regola la velocità del volo (in m/s).
- **Demo: tour a piedi (dati simulati)**: una passeggiata a 160 cm. Parte da fuori, entra dal portoncino e visita le stanze del piano passando dalle porte; i valori sugli arredi sono simulati e porte e cancello si aprono all'arrivo.
- **Tour a piedi (dati reali)**: lo stesso percorso, ma con i dati veri di Home Assistant.

Durante le due demo le segnalazioni vere (batterie basse, entità non disponibili) non compaiono: si vedono solo quelle simulate. Finita la demo tornano.

Nel tour la camera si ferma al centro di ogni stanza e guarda solo dove c'è qualcosa (arredi, dispositivi, finestre). Nella barra del tour in basso ci sono i comandi stanza precedente, pausa, stanza successiva e «■ Esci», più un cursore che regola la velocità (in m/s).

## Diagnostica sviluppatore
@s: Dati tecnici per capire perché la vista 3D è lenta; non serve all'uso normale.
@m: Diagnostica sviluppatore
@c: #hlpd
Apre una finestra che misura quanto costa la vista 3D sul tuo dispositivo, per decidere dove ottimizzare in base a numeri e non a sensazioni. Per le misure serve la vista 3D aperta.

## Misura in uso
@s: Muove la camera da sola e misura i fotogrammi.
@m: Misura in uso
@c: #perfd
Per circa dodici secondi l'app ruota, fa zoom e sposta la vista da sola (quattro secondi ciascuno: non toccare), misurando i fotogrammi al secondo di ogni gesto. Dice quanti fps, il tempo tipico, il peggiore e quanti scatti superano 50 ms. Sotto i 30 fps in un gesto la vista si sente lenta. Essendo sempre uguale, serve a confrontare prima e dopo una modifica.

## Dove va il tempo
@s: Mostra quali funzioni costano di più in ogni fotogramma.
@m: Dove va il tempo
@c: #perfd
Misura quanto tempo richiede ogni parte dell'app per disegnare un fotogramma 3D e mostra le più costose, poi fa un secondo profilo di tre secondi mentre la vista ruota. Se il tempo dell'app è molto meno di quello del fotogramma, il resto è fuori dal codice: scheda grafica, composizione del browser, numero di pixel. Non toccare durante la misura.

## Copia (prestazioni)
@s: Copia il rapporto per mandarlo.
@m: Copia
@c: #perfd
Copia tutto il testo del rapporto, per incollarlo in un messaggio quando chiedi aiuto sulle prestazioni. Se il dispositivo non lo permette, il testo viene selezionato e lo copi dal menu.

## Segnalazioni in pianta e in 3D
@m: #sgn
@s: Contatore e elenco dei segnali: batteria bassa, entità non disponibili.
Il contatore in basso mostra quanti segnali ci sono (batteria bassa, entità non disponibile) e un tocco apre l'elenco, con «Vai» per raggiungerli. In pianta e in 3D i segnali (il «?», la batteria) si aprono in Live con un doppio tocco, così il dito che ruota o sposta la vista partendo da un segnale non lo apre per sbaglio. In Edit basta un tocco.
@v: 1.1.950
