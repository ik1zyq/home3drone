## Piante
@m: #plh
@s: Elenco delle piante: apri, rinomina, duplica, elimina.
Apre l'elenco delle piante. Tocca il nome per aprirne una (resti nella vista che avevi). Per ogni pianta puoi rinominarla, duplicarla ed eliminarla (la riga diventa rossa e chiede conferma; il file non si cancella, diventa CANC_pianta_NOME.json). La stella segna la pianta predefinita, quella che si apre quando non ne scegli una. Non si eliminano la pianta aperta e quella predefinita. In basso c'è «Nuova pianta».

## Dati grezzi della pianta
@m: #dt
@s: Copia, salva, apri e applica il contenuto della pianta.
Mostra il contenuto (JSON) della pianta aperta. Da qui puoi copiarlo, salvarlo su file, aprire un file e applicare un testo incollato. È il modo più semplice per fare una copia di sicurezza o spostare la pianta su un altro Home Assistant. Il testo ha sempre la forma {"ts": …, "s": {…}}, la stessa del file che Home3Drone salva in /config/home3drone: puoi quindi incollare qui anche il contenuto di quel file (per esempio un backup). Un testo senza questa forma non viene accettato.

## Copia (dati grezzi)
@m: #cp
Copia negli appunti tutto il testo della pianta.

## Salva su file
@m: #dl
Salva la pianta in un file .json sul tuo dispositivo. Serve per una copia di sicurezza.

## Apri file
@m: #lf
Legge un file .json di una pianta e ne mostra il contenuto nel campo, senza ancora applicarlo.

## Applica e salva
@m: #ld
Sostituisce la pianta aperta con il testo nel campo e la salva. Attenzione: prima salva una copia su file.

Per sicurezza ogni pianta che entra (importata, copiata o letta dal server) viene ripulita: un colore che non è un vero colore viene tolto e torna quello automatico, e nei nomi i simboli < > e le virgolette doppie diventano ‹ › ”. Così una pianta ricevuta da altri non può contenere comandi nascosti. Importa comunque solo piante di cui ti fidi.

## Svuota tutto
@m: #cl
Cancella tutta la pianta aperta, lasciandola vuota (restano le impostazioni del sito). Attenzione: prima salva una copia su file. Si può annullare con Annulla.

## Chiudi (dati grezzi)
@m: #cx
Chiude la finestra dei dati grezzi.

## Sito e bussola
@m: #stb
@s: Posizione della casa, nord e orientamento: servono a sole e meteo in 3D.
Contiene le coordinate della casa e la direzione del nord. Servono al sole e al meteo in 3D, per far arrivare la luce dalla parte giusta.

## Sottofondo
@m: #bgb
@s: Immagine della pianta da ricalcare.
Permette di usare come sottofondo un'immagine (per esempio la planimetria dell'architetto) da ricalcare. «Sfoglia» sceglie il file dal tuo dispositivo e lo carica da solo nella cartella delle immagini.

## Passo griglia
@m: #sn
@s: Distanza degli agganci della griglia: 5, 10, 25 o 50 cm.
Imposta la griglia di aggancio mentre disegni: 5, 10, 25 o 50 centimetri. Con Alt premuto l'aggancio si spegne e il punto va dove lo porti.

## Colori default
@m: #cdb
Imposta i colori usati dagli elementi con colore «Auto» (porte, portoncino, finestre…). Gli elementi con un colore proprio non cambiano. Ogni colore ha il pulsante «Predefinito» per tornare a quello di partenza.

## Icone dispositivi
@m: #icb
Apre le impostazioni delle icone dei dispositivi in 2D: la dimensione (in %, vuoto = 100), la soglia di batteria bassa (icona ambra sotto la soglia, rossa sotto la metà; vuoto = 20) e come si vedono in Live 2D le icone di sicurezza (movimento, porte e finestre, telecamere, serrature).

## Mostra elementi nascosti in Live 2D
@m: #dcs | ~sì: in live 2d si vedono
Sì: in Live 2D si vedono anche gli elementi con la casella «Nascondi in Live 2D». No: restano nascosti.

## Live: pulsanti che compaiono al tocco
@s: In Live piani, Comandi e nome pianta compaiono al tocco.
@m: #cax | ~sì: in live i pulsanti
Sì (di partenza): in Live i pulsanti dei piani, i pulsanti di Comando e il nome della pianta (se ce ne sono più di una) partono nascosti. Compaiono al tocco, al movimento del mouse o con un tasto, e dopo 10 secondi senza toccare si nascondono di nuovo (3 secondi se vola il drone). Restano visibili se hai aperto l'elenco delle piante o il pannello dei Comandi. Il tocco che li fa comparire non preme il pulsante che stava sotto il dito. Le Segnalazioni restano sempre visibili. In 3D si nasconde insieme anche la barra in alto (vedi «Barra automatica»). No: restano sempre visibili. Vale per questo dispositivo. In Edit non cambia nulla. Nell'indirizzo: `autocontrols=0` (sempre visibili) o `autocontrols=1`, e vince su questa impostazione.

## Telecamera su evento: chiudi dopo
@m: #cms | ~in live 3d: il riquadro
In Live 3D il riquadro della telecamera che compare durante un evento si chiude da solo dopo questi secondi senza che tu lo tocchi. Un doppio tocco lo ingrandisce al massimo, un altro lo riporta com'era. Se lo tocchi resta visibile per questi secondi anche a evento finito. 0 = sparisce quando finisce l'evento.

## Cielo: stelle di notte (3D)
@m: #stl | ~in 3d, con il pulsante
@v: 1.1.936
In 3D, con il pulsante «Cielo» acceso, di notte nel cielo compaiono circa 250 stelle principali, nella posizione vera per data, ora e luogo indicati nel Sito (con la «Barra del tempo» le vedi spostarsi). Hanno il colore proprio (Betelgeuse arancio, Rigel azzurra) e più sono luminose più sono grandi. Di giorno non si vedono, al crepuscolo compaiono prima le più luminose, e le nuvole del meteo le coprono. La camera 3D guarda dall'alto verso la casa: si vede soprattutto la fascia di cielo vicina all'orizzonte. Senza latitudine e longitudine nel Sito il cielo è fisso, di esempio. Sì (di partenza) o No; vale per questo dispositivo. Nell'indirizzo: `stars=0` (spente) o `stars=1`, e vince su questa impostazione.

## Live 2D: segui eventi tra i piani
@m: #sgp | ~in live 2d: se un sensore
In Live 2D, se un sensore o una porta con «Segui» scatta su un altro piano, la vista passa a quel piano. Non cambia finché non passano i secondi del «Freeze in 2D» (sezione «Freeze (Live)», più sotto) dal tuo ultimo tocco: ogni tuo tocco, spostamento o zoom fa ripartire l'attesa. Con il Freeze spento la vista cambia subito. Sul pulsante del piano compare un puntino rosso finché l'evento è attivo.

## Freeze dopo il tocco (Live 2D e 3D)
@m: #fzs | ~in live, 2d e 3d, l'app
@v: 1.2.0
In Live l'app può muoversi da sola: il volo «Segui» in 3D, il cambio piano automatico in 2D, i riquadri delle telecamere che si aprono per un movimento o per il campanello. Se in quel momento stai usando lo schermo, per esempio per aprire il cancello, la vista ti scappa via.

Con il Freeze acceso, per alcuni secondi dopo ogni tuo tocco tutto questo resta fermo. Contano come tocco: un tocco, un trascinamento, un giro di rotella e la pressione di un tasto. Finché il Freeze è attivo, in basso a destra compare, piccolo e tenue, il conto alla rovescia in secondi, per esempio «5 s»; passandoci sopra con il mouse, o tenendo il dito fermo, compare «Freeze». Se i Comandi occupano quell'angolo, sale sopra di loro.

Un evento che arriva durante il Freeze non va perso: compare un avviso breve (4 secondi) con scritto cosa è successo e «in attesa». Quando il Freeze finisce, se quell'evento è ancora attivo (persona ancora rilevata, porta ancora aperta) parte il volo «Segui», si apre il riquadro telecamera o cambia il piano in 2D. Se nel frattempo è finito, non succede niente. Regole: parte un solo evento, il più recente (non si accodano); si riprende solo se è nato da meno di 60 secondi; non si riprendono gli eventi causati da un tuo comando (per esempio il sensore del cancello che hai appena aperto dall'app, entro 20 secondi). Se continui a toccare lo schermo il Freeze si rinnova e l'evento aspetta. Un riquadro telecamera già aperto resta com'è. In Edit il Freeze non c'è.

Sì (di partenza) o No; vale per questo dispositivo. Nell'indirizzo: `freeze=0` (spento) o `freeze=1`, e vince su questa impostazione.

## Scritta «5 s» del Freeze (in basso a destra)
@m: #fzp | ~freeze: l'app resta ferma
@s: Secondi che mancano alla fine del Freeze.
@v: 1.3.0
È il conto alla rovescia del Freeze: indica per quanti secondi l'app resta ferma, a partire dal tuo ultimo tocco. Compare solo in Live, mentre il Freeze è attivo, e sparisce da sola. Se i Comandi occupano quell'angolo, sale sopra di loro. I secondi si cambiano in Impostazioni generali, sezione «Freeze (Live)».

## Freeze in 3D: secondi dopo l'ultimo tocco
@m: #fzn3 | ~freeze in 3d: quanti
@v: 1.2.0
Quanti secondi dopo l'ultimo tocco l'app resta ferma quando sei in vista 3D. Di partenza 5. Ogni nuovo tocco, trascinamento o giro di rotella fa ripartire il conto da capo. Da 1 a 60.

## Freeze in 2D: secondi dopo l'ultimo tocco
@m: #fzn2 | ~freeze in 2d: quanti
@v: 1.2.0
Quanti secondi dopo l'ultimo tocco l'app resta ferma quando sei in vista 2D. Di partenza 5. Ogni nuovo tocco, trascinamento o giro di rotella fa ripartire il conto da capo. Da 1 a 60.

Vale anche per il cambio piano automatico di «Live 2D: segui eventi tra i piani»: se un sensore scatta su un altro piano, la vista cambia piano solo quando sono passati questi secondi dall'ultimo tocco. Il tempo delle icone nascoste è un'altra cosa: al tocco restano visibili 10 secondi fissi, indipendenti dal Freeze.

## Collegamento a Home Assistant
@m: #hab
@s: Indirizzo e token per usare la pagina fuori da Home Assistant.
Serve solo se apri la pagina fuori da Home Assistant (per esempio su un tablet a muro): inserisci l'indirizzo e il token di accesso a lungo termine. Dentro Home Assistant non serve. Con il token, in Edit la pianta si salva sul server come dentro Home Assistant; in Live viene solo letta.

## Indirizzo (Home Assistant)
@m: #hau
L'indirizzo con cui apri Home Assistant, per esempio https://tuo-dominio.it, senza percorso e senza barre in fondo. Se sbagli, Home3Drone lo corregge da solo e ti avvisa.

## Token (Home Assistant)
@m: #hat
Token di accesso a lungo termine: si crea nel tuo profilo utente di Home Assistant, sezione Sicurezza, in fondo. Serve per gli stati dal vivo e per i comandi; la pianta da fuori si legge ma non si salva.

## Collega
@m: #hac
Prova il collegamento: verde = collegato e pianta letta dal server; giallo = collegato ma la pianta non arriva dal server (con il motivo); rosso = non collegato (indirizzo o token).

## Scollega
@m: #had
Toglie il collegamento a Home Assistant da questo dispositivo.

## Chiudi (collegamento)
@m: #hax
Chiude la finestra del collegamento.

## Pulsanti di comando script
@m: #pcb
@s: Pulsanti che avviano script di Home Assistant.
Crea pulsanti con testo, colore e script di Home Assistant. Compaiono in 2D e in 3D. In cima all'elenco si sceglie il modo (pannello a scomparsa o sempre visibili), la posizione e se il pannello si chiude dopo l'avvio. Opzioni per ogni pulsante: «Attivo» (se tolta non compare), «Doppio tocco» e «Chiedi conferma» per i comandi di cui vuoi essere sicuro. Dati per lo script (facoltativi): sotto lo script, «+ Dato» aggiunge una riga con nome e valore, per esempio nome = Notte e azione = avvia. Lo script li riceve come variabili (in Home Assistant sono i «campi» dello script e nei modelli si leggono come {{ nome }}). I numeri e true/false sono riconosciuti; per tenere come testo un valore che sembra un numero scrivilo tra virgolette ("007"). Il nome può avere solo lettere, numeri e _ e non può iniziare con un numero: se è scritto male si colora di rosso e quel dato non viene inviato. Sotto le righe c'è l'anteprima dei dati che partono. L'esito si vede sul tasto: pulsa mentre lo script gira, poi bordo verde con ✓; rosso con ✗ se c'è un errore.

## Istruzioni e aggiornamenti
@m: #hlb
La guida con gli indirizzi pronti, le novità, la ricerca di aggiornamenti e il campo «Le mie note», che si salva insieme alla pianta.

## Genera indirizzo
@s: Costruisce l'indirizzo della pagina: modo di apertura, pianta e vista.
@m: #ugm
@v: 1.1.1042
Sta nel menu Impostazioni generali, sotto «Istruzioni e aggiornamenti», e c'è in 2D e in 3D, in Edit e in Live. Apre una finestra con l'indirizzo già pronto e il pulsante Copia. In alto scrivi l'indirizzo di base (di solito quello che stai usando; cambialo se lo userai da fuori casa). Poi scegli come si apre: «Tablet a muro» (Live a schermo intero, apre subito il 3D), «Live normale» oppure «Edit». Sotto ci sono la pianta e le voci della vista 3D (con gli stessi nomi del menu: Modalità notte, Cielo, Pavimenti, Muri trasparenti, Contorni, Terreno trasparente, Blocco di terra, Barra del tempo, Luce reale, Barra automatica, Nomi stanze, Arredi, Ombre arredi, Meteo, Orologio, Stile orologio, Temperatura, Tetto, Segui eventi; per gli interruttori dice «sì» o «no»): le voci spuntate vengono scritte nell'indirizzo, le altre restano come sono impostate sul dispositivo o nella pianta. All'inizio sono già spuntate quelle diverse dal predefinito della pianta. L'indirizzo si aggiorna a ogni scelta. Il token di Home Assistant non viene scritto: se serve, aggiungilo tu a mano dopo il #, e ricorda che è una password. Se non hai ancora aperto il 3D, nella finestra compaiono solo le scelte già salvate sulla pianta o su questo dispositivo: apri il 3D per vedere tutte le voci.

Se un indirizzo contiene anche il token, la prima volta su un dispositivo (o con un indirizzo di Home Assistant diverso da quello già salvato) compare una finestra con l'indirizzo scritto grande e i pulsanti «Collega» e «Annulla»: finché non premi «Collega» non viene salvato nulla. Se l'indirizzo è lo stesso già salvato, o lo stesso della pagina, non chiede niente. Se non hai aperto tu quel link, premi «Annulla».

Chi può salvare le piante sul server: solo gli utenti amministratori di Home Assistant. Gli altri utenti possono aprire e guardare la pianta (anche in Live), ma non salvarla, cancellarla, rinominarla né caricare immagini. Se un salvataggio viene rifiutato, il messaggio dice il motivo (per esempio «solo gli amministratori di Home Assistant possono modificare le piante»). Il server rifiuta anche contenuti che non sono una pianta o che superano i 5 MB.

## Nome del file
@m: #fnm | #lfi
@s: Nome del file .json da salvare o aprire.
Nella finestra dei dati grezzi: il nome da dare al file quando lo salvi, e il selettore con cui scegli un file .json da aprire.

## Pulsanti di comando
@m: #scol
@s: Pulsanti che avviano script di Home Assistant.
Il pannello «Comandi» e i suoi pulsanti avviano gli script di Home Assistant che hai impostato. Con più pulsanti compare «Comandi (n)» che apre l'elenco; con uno solo compare direttamente quel pulsante. Modo, posizione, doppio tocco e conferma si cambiano in Impostazioni generali, Pulsanti di comando script. La posizione può essere automatica, a sinistra, a destra, sotto, sotto a destra o sotto a sinistra; nell'indirizzo si sceglie con controlspos=auto, sinistra, destra, sotto, sottodestra o sottosinistra, e vince su quella salvata nella pianta. L'esito si vede sul tasto: bordo verde con ✓ se riuscito, rosso con ✗ se c'è un errore.
