@@c: !#pn
## Piani
@m: piani
Apre il pannello dei piani: nome, numero, quota (altezza del pavimento da terra) e altezza di ogni piano; aggiungi un piano sopra o sotto, spostalo su o giù, duplicalo. Serve almeno un piano.

## Stanze
@m: stanze
Raggruppa gli strumenti per disegnare le stanze: rettangolare, libera e automatica. Le stanze danno il pavimento, il nome e permettono al drone di entrare dalle porte.

## Rettangolare
@m: rettangolare
Disegna trascinando un rettangolo (stanza o area). Gli angoli si muovono insieme; con «Forma libera» nel pannello puoi poi spostare ogni vertice.

## Automatica
@m: automatica
La stanza si calcola dai muri che la circondano, senza dover disegnare il contorno.

## Aree
@m: aree
Raggruppa gli strumenti per disegnare aree esterne (erba, ghiaia, autobloccanti, asfalto): rettangolare o libera. Il tipo di superficie si sceglie nel pannello.

## Muro
@m: muro
Disegna un muro tra due punti. Spessore, altezza, finitura e altro si cambiano nelle proprietà. Gli agganci aiutano a tenere le linee dritte; con Alt premuto l'aggancio si spegne.

## Porta
@m: porta
Inserisce una porta su un muro: toccando il muro nel punto voluto. Si può collegare a un'entità (sensore o serratura) per vederla aperta o chiusa in Live.

## Finestra
@m: finestra
Inserisce una finestra o portafinestra su un muro. Misure, apertura e tapparella si impostano nelle proprietà; si può collegare a un sensore per vederla aperta in Live.

## Scala
@m: scala|#nsScala|#nsScalaL
Inserisce una scala: dritta, a L, a U o a chiocciola. Il piano sopra ha il vuoto della scala.

## Tetto
@m: tetto
Si trascina un riquadro, il tetto nasce a due falde e poi si modella con le maniglie (pendenza, sporgenza, spessore, colore).

## Tenda da sole
@m: tenda da sole
Tenda motorizzata: si appoggia al muro e si collega a un'entità cover per vederla aprirsi e chiudersi.

## Cancello
@m: cancello
Inserisce un cancello su una recinzione o un muro. Può essere collegato a un'entità e il drone lo usa come apertura.

## Albero
@m: albero
Inserisce una pianta, un albero o un cespuglio; altezza e diametro si cambiano nelle proprietà. Con l'opzione dedicata può avere le luci di Natale.

## Arredi
@m: arredi
Contiene gli arredi divisi per stanza: Camera da letto, Soggiorno, Cucina, Bagno, Ufficio, Officina. Passando con il mouse si vede l'anteprima 3D. Per inserire un arredo scegli la voce e tocca la pianta; poi lo sposti e lo ruoti dopo averlo selezionato. Misure, colore e varianti (misura del letto, posti del divano, ante, cassetti) sono nelle proprietà. Piccoli dispositivi (sensori, lampade, display) possono appoggiarsi sopra.

## Auto
@m: auto
Inserisce un'auto (berlina o SUV, colore a scelta). Si può collegare la carica in %, «in carica» e «collegata»: contorno verde in carica, blu se collegata.

## Fotovoltaico
@m: fotovoltaico
Inserisce un campo di pannelli solari. Si collega la potenza prodotta (un'entità) e in Live i pannelli e il cavo si animano.

## Batteria
@m: batteria
Inserisce una batteria di accumulo; si collega la carica in % e la potenza per vedere in Live il livello e il flusso.

## Dispositivi domotici
@m: #dvh
@s: Luci, sensori, comandi, audio, display, computer.
Raggruppa tutti i dispositivi collegabili a Home Assistant: hub, luci, sensori e telecamere, comandi, audio, display, televisore e computer. Dopo averne inserito uno gli si collega l'entità nel pannello.

## Hub domotico
@m: hub domotico
Inserisce un hub che esegue uno script di Home Assistant: in Live un doppio tocco lancia lo script collegato. Il led diventa verde a script eseguito, rosso se non parte o non risponde entro 8 secondi; si può chiedere conferma prima di eseguire. Sotto lo script, «+ Dato» aggiunge righe con nome e valore (per esempio nome = Notte): lo script le riceve come variabili, come nei Pulsanti di comando script.

## Luci
@m: luci
Raggruppa i vari tipi di luce. Ogni luce si collega a un'entità luce di Home Assistant: in Live si accende e si spegne come quella reale, con il suo colore e la luminosità. Altezza e raggio della luce si impostano nelle proprietà.

## Applique esterno su/giù
@m: applique esterno su/giù
@s: Applique da muro che illumina in alto e in basso, con una sola entità.
@v: 1.1.964
L'applique da esterno che fa luce verso l'alto e verso il basso lungo il muro.

Come si inserisce: scegli «Applique esterno su/giù» e tocca la pianta vicino al muro. Si appoggia al muro più vicino, dal lato in cui l'hai messa.

Si collega a una sola entità luce di Home Assistant, che accende o spegne insieme la luce in su e quella in giù. In 3D, quando è accesa, sul muro la luce esce dalle due fessure e si apre a ventaglio verso l'alto e verso il basso (attorno al corpo non c'è alone), e la luce è proiettata davvero: un fascio verso il basso e uno verso l'alto illuminano il muro, il pavimento e il soffitto vicini. Con le ombre attive proietta ombra solo il fascio verso il basso. Altezza, raggio, intensità e colore si regolano nel pannello.

## Faretto esterno
@m: faretto esterno
@s: Proiettore da muro: illumina verso l'esterno, in avanti e in basso.
@v: 1.1.829
Il classico faretto (proiettore) da esterno, fissato a un muro a 250 cm di altezza.

Come si inserisce: scegli «Faretto esterno» e tocca la pianta vicino al muro. Si appoggia al muro più vicino e guarda verso il lato in cui l'hai messo: toccando fuori dalla casa illumina il giardino, non la stanza.

Come si regola, nel pannello del faretto:
- Altezza: dal suolo (predefinita 250 cm).
- Raggio luce: fin dove arriva il fascio (predefinito 12 m).
- Inclinazione verso il basso: 35° di partenza. Più è alta, più il fascio cade vicino al muro; più è bassa, più il fascio arriva lontano.
- Intensità e colore.
- Direzione: la maniglia (pallino che compare quando lo selezioni, in 2D e in 3D) gira il faretto. Con la direzione impostata il faretto sta sul lato del muro verso cui guarda: se lo vuoi sulla faccia esterna, gira la maniglia verso l'esterno e poi trascinalo vicino al muro, anche dal lato interno. Senza direzione guarda dal lato in cui l'hai messo, come prima.

Cosa vedi: in Edit 2D e 3D il simbolo e il modello del faretto. In Live, come tutte le luci, si accende e si spegne come l'entità di Home Assistant collegata: in 3D illumina il terreno con un fascio direzionale e un alone, in 2D disegna un settore di luce davanti al muro.

Si collega a un'entità luce di Home Assistant, come le altre luci.

## Sensori e telecamere
@m: sensori e telecamere
Raggruppa i sensori (movimento, presenza, temperatura, meteo, generico) e le telecamere. Ogni sensore si collega a un'entità di Home Assistant: in Live mostra lo stato (per movimento e presenza anche il cono di rilevamento, per la temperatura il valore). Con «Segui in 3D» la camera 3D vola sull'evento quando scatta.

## Telecamera
@m: telecamera
Inserisce una telecamera da collegare a un'entità camera. In Live 3D, quando rileva qualcosa, accanto alla telecamera compare un riquadro con l'immagine (doppio tocco per ingrandirlo). Il riquadro si sposta dove vuoi: trascinalo con il mouse o con il dito (se l'immagine è ingrandita, tieni premuto mezzo secondo finché il bordo si illumina, poi sposta). A dimensione massima (doppio tocco) il riquadro resta centrato e non si sposta; in basso a destra compaiono i pulsanti del faretto e della sirena (se la telecamera li ha: una sirena «non disponibile» in Home Assistant, cioè non a bordo, non compare; la sirena chiede conferma e, se supporta la durata come Reolink, suona 6 secondi e si ferma da sola) e la X di chiusura. In 3D Live resta sotto la barra in alto quando questa è visibile. Non resta memorizzato: alla riapertura torna alla posizione automatica. Direzione, campo e portata si impostano nelle proprietà.

## Comandi
@m: comandi
Raggruppa interruttore, telecomando a 4 tasti, presa, serratura smart e termostato, da collegare a un'entità di Home Assistant: in Live interruttore e presa si accendono e spengono con un doppio tocco; serratura smart e termostato mostrano e comandano il loro stato.

## Telecomando 4 tasti
@s: Telecomando a batteria (per esempio IKEA) da collegare alla sua entità.
@m: telecomando 4 tasti
Inserisce un telecomando a quattro tasti, a parete o su un mobile. È una variante dell'interruttore: non comanda niente da solo, serve a vedere dove sta e a collegarlo a Home Assistant.

Nelle proprietà, «Appoggia» sceglie come sta: «Appoggiato» lo posa coricato sul mobile che ha sotto (per esempio la scrivania) e lo ruoti con «Rotazione»; con «Quota libera», o se sotto non c'è un mobile, resta in piedi, per esempio attaccato a una parete o a una porta, all'altezza che imposti.

Come entità scegli una qualsiasi di quelle event del telecomando (per esempio quella del tasto sinistro): è il dispositivo intero a essere collegato alla rete Zigbee, e la batteria bassa si trova da sola. Non importa quale tasto scegli: l'anello della rete si illumina per la pressione di uno qualsiasi. Se il telecomando è in ZHA, compare anche nella rete Zigbee come nodo; con l'animazione live l'anello si illumina quando cambia l'entità collegata. Attenzione: i telecomandi a batteria dormono e parlano solo quando premi un tasto o ogni tanto per la batteria, quindi la linea di comunicazione si vede solo in quei momenti, e ZHA li segna spesso «non disponibili».

## Speaker
@m: speaker
Inserisce un altoparlante da collegare a un'entità media player. In Live un doppio tocco, oppure un tocco lungo, apre la finestra dei comandi (play, volume, brano) e il pulsante Radio, che compare solo se è installato StaRadio (sensore sensor.staradio_preferiti), mostra le radio preferite di StaRadio e ne avvia una sullo speaker. In 3D l'anello alla base si accende quando suona. Quando suona (non in pausa), sopra il simbolo, in 2D e in 3D, compaiono tre barrette verdi che salgono e scendono, come in StaRadio: con le barrette il puntino acceso/spento non compare; in 3D le barrette stanno sempre in piedi e rivolte alla camera, e se lo speaker è dietro un muro o un tetto si nascondono (dietro un muro trasparente sbiadiscono). In Edit, nel pannello «Icone dispositivi», puoi scegliere «Barrette verdi» (predefinita), «Onde blu» o «Nessuna animazione».

## Display
@m: display
Inserisce un display: di testo (mostra il valore di un'entità con prefisso e suffisso), di immagine, o antifurto. Il televisore è un display a parte.

## Display antifurto
@m: display antifurto
Inserisce un pannello dell'antifurto che mostra lo stato dell'impianto (stati e gabbia) collegato a un'entità.

## Computer
@m: computer
Raggruppa PC desktop e notebook: si collegano a un'entità per mostrarne lo stato; le impostazioni sono nelle proprietà.

## Copia
@m: copia
Copia gli elementi selezionati. Poi Incolla li inserisce dove tocchi. Scorciatoia: Ctrl+C.

## Struttura
@m: struttura
Raggruppa muri, porte, finestre, scale, tetti, lucernari, camini, tende, balconi e porticati.

## Esterno
@m: esterno
Raggruppa gli elementi del giardino: recinzione, cancello, portone garage, palo, albero e piscina.

## Energia
@m: energia
Raggruppa Auto, Fotovoltaico e Batteria.


## Apri tutto
@s: Apre tutti i gruppi del menu, anche quelli annidati.
@m: Apri tutto
Apre insieme tutti i gruppi e le voci con varianti, per vedere tutto il menu in una volta. Da lì ogni gruppo si apre e si chiude per conto suo.

## Chiudi tutto
@s: Chiude tutti i gruppi del menu.
@m: Chiudi tutto
Chiude tutti i gruppi. Dopo, il menu torna a funzionare «a fisarmonica»: aprendo un gruppo si chiude l'altro.

## Stazione meteo
@s: Due modelli Ecowitt: WS69 a coppe e WS90 a ultrasuoni.
@m: #nsMeteo|#nsMeteoL
Raccoglie le misure della stazione meteo (temperatura, umidità, pressione, vento, pioggia, luce) da entità di Home Assistant: ogni misura si collega a una sua entità nel pannello.

Scegli il modello che hai davvero: WS69 ha il pluviometro con il braccio, l'anemometro a coppe e la banderuola; WS90 è un unico corpo con l'anemometro a ultrasuoni. Cambia solo il disegno in pianta e in 3D.

## Mobile a cubi: fondo aperto
@s: Toglie il pannello posteriore: si vede dall'altra parte.
@m: Fondo aperto (si vede dall'altra parte)
Sul «Mobile a cubi» (Arredi → Soggiorno), spunta «Fondo aperto» per togliere il pannello posteriore: in 3D si vede attraverso le celle, come in uno scaffale a giorno. Di partenza il fondo c'è. Non cambia nulla in 2D.
