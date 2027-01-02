## Rete Zigbee
@m: #zbmb
@s: Un tocco mostra o nasconde la rete Zigbee; due tocchi aprono le opzioni.
@v: 1.1.530
Disegna sulla pianta la tua rete Zigbee (ZHA o Zigbee2MQTT, l'app riconosce da sola quale usi): i nodi, cioè coordinator, router e dispositivi finali, e i collegamenti tra loro, con la qualità del segnale.

Come si usa:
- Un tocco accende o spegne la rete; il pulsante si colora quando è accesa.
- Due tocchi ravvicinati aprono il menu delle opzioni, anche a rete spenta.

Serve per capire se un sensore è lontano da un router, quali collegamenti sono deboli e quali dispositivi sono offline. Funziona in Edit e in Live, in 2D e in 3D. Richiede il collegamento a Home Assistant con ZHA oppure con Zigbee2MQTT (che a sua volta passa da MQTT).

I nodi si leggono da ZHA o da Zigbee2MQTT: se un dispositivo non compare, controlla che sia in una di queste due e non in un'altra integrazione (per esempio Tuya).

Cosa aspettarsi, in breve:
- Non è in tempo reale. Nodi e stato online/offline si rileggono da ZHA al massimo ogni minuto; collegamenti e LQI sono una fotografia delle tabelle dei vicini di ZHA, anche di diversi minuti fa. L'app non chiede a ZHA di rifare la scansione: se hai spostato un router o aggiunto un dispositivo, aspetta o aggiorna la topologia da Home Assistant.
- Con Zigbee2MQTT i collegamenti e l'LQI non si rileggono da soli: sono quelli dell'ultima scansione, che parte solo quando premi «Aggiorna mappa» nel menu Zigbee (vedi la scheda «Aggiorna mappa»). L'elenco dei dispositivi e lo stato online/offline si aggiornano invece circa ogni minuto.
- Il percorso mostrato dall'animazione è probabile, non quello reale: ZHA non dice da dove è passato ogni messaggio.
- Per questo l'«Animazione live» e la sezione «Zigbee2MQTT» del menu portano la dicitura «sperimentale»: sono funzioni in prova. Il percorso è una stima fatta sui collegamenti noti, e la scansione con Zigbee2MQTT è stata provata solo su un impianto di prova, non su tutte le installazioni.
- L'LQI non è uguale nelle due direzioni: sulla linea c'è il valore migliore. Un valore basso conta davvero solo se il dispositivo non ha altre strade.
- Offline non vuol dire guasto: i dispositivi a batteria che dormono (per esempio i telecomandi) possono risultare non disponibili per ore.
- Serve un utente amministratore di Home Assistant: con un utente normale ZHA non restituisce i dati e la rete non compare.
- I dispositivi offline non disegnano collegamenti, perché le loro tabelle sono vecchie.

I dettagli stanno nelle schede delle singole opzioni.

## Mostra la rete Zigbee
@s: Accende o spegne la rete sulla pianta.
@m: mostra la rete zigbee
Accende e spegne il disegno della rete: nodi con il loro anello colorato e linee tra i dispositivi. Le altre due opzioni («Struttura + Zigbee» e «Solo Zigbee») funzionano solo con la rete accesa.

Quanto è aggiornata la mappa: non è in tempo reale. L'elenco dei nodi e lo stato online/offline si rileggono da ZHA al massimo ogni minuto. I collegamenti e i valori LQI vengono dalle tabelle dei vicini che ZHA conserva: sono una fotografia dell'ultima scansione della rete, non una misura continua, e possono restare indietro anche di diversi minuti. Questa app non chiede a ZHA di rifare la scansione. Se hai appena spostato un router o aggiunto un dispositivo e la mappa non cambia, aspetta o fai aggiornare la topologia da Home Assistant (impostazioni di ZHA).

Serve un utente amministratore di Home Assistant: con un utente normale ZHA e Zigbee2MQTT non restituiscono i dati e la rete non compare.

## Aggiorna mappa (Zigbee2MQTT)
@s: Con Zigbee2MQTT i collegamenti si leggono con una scansione, lanciata da qui.
@m: aggiorna mappa, scansione, zigbee2mqtt, z2m
@v: 1.1.998
Compare nel menu Zigbee solo se usi Zigbee2MQTT (con ZHA non serve: le tabelle dei vicini sono già dentro Home Assistant e si leggono da sole).

Cosa fa: chiede a Zigbee2MQTT di fare la scansione della rete (interroga i router uno alla volta) e disegna i collegamenti con l'LQI di quella scansione. Finché non la premi, i nodi si vedono ma i collegamenti no.

Tempi e limiti, perché è bene saperli:
- Può durare da pochi secondi a qualche minuto; i dispositivi spenti o scomparsi la rallentano (Zigbee2MQTT aspetta la loro risposta). Mentre va, il pulsante dice «Scansione in corso». Se non risponde entro 5 minuti compare un avviso.
- Carica un po' la rete: falla quando serve (dopo aver spostato un router o aggiunto un dispositivo), non di continuo.
- Non si ripete da sola e il risultato è una fotografia, con l'ora dell'ultima scansione scritta sotto il pulsante. L'LQI non è una misura continua.
- È ricordata solo su questo browser: un tablet o un altro PC devono fare la loro scansione.
- I dispositivi a batteria che dormono (sensori, telecomandi) spesso non compaiono nei collegamenti, perché li vede solo il router che li ha come figli: possono restare senza padre.
- Come per ZHA, i dispositivi offline non disegnano collegamenti.
- Serve l'integrazione MQTT di Home Assistant con Zigbee2MQTT collegato e un utente amministratore. L'app usa il prefisso standard «zigbee2mqtt» degli argomenti MQTT.

## Struttura + Zigbee
@s: Muri e aperture restano pieni, il resto sfuma: risalta la rete.
@m: struttura + zigbee
Fa risaltare la rete: i muri e le aperture restano pieni, tutto il resto (arredi, luci, piscina…) sfuma. Utile per vedere solo l'essenziale della casa con i nodi sopra. Le segnalazioni (batteria bassa, non disponibile) restano solo per i dispositivi collegati a Zigbee, e i dispositivi non Zigbee non rispondono al tocco (per esempio una telecamera non si apre).

## Solo Zigbee
@s: Nasconde la struttura: restano solo i nodi (anche porte e finestre che sono nodi; in 3D disegnate solo come linee).
@m: solo zigbee
Nasconde del tutto la struttura della casa: restano visibili i nodi Zigbee, anche porte e finestre quando sono nodi della rete.

Spariscono anche gli effetti dei sensori e delle luci (onde e pulsazioni di presenza, aree di rilevamento, coni delle telecamere, onde degli speaker, luce proiettata), in 2D e in 3D: restano solo i nodi e la rete.

Attenzione: in questa modalità restano sospesi il volo della camera-drone sugli eventi (Segui allarme) e i pallini di evento sui pulsanti dei piani. Le segnalazioni (batteria bassa, non disponibile) restano visibili sui nodi e compaiono solo per i dispositivi Zigbee; gli altri dispositivi, nascosti, non si toccano (telecamere comprese). Per tornare alla normalità togli la spunta.

## Animazione live: cambi di stato
@s: Illumina il nodo e il suo percorso quando cambia stato.
@m: illumina il nodo
Quando un dispositivo Zigbee cambia stato (per esempio una porta si apre) il nodo si illumina insieme al suo percorso verso il coordinator, così vedi da dove passa il messaggio. È un'animazione, non cambia i dati.

Se il percorso passa da un nodo che non hai inserito in nessuna pianta, il tratto che lo salta è tratteggiato e compare un avviso arancione con il suo nome («Manca in pianta: …»): ti dice quale dispositivo Zigbee inserire per completare la pianta.

Il percorso è probabile, non quello reale: ZHA non dice da che strada è passato ogni singolo messaggio. Si disegna dal padre del sensore fino al coordinator, scegliendo il minor numero di salti sui collegamenti noti. Il messaggio può quindi essere passato altrove. Il nodo si illumina quando l'app vede cambiare l'entità, controllata circa ogni mezzo secondo: ritardi e rimbalzi molto rapidi possono non vedersi. Per questo serve a intuire la rete, non a diagnosticare un guasto.

## Animazione live: aggiornamenti di valore
@s: Illumina anche per i valori che si aggiornano spesso.
@m: anche agli aggiornamenti
Aggiunge l'animazione anche per i semplici aggiornamenti di valore (temperatura, umidità, batteria…). Sono molto frequenti: lasciala spenta se vuoi un disegno più calmo o se il tablet è lento.

## Animazione live: scurisci il resto
@s: Scurisce un poco la rete non coinvolta mentre un nodo si illumina.
@m: scurisci il resto
Mentre un nodo si illumina con il suo percorso, i collegamenti e i nodi che non ne fanno parte si scuriscono un poco, con una dissolvenza, così il percorso risalta. Finita l'animazione tutto torna normale. Di partenza è spenta; funziona in 2D e in 3D. Se hai una rete grande e un dispositivo lento, tienila spenta: ridisegna tutta la rete a ogni fotogramma.

## Cerca un dispositivo
@s: Evidenzia sulla pianta i nodi Zigbee che contengono le parole scritte.
@m: #zbsi
Con la rete Zigbee accesa compare la finestra «Cerca nella rete Zigbee»: in 2D in alto al centro, sotto la barra dei menu; in 3D in basso al centro (il tasto «–» la riduce al titolo). Scrivi una o più parole: i nodi il cui nome, modello, entità (id o nome descrittivo) o nome sulla pianta le contengono tutte (senza badare a maiuscole e accenti) vengono cerchiati in magenta, con un anello che pulsa e una piccola lente, in 2D e in 3D; il giallo resta all'animazione live. Sotto il campo trovi l'elenco con il piano di ciascuno: toccandone uno, in 2D, la pianta passa a quel piano e lo centra. Cancella il testo per togliere gli anelli; non viene ricordato alla chiusura dell'app. Cerca solo tra i nodi della rete Zigbee (ZHA); un nodo non ancora collegato a un oggetto della pianta compare nell'elenco come «non sulla pianta».

## Legenda e nodi Zigbee
@s: Colori delle linee e dei nodi, e elenco dei nodi della rete.
@m: #zbm
Sotto le opzioni trovi la legenda.

Colore delle linee tra i router (il numero è l'LQI, la qualità del collegamento):
- verde, 150 e oltre: ottimo;
- giallo, da 80 a 149: buono;
- arancio, da 30 a 79: debole;
- rosso, sotto 30: critico.

Come leggere l'LQI: il segnale tra due dispositivi non è uguale nelle due direzioni (A può vedere B bene e B vedere A male). Sulla linea compare il valore migliore dei due. Un valore basso non vuol dire per forza un problema: conta se il dispositivo ha altre strade. Un dispositivo con un solo collegamento debole è invece un punto fragile della rete.

Segnale con Zigbee2MQTT: nella scheda di un dispositivo compare «LQI n (ricevuto … fa)», preso dall'ultimo messaggio che il dispositivo ha mandato a Zigbee2MQTT (campo linkquality, da 0 a 255), e «Ultimo contatto» si aggiorna da solo. Il valore compare dopo il primo messaggio del dispositivo, quindi un sensore a batteria che parla di rado può restare senza segnale per un po'. Zigbee2MQTT non manda l'RSSI in dBm, perciò con Z2M c'è solo l'LQI. L'app ascolta i messaggi dei dispositivi con un solo nome, senza barre (se un nome contiene «/» quel dispositivo non è coperto).

Segnale «(non misurato)»: nella scheda di un dispositivo a batteria (per esempio un telecomando) può comparire «LQI 0 · RSSI −100 dBm (non misurato)» anche se il dispositivo funziona e ha parlato da poco. Quei due valori sono quelli che ZHA ha salvato, non li calcola l'app, e non descrivono il collegamento reale: in una prova su un telecomando IKEA il registro dettagliato di ZHA mostrava pacchetti con LQI tra 16 e 92 mentre ZHA teneva 0 e −100. Che cosa fare: in Home Assistant abilita le entità LQI e RSSI del dispositivo (di solito sono disattivate); sullo stesso telecomando, dopo averle abilitate, la scheda ha mostrato i valori veri (LQI 28, RSSI −93, uguali a quelli dei pacchetti). È un'osservazione su un solo dispositivo, non una regola dimostrata. Contano solo i valori diversi da 0 e −100.

Dati scartati: le tabelle dei vicini dei dispositivi offline sono vecchie, quindi non si disegnano; i dispositivi che non esistono più in ZHA (fantasmi) si ignorano.

Offline non vuol dire guasto: i dispositivi a batteria che dormono (per esempio i telecomandi) possono risultare non disponibili per alcune ore pur funzionando.

Altri segni: la linea tratteggiata va dal sensore al suo router padre (stesso colore dell'LQI); l'anello del nodo è viola per il coordinator, blu per i router, grigio per i dispositivi finali, rosso tratteggiato se non disponibile; «↕N» indica N collegamenti verso altri piani.

Tocca una linea per vedere LQI e tipo del collegamento e, per i due dispositivi, nome, ruolo, modello, piano e stanza. In 2D le linee sono quelle del piano mostrato; in 3D di tutti i piani visibili, anche attraverso muri e solai.

Più in basso c'è l'elenco dei nodi: «Solo da inserire sulla pianta» mostra quelli non ancora disegnati, «Tutti i nodi» l'intera rete. Il pallino è del colore del ruolo, rosso se il nodo è offline. «Clima non in ZHA» elenca i termostati che non sono ZHA: la mappa legge solo ZHA.

## Zigbee: nodo collegato
@s: Il nodo Zigbee dell'entità collegata: ruolo, stato e segnale.
@m: zigbee:
Quando l'entità collegata appartiene a un dispositivo ZHA, qui vedi il nodo: nome, ruolo (coordinator, router, dispositivo finale a batteria o di rete) e lo stato.

Per un dispositivo finale: il router padre e il suo LQI. Per un router: quanti collegamenti ha, il migliore LQI e quanti dispositivi sono agganciati a lui. Se il nodo è offline lo dice, con la data da cui non è raggiungibile.

Se l'elemento non porta da solo a un nodo, il pulsante «Collega a nodo Zigbee…» lo collega a mano a uno dei nodi ancora non disegnati (utile per il coordinator nell'Hub o per i nodi senza entità).
