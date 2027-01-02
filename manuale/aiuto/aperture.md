## Tipo porta
@s: Interna, portoncino d'ingresso o passaggio senza anta.
@m: Tipo porta
@p: porta|passaggio
- Interna: porta tra le stanze.
- Portoncino: porta d'ingresso verso l'esterno; ha colore predefinito proprio («Colori default») e le caselle per i tour demo.
- Passaggio (senza anta): apertura libera, senza anta né maniglia; il pavimento delle due stanze è unito. Di un passaggio si regolano solo larghezza e altezza (niente ante, colore, entità o serratura).

## Pannello (porta)
@s: Porta piena o a vetri.
@m: Pannello
@p: porta
@v: 1.1.910
«Pieno» è un'anta chiusa; «A vetri» ha il vetro e lascia passare la luce proiettata in pianta. Non c'è nel passaggio.

## Impugnatura
@s: Maniglia oppure solo un pomello tondo.
@m: Impugnatura
@p: porta
@v: 1.1.910
«Maniglia» è la leva normale; «Solo pomello» mette un pomello tondo su entrambi i lati, senza leva né placca lunga (per esempio un'anta a scatto di un armadio a muro).

## Cerniera
@s: Da che lato sono le cerniere dell'anta (Sx o Dx).
@m: Cerniera
@p: porta|passaggio|finestra
@v: 1.1.910
Compare con una sola anta a battente: sceglie il lato della cerniera, cioè da che parte ruota l'anta. Con due ante o con l'anta scorrevole non serve.

## Lato maniglie
@s: Maniglia su entrambi i lati, solo interna o nessuna.
@m: Lato maniglie
@p: porta|passaggio
Sceglie su quali facce della porta mettere la maniglia. «Solo interna» è tipica di un portoncino con serratura smart; «Nessuna» toglie la maniglia.

## Maniglia a 2 ante
@s: Con due ante: maniglia solo sull'anta destra o su entrambe.
@m: Maniglia a 2 ante
@p: porta|passaggio
Compare solo con due ante. Di solito una porta a due ante ha la maniglia su una sola (quella destra); qui puoi metterla su entrambe.

## Ante
@s: Quante ante ha: 1, 2 (le finestre anche «Fissa»).
@m: Ante
@p: porta|passaggio|finestra
Numero di ante. Con 1 o 2 ante puoi scegliere battente o scorrevole. Per le finestre «Fissa» significa vetro che non si apre (nessuna cerniera). Il portone garage ha le sue regole (vedi il suo pannello).

## Tipo (battente o scorrevole)
@s: Anta a battente o scorrevole.
@m: Tipo
@p: porta|passaggio|finestra|cancello
Battente: l'anta ruota sulla cerniera. Scorrevole: l'anta scivola di lato. Con scorrevole non servono cerniera e verso di apertura.

## Apre verso
@s: Verso quale lato del muro si apre l'anta.
@m: Apre verso
@p: porta|passaggio|finestra|cancello|portone
«Lato A» o «Lato B» sono le due facce del muro. Cambia verso quale stanza (o verso l'esterno) l'anta ruota quando si apre.

## Larghezza
@s: Larghezza dell'apertura, in cm.
@m: Larghezza
@p: porta|passaggio|finestra|cancello|portone
Larghezza in cm. Porta e finestra da 40 a 400; cancello fino a 800; portone garage fino a 600. L'apertura è centrata nel punto in cui l'hai messa.

## Altezza (apertura)
@s: Altezza dell'apertura, in cm.
@m: Altezza
@p: porta|passaggio|finestra|cancello|portone
Altezza in cm. Di partenza: porta 210 (portoncino 220), finestra 120, cancello 160, portone garage 220. Porte da 150 a 300, finestre da 20 a 300, cancelli e portoni da 60 a 400.

## Davanzale
@s: Altezza del davanzale da terra, in cm (finestre).
@m: Davanzale
@p: finestra
Distanza in cm tra il pavimento e il bordo basso della finestra (da 0 a 250, di partenza 90). Sotto il davanzale il muro resta pieno.

## Colore (apertura)
@s: Colore dell'infisso, della porta o del cancello.
@m: Colore
@p: porta|passaggio|finestra|cancello|portone
«Auto» usa il colore predefinito per il tipo (porta interna, portoncino, finestre…), che cambi per tutti in «Colori default»; un colore tuo vale solo per questo elemento.

## ID/entità (apertura)
@s: Entità di Home Assistant che dice se è aperta o chiusa.
@m: ID/entità
@p: porta|passaggio|finestra|cancello|portone
Collega l'apertura a un sensore di Home Assistant (binary_sensor di porta/finestra, o cover). In Live l'apertura si apre e si chiude secondo lo stato. Dopo il collegamento compare lo stato letto («aperta», «chiusa», oppure «non trovata o non disponibile»).

Se l'entità non è disponibile (per esempio un contatto Zigbee senza batteria) l'apertura compare tra le Segnalazioni con un «!».

## Colore da aperta
@s: Colore di questa apertura quando risulta aperta in Live.
@m: Colore da aperta
@p: porta|passaggio|finestra|cancello|portone
Compare solo se l'apertura è collegata a un'entità. È il colore con cui l'apertura si accende quando è aperta (in 2D alone e pallino, in 3D neon, anche per le finestre). «Auto» usa il colore della categoria scelto nei colori default (Impostazioni, Colori) e, se non c'è, il rosso. Con un colore scelto qui, questa apertura ignora quello della categoria.

## Stato invertito
@s: Scambia aperto e chiuso se il sensore lavora al contrario.
@m: Stato invertito
@p: porta|passaggio|finestra|cancello|portone
Con «Sì» aperto e chiuso si scambiano: serve per i sensori che segnalano «acceso» quando la porta è chiusa. Senza entità collegata scambia solo il disegno (anteprima).

## Segui in 3D
@s: In Live 3D la camera va a vedere quando questa apertura cambia.
@m: Segui in 3D
@p: porta|passaggio|finestra|cancello|portone
Con la casella accesa, in Live 3D quando lo stato dell'apertura cambia la camera si sposta a guardarla (volo del drone), se «Segui eventi» del menu 3D è acceso.

## Distanza volo
@s: A che distanza la camera guarda l'apertura (cm, vuoto = automatica).
@m: Distanza volo
@p: porta|passaggio|finestra|cancello|portone
Distanza in cm a cui la camera si ferma quando segue l'apertura. Vuoto = automatica.

## Prova volo
@s: Prova il volo della camera verso questa apertura (in 3D).
@m: Prova volo
@p: porta|passaggio|finestra|cancello|portone
Fa partire subito il volo della camera verso l'apertura, come se fosse scattato un evento, per controllare la distanza. Funziona solo in vista 3D.

## Prova apertura
@s: Anima l'apertura per vedere come si apre.
@m: Prova apertura
@p: porta|passaggio|finestra|cancello|portone
Apre e chiude l'apertura per vedere cerniera, verso e movimento. Solo in Edit; un tocco la ferma.

