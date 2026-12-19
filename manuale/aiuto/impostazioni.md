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
Sì (di partenza): in Live i pulsanti dei piani, i pulsanti di Comando e il nome della pianta (se ce ne sono più di una) partono nascosti. Compaiono al tocco, al movimento del mouse o con un tasto, e dopo 10 secondi senza toccare si nascondono di nuovo (3 secondi se vola il drone). Restano visibili se hai aperto l'elenco delle piante o il pannello dei Comandi. Il tocco che li fa comparire non preme il pulsante che stava sotto il dito. Le Segnalazioni restano sempre visibili. In 3D si nasconde insieme anche la barra in alto (vedi «Barra automatica»). No: restano sempre visibili. Vale per questo dispositivo. In Edit non cambia nulla. Nell'indirizzo: `controlliauto=0` (sempre visibili) o `controlliauto=1`, e vince su questa impostazione.

## Telecamera su evento: chiudi dopo
@m: #cms | ~in live 3d: il riquadro
In Live 3D il riquadro della telecamera che compare durante un evento si chiude da solo dopo questi secondi senza che tu lo tocchi. Un doppio tocco lo ingrandisce al massimo, un altro lo riporta com'era. Se lo tocchi resta visibile per questi secondi anche a evento finito. 0 = sparisce quando finisce l'evento.

## Cielo: stelle di notte (3D)
@m: #stl | ~in 3d, con il pulsante
@v: 1.1.936
In 3D, con il pulsante «Cielo» acceso, di notte nel cielo compaiono circa 250 stelle principali, nella posizione vera per data, ora e luogo indicati nel Sito (con la «Barra del tempo» le vedi spostarsi). Hanno il colore proprio (Betelgeuse arancio, Rigel azzurra) e più sono luminose più sono grandi. Di giorno non si vedono, al crepuscolo compaiono prima le più luminose, e le nuvole del meteo le coprono. La camera 3D guarda dall'alto verso la casa: si vede soprattutto la fascia di cielo vicina all'orizzonte. Senza latitudine e longitudine nel Sito il cielo è fisso, di esempio. Sì (di partenza) o No; vale per questo dispositivo. Nell'indirizzo: `stelle=0` (spente) o `stelle=1`, e vince su questa impostazione.

## Live 2D: segui eventi tra i piani
@m: #sgp | ~in live 2d: se un sensore
In Live 2D, se un sensore o una porta con «Segui» scatta su un altro piano, la vista passa a quel piano. Non cambia finché non passano alcuni secondi dal tuo ultimo tocco: il tempo si imposta nel campo qui sotto. Sul pulsante del piano compare un puntino rosso finché l'evento è attivo.

## Cambio piano automatico: secondi
@m: #sgs | ~con «segui eventi
Con «segui eventi tra i piani» acceso: la vista cambia piano da sola solo se da questi secondi non tocchi, sposti o ingrandisci la pianta. Ogni tuo tocco fa ripartire l'attesa. 0 = cambia subito.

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
Crea pulsanti con testo, colore e script di Home Assistant. Compaiono in 2D e in 3D. In cima all'elenco si sceglie il modo (pannello a scomparsa o sempre visibili), la posizione e se il pannello si chiude dopo l'avvio. Opzioni per ogni pulsante: «Attivo» (se tolta non compare), «Doppio tocco» e «Chiedi conferma» per i comandi di cui vuoi essere sicuro. L'esito si vede sul tasto: pulsa mentre lo script gira, poi bordo verde con ✓; rosso con ✗ se c'è un errore.

## Istruzioni e aggiornamenti
@m: #hlb
La guida con gli indirizzi pronti, le novità, la ricerca di aggiornamenti e il campo «Le mie note», che si salva insieme alla pianta.

## Nome del file
@m: #fnm | #lfi
@s: Nome del file .json da salvare o aprire.
Nella finestra dei dati grezzi: il nome da dare al file quando lo salvi, e il selettore con cui scegli un file .json da aprire.

## Pulsanti di comando
@m: #scol
@s: Pulsanti che avviano script di Home Assistant.
Il pannello «Comandi» e i suoi pulsanti avviano gli script di Home Assistant che hai impostato. Con più pulsanti compare «Comandi (n)» che apre l'elenco; con uno solo compare direttamente quel pulsante. Modo, posizione, doppio tocco e conferma si cambiano in Impostazioni generali, Pulsanti di comando script. La posizione può essere automatica, a sinistra, a destra, sotto, sotto a destra o sotto a sinistra; nell'indirizzo si sceglie con posizionecomandi=auto, sinistra, destra, sotto, sottodestra o sottosinistra, e vince su quella salvata nella pianta. L'esito si vede sul tasto: bordo verde con ✓ se riuscito, rosso con ✗ se c'è un errore.
