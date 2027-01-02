# -*- coding: utf-8 -*-
"""Genera il PDF «Home3Drone - Manuale d'uso».
Uso:  python3 genera_manuale.py [percorso_uscita.pdf]
Per aggiornare il manuale: modifica i capitoli qui sotto (sezione CAPITOLI), aumenta MAN_VER
e aggiungi una riga in CRONOLOGIA, poi rilancia lo script. L'indice, i segnalibri e i
collegamenti si rifanno da soli."""
import sys, os, datetime, re
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, Table, TableStyle, Preformatted,
                                KeepTogether, PageBreak, Image, Flowable, NextPageTemplate, CondPageBreak)
from reportlab.platypus.tableofcontents import TableOfContents
from reportlab.graphics.shapes import Drawing, Rect, String, Line, Polygon

# ---------- versione ----------
APP_VER = '1.6.0'          # versione di Home3Drone a cui si riferisce il manuale
MAN_VER = '1.418'              # versione del manuale
DATA = '30 dicembre 2026'
OUT = sys.argv[1] if len(sys.argv) > 1 else 'Home3Drone_Manuale_d_uso.pdf'
LOGO = next((p for p in ['/mnt/user-data/outputs/home3drone-repo/assets/logo.png', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'logo.png')] if os.path.exists(p)), None)

CRONOLOGIA = [
    ('1.418', '30 dicembre 2026', '1.6.0', "Home3Drone in italiano e inglese: scelta «Lingua / Language» nelle Impostazioni generali (interfaccia, suggerimenti, guida e manuale PDF in inglese). Parametri dell'indirizzo con nomi inglesi (floor, view, roof…) e legenda nel generatore di indirizzi; i vecchi nomi italiani non funzionano più. Tour a piedi: il percorso aggira auto, batteria, alberi, cespugli e pali all'esterno; nel tour reale un cancello chiuso conta come un muro e, se non c'è altra strada, il tour sale sopra l'ostacolo o il cancello e ridiscende dall'altra parte. Auto: percentuale di carica colorata secondo il livello e sempre rivolta verso chi guarda (2D e 3D) Nuova sezione «Preparare la pianta per il tour» nella guida e nel manuale. Pioggia, neve e grandine cadono in una scatola sopra la casa (ingombro dei muri + 40% di margine, dal suolo a 40 m) e non seguono più la camera."),
    ('1.417', '30 dicembre 2026', '1.5.5', "Manuale più snello: lo storico completo delle modifiche passa in un documento a parte (Home3Drone_Storico_modifiche.pdf); qui restano solo istruzioni, consigli e le ultime novità"),
    ('1.416', '30 dicembre 2026', '1.5.5', "Sicurezza: secondo giro di controlli sui testi che arrivano da Home Assistant (nomi, immagini, Zigbee); corretto l'indirizzo dell'immagine di un dispositivo-immagine e protette le virgolette in tutti i riquadri"),
    ('1.415', '29 dicembre 2026', '1.5.4', "Sicurezza: sul server solo gli amministratori di Home Assistant salvano, cancellano e rinominano le piante e caricano immagini; contenuto controllato (forma e dimensione); i messaggi di salvataggio non riuscito dicono il motivo. Dopo l'aggiornamento riavviare Home Assistant"),
    ('1.414', '29 dicembre 2026', '1.5.3', "Sicurezza: un indirizzo con #ha=…&amp;token=… chiede conferma (finestra «Collega» / «Annulla») se il server è nuovo; invariato se è lo stesso già salvato o della pagina"),
    ('1.413', '29 dicembre 2026', '1.5.2', "Sicurezza: ogni pianta che entra (importata, copiata, dal server) viene ripulita; colori non validi tolti, simboli pericolosi nei nomi resi innocui"),
    ('1.412', '29 dicembre 2026', '1.5.1', "Menu Zigbee: «Animazione live» e «Zigbee2MQTT» ora portano la dicitura «sperimentale» (il percorso mostrato \u00e8 probabile, Zigbee2MQTT provato solo su un impianto di prova)"),
    ('1.411', '28 dicembre 2026', '1.5.0', "Freeze: l'evento arrivato durante il Freeze non va perso, a fine Freeze parte se ancora attivo (uno solo, il pi\u00f9 recente, entro 60 secondi, escluso se causato da un tuo comando)"),
    ('1.410', '28 dicembre 2026', '1.4.1', "Privacy: la libreria 3D si carica dalla copia locale; in uso normale nessuna richiesta a siti esterni"),
    ('1.409', '28 dicembre 2026', '1.4.0', "Campanello: scritta rossa lampeggiante «VISITATORE» quando suona (2D e 3D); il rilevamento «Suonato» si chiama «Visitatore» e sta prima di «Movimento»"),
    ('1.408', '28 dicembre 2026', '1.3.1', "Finestrella della luce: tolta la scritta «Intensità spenta» (da spenta resta «Intensità»)"),
    ('1.407', '28 dicembre 2026', '1.3.0', "Tolti «Trasforma in Area» e «Torna stanza»: stanze e aree restano distinte; aiuto per la scritta del Freeze"),
    ('1.406', '28 dicembre 2026', '1.2.3', "Striscia LED in 2D: in Live senza cerchio né pallino (alone lungo la linea se accesa), tocco su tutta la lunghezza; aiuto del Freeze completo"),
    ('1.405', '28 dicembre 2026', '1.2.2', "Scritta del Freeze più discreta: solo i secondi, piccola e tenue, in basso a destra (sopra i Comandi se serve)"),
    ('1.404', '28 dicembre 2026', '1.2.1', "Il cambio piano automatico in 2D segue il «Freeze in 2D»: tolto il campo «Cambio piano automatico»"),
    ('1.403', '28 dicembre 2026', '1.2.0', "Nuova numerazione (le funzioni nuove fanno salire il secondo numero). Freeze in Live con tempi separati per 2D e 3D, scritta vicino alla versione; menu delle impostazioni leggibile sul telefono in verticale"),
    ('1.402', '28 dicembre 2026', '1.1.1072', "Displayino 3D del termostato (temperatura misurata e impostata) e del termometro, ora anche in Edit; visibili solo con la camera vicina"),
    ('1.401', '28 dicembre 2026', '1.1.1071', "Freeze in Live: per 5 secondi dopo ogni tocco niente volo «Segui», cambio piano automatico o riquadri telecamera che si aprono; scritta «Freeze» in alto e avviso breve per l'evento ignorato"),
    ('1.400', '28 dicembre 2026', '1.1.1070', "Il brano in riproduzione sotto il nome della stanza si vede anche in Edit, in 2D e in 3D, come la temperatura"),
    ('1.399', '28 dicembre 2026', '1.1.1069', "Menu 3D: interruttori «Temperature» e «Brano in riproduzione» sotto il nome delle stanze, come in 2D"),
    ('1.398', '28 dicembre 2026', '1.1.1068', "Icone dispositivi: la voce «Luci e prese» diventa «Luci, prese e interruttori» (testo corretto)"),
    ('1.397', '28 dicembre 2026', '1.1.1067', "«Nascondi in Live 2D» su tutti i dispositivi, anche prese, interruttori, luci, termostato, serratura, speaker, telecamere e hub"),
    ('1.396', '28 dicembre 2026', '1.1.1066', "Miniatura dell'immagine dei display in 2D: casella «Ruota come il display» (spenta di partenza)"),
    ('1.395', '28 dicembre 2026', '1.1.1065', "Display in 2D: il testo lungo resta nella larghezza del display (scorre in Live, si rimpicciolisce o termina con «…»); per i display con immagine, casella «Mostra l'immagine in 2D» con miniatura larga quanto il display"),
    ('1.394', '28 dicembre 2026', '1.1.1064', "Menu Vista 2D: nuovi interruttori «Temperature» e «Brano in riproduzione» sotto il nome delle stanze"),
    ('1.393', '28 dicembre 2026', '1.1.1063', "«Nascondi in Live 2D» anche su sensori, ripetitori e coordinatore Zigbee, televisore, telecomando, auto, batteria, tenda da sole e fotovoltaico (opzione)"),
    ('1.392', '28 dicembre 2026', '1.1.1062', "Suggerimento di Edit 2D in elenco leggibile (selezionare, sovrapposti, spostare la vista con dito e mouse, zoom)"),
    ('1.391', '28 dicembre 2026', '1.1.1061', "Elementi sovrapposti in Edit 2D: i tocchi ripetuti nello stesso punto passano da tutti gli elementi (porta o finestra, muro, stanza) e poi ricominciano"),
    ('1.390', '28 dicembre 2026', '1.1.1060', "Testo di aiuto in Edit 2D corretto: come spostare la vista con il dito e con il mouse (tasto destro, centrale, barra spaziatrice)"),
    ('1.389', '28 dicembre 2026', '1.1.1059', "Menu «⋯» (Copia, Incolla, Predefinito) su tutte le righe colore di Colori default e su ogni campo colore delle proprietà degli elementi: una riga sola al posto di due"),
    ('1.388', '28 dicembre 2026', '1.1.1058', "Colori default: «Porte e finestre» a griglia Chiusa/Aperta con codice colore e menu «⋯» (Copia, Incolla, Predefinito); il pannello non si divide più in sezioni colorate automatiche"),
    ('1.387', '28 dicembre 2026', '1.1.1057', "Pannello proprietà allargato: si allargano anche i campi di testo lunghi (Nome, testo fisso, immagine, file del sottofondo)"),
    ('1.386', '28 dicembre 2026', '1.1.1056', "Colori default in sezioni separate; in 3D anche le finestre collegate si colorano quando sono aperte"),
    ('1.385', '28 dicembre 2026', '1.1.1055', "Colore «da aperta» di porte, finestre e cancelli collegati: per categoria nei colori default e per singola apertura (prima sempre rosso)"),
    ('1.384', '28 dicembre 2026', '1.1.1054', "Live 3D: striscia LED sensibile al tocco per tutta la lunghezza; vibrazione sul doppio tocco; tolto il suggerimento al primo tocco"),
    ('1.383', '28 dicembre 2026', '1.1.1053', "Live: tocco lungo anche sullo speaker; in 3D il doppio tocco vale su tutto il corpo del dispositivo, non solo sul punto al centro"),
    ('1.382', '28 dicembre 2026', '1.1.1052', "Live 3D: il tocco lungo su termostati, termosifoni, luci e telecamere vale su tutto il corpo del dispositivo, non solo sul punto al centro"),
    ('1.381', '28 dicembre 2026', '1.1.1051', "Tocco lungo col dito su termostato, luce o storico: il clic al rilascio non preme più − / + / ✕ del pannello appena aperto (poteva cambiare la temperatura impostata)"),
    ('1.380', '28 dicembre 2026', '1.1.1050', "Doppio tocco col dito su una presa e simili: la finestra di comando non sparisce più (il clic che seguiva il secondo tocco la colpiva)"),
    ('1.379', '28 dicembre 2026', '1.1.1049', "Live 3D da telefono: il tocco lungo partiva a intermittenza (il menu di sistema azzerava il tocco); ora parte sempre"),
    ('1.378', '28 dicembre 2026', '1.1.1048', "Live 3D: il tocco lungo «Ultime 24 ore» vale su tutto il corpo del sensore, non solo sul punto al centro"),
    ('1.377', '28 dicembre 2026', '1.1.1047', "Live: tocco lungo su un sensore, porta o presa = «Ultime 24 ore» (grafico dello storico di Home Assistant)"),
    ('1.376', '27 dicembre 2026', '1.1.1046', "3D: guardando un piano sotto il suolo il terreno diventa trasparente comunque, anche in Live"),
    ('1.375', '27 dicembre 2026', '1.1.1045', "Aiuto: Terreno trasparente e Blocco di terra spiegano quando si vedono (piano interrato, Cielo acceso, Live)"),
    ('1.374', '27 dicembre 2026', '1.1.1044', "Scala: maniglia tonda di rotazione in pianta; incluso il riquadro telecamera che restava nero fuori da Home Assistant (1.1.1043)"),
    ('1.373', '25 dicembre 2026', '1.1.1042', "Genera indirizzo spostato nel menu Impostazioni, sotto Istruzioni e aggiornamenti"),
    ('1.372', '24 dicembre 2026', '1.1.1041', "Genera indirizzo: voci con i nomi del menu 3D e sì/no; corretto l'elenco degli arredi"),
    ('1.371', '24 dicembre 2026', '1.1.1040', "Genera indirizzo: su telefono la finestra scorre e i pulsanti restano visibili"),
    ('1.370', '24 dicembre 2026', '1.1.1039', "Vista 3D: voce Genera indirizzo… in fondo al menu, costruisce l'indirizzo dalla vista di adesso"),
    ('1.369', '24 dicembre 2026', '1.1.1038', "Vista 3D: con la temperatura accesa, la data resta centrata sotto l'ora"),
    ('1.368', '24 dicembre 2026', '1.1.1037', "Vista 3D: pulsante Temperatura (stazione meteo o entità weather) accanto all'ora o da sola; parametro temperature=1"),
    ('1.367', '24 dicembre 2026', '1.1.1036', "Muri, recinzioni, ringhiere e siepi: altezza minima da 50 a 5 cm"),
    ('1.366', '24 dicembre 2026', '1.1.1035', "Hub: dati (nome e valore) per lo script del doppio clic, come nei Pulsanti di comando"),
    ('1.365', '24 dicembre 2026', '1.1.1034', "Pulsanti di comando script: dati (nome e valore) inviati allo script come variabili"),
    ('1.364', '24 dicembre 2026', '1.1.1033', "Indirizzo: tolti i parametri icone= e luce= (restano le impostazioni della pianta)"),
    ('1.363', '24 dicembre 2026', '1.1.1032', "Rete Zigbee 2D: il tocco funziona su tutte le linee quando più dispositivi in pianta sono lo stesso nodo"),
    ('1.362', '24 dicembre 2026', '1.1.1031', "Zigbee2MQTT: nella scheda del dispositivo «Segnale: LQI n» in tempo reale dall'ultimo messaggio, con l'ora; nota nel manuale (niente RSSI con Z2M)"),
    ('1.361', '23 dicembre 2026', '1.1.1030', "Zigbee: spiegato nel manuale come ottenere LQI e RSSI veri (abilitare le entità LQI e RSSI del dispositivo)"),
    ('1.360', '23 dicembre 2026', '1.1.1029', "Rete Zigbee: «(non misurato)» accanto a LQI 0 e RSSI −100 nella scheda; nota nel manuale"),
    ('1.359', '22 dicembre 2026', '1.1.1028', "Condizioni d'uso: pulsanti su/giù per scorrere il testo (air mouse)"),
    ('1.358', '22 dicembre 2026', '1.1.1027', "Telecomando 4 tasti: nome corretto nelle Proprietà e icona propria in pianta 2D"),
    ('1.357', '22 dicembre 2026', '1.1.1026', "Istruzioni: demo e tour in evidenza, in cima, a tutta larghezza e in verde acqua"),
    ('1.356', '22 dicembre 2026', '1.1.1025', "Finestra Novità: dopo un aggiornamento mostra solo le versioni nuove (massimo 5), con il pulsante «Tutte le novità»"),
    ('1.355', '22 dicembre 2026', '1.1.1024', "Conferma di accensione/spegnimento: Nome in pianta in azzurro, nome dell'entità sotto più piccolo"),
    ('1.354', '22 dicembre 2026', '1.1.1023', "Conferma di accensione/spegnimento su due righe: Nome in pianta e, sotto, il nome dell'entità"),
    ('1.353', '22 dicembre 2026', '1.1.1022', "Conferma di accensione/spegnimento: scrive il Nome in pianta e, tra parentesi, il nome dell'entità"),
    ('1.352', '22 dicembre 2026', '1.1.1021', "Mobile a cubi: opzione «Fondo aperto» (si vede dall'altra parte, in 3D)"),
    ('1.351', '22 dicembre 2026', '1.1.1020', "Prese, interruttori e apparecchi con switch: conferma prima di accendere/spegnere in Live (casella, di partenza accesa); scritta dei watt in 2D con lo stesso andamento di zoom degli apparecchi"),
    ('1.350', '22 dicembre 2026', '1.1.1019', "Scritte dei watt: stesso stile (testo arancione col contorno dello sfondo) su prese, interruttori e apparecchi, in 2D e 3D"),
    ('1.349', '22 dicembre 2026', '1.1.1018', "3D: casella «Altezza» della camera anche in Live (opzione «Altezza camera in Live»); watt di prese e interruttori visibili fino a circa 6 m"),
    ('1.348', '22 dicembre 2026', '1.1.1017', "Rete Zigbee: scheda del dispositivo, la riga «Nome» diventa «Nome in pianta»"),
    ('1.347', '22 dicembre 2026', '1.1.1016', "Interruttore: campo «Entità potenza (W)» con i watt in 2D e 3D; scritta dei watt in 2D che segue lo zoom"),
    ('1.346', '22 dicembre 2026', '1.1.1015', "Prese in 3D: i watt si vedono solo entro circa 3 metri"),
    ('1.345', '22 dicembre 2026', '1.1.1014', "Prese in 3D: in Live, bordo tondo arancione con la presa accesa"),
    ('1.344', '22 dicembre 2026', '1.1.1013', "Prese: pallino della presa accesa arancione, come la scritta dei watt"),
    ('1.343', '22 dicembre 2026', '1.1.1012', "Rete Zigbee: scheda del dispositivo con righe «Nome», «Nome Zigbee» e «Funzione»"),
    ('1.342', '22 dicembre 2026', '1.1.1011', "Rete Zigbee: nel riquadro al passaggio del mouse il Nome in pianta è il titolo (azzurro), sotto il nome reale di Zigbee"),
    ('1.341', '22 dicembre 2026', '1.1.1010', "Pannello della presa: corretto il testo sotto «Entità potenza»"),
    ('1.340', '22 dicembre 2026', '1.1.1009', "Presa: nuovo campo «Entità potenza (W)»; i watt assorbiti compaiono sopra la presa in 2D e in 3D (solo sopra 5 W)"),
    ('1.339', '22 dicembre 2026', '1.1.1008', "Pannello Proprietà: note con grassetti (es. «Segui allarme» del Drone) non più in colonne strette; fasce titolo dentro il bordo"),
    ('1.338', '21 dicembre 2026', '1.1.1007', "Novità: la finestrella con l'indirizzo YouTube da copiare compare sopra la finestra delle Novità"),
    ('1.337', '21 dicembre 2026', '1.1.1006', "Rete Zigbee: il riquadro al passaggio del mouse indica il dispositivo (per nome) quando più dispositivi sono sullo stesso nodo"),
    ('1.336', '21 dicembre 2026', '1.1.1005', "Rete Zigbee: il valore LQI compare su tutte le linee dello stesso nodo (hub e coordinatore)"),
    ('1.335', '21 dicembre 2026', '1.1.1004', "Pannello della scala: «Altezza (dislivello)» con Auto su una riga con il pannello stretto"),
    ('1.334', '21 dicembre 2026', '1.1.1003', "Pannello Proprietà: date dell'addobbo del Pino su due righe; con il pannello stretto ✕, unità e pulsanti non escono dal bordo"),
    ('1.333', '21 dicembre 2026', '1.1.1002', "Sezione «Altro» nel menu dei dispositivi (ripetitore e coordinatore Zigbee); linee Zigbee da tutti i dispositivi collegati allo stesso nodo; «Z» sul ripetitore in 3D"),
    ('1.332', '21 dicembre 2026', '1.1.1001', "Nuovo dispositivo «Coordinatore Zigbee» (tipo Sonoff/SMLIGHT): scatola con antenna e spia, da collegare al nodo coordinator"),
    ('1.331', '21 dicembre 2026', '1.1.1000', "Nuovo dispositivo «Ripetitore Zigbee»: modulo con spia (verde/rossa/grigia) e simbolo a maglia, posizionabile anche in altezza"),
    ('1.330', '21 dicembre 2026', '1.1.999', "Rete Zigbee: menu aperto sopra la finestra di ricerca; con Zigbee2MQTT il messaggio «padre non trovato» è più chiaro"),
    ('1.329', '21 dicembre 2026', '1.1.998', "Rete Zigbee anche con Zigbee2MQTT (pulsante «Aggiorna mappa», tempi e limiti spiegati)"),
    ('1.328', '21 dicembre 2026', '1.1.997', "Casella «Figura animale» per il cane; in 3D, con la figura, il simbolo del rilevamento non si vede più"),
    ('1.327', '21 dicembre 2026', '1.1.996', "Proporzioni delle figure 3D più giuste: cane a grandezza reale, SUV più alto e meno largo"),
    ('1.326', '21 dicembre 2026', '1.1.995', "Auto SUV verde e cane giallo in 3D, a forme piene come la persona; il cane compare da solo con l'entità «Animale»"),
    ('1.325', '21 dicembre 2026', '1.1.994', "Le figure (persona, auto) si vedono solo in 3D e solo per le telecamere; i sensori di presenza non hanno più la figura"),
    ('1.324', '20 dicembre 2026', '1.1.993', "Figura della persona in 2D come quella in 3D: forme piene, in cammino, di profilo"),
    ('1.323', '20 dicembre 2026', '1.1.992', "Figura della persona in 3D più bella: forme piene, in cammino, rivolta verso la telecamera"),
    ('1.322', '20 dicembre 2026', '1.1.991', "Capitolo 6: l'indirizzo vale con qualsiasi porta, anche esterno o https"),
    ('1.321', '20 dicembre 2026', '1.1.991', "Pannello Sottofondo: campi allineati"),
    ('1.320', '19 dicembre 2026', '1.1.990', "Invito a sostenere: link diretto all'abbonamento al canale"),
    ('1.319', '18 dicembre 2026', '1.1.989', "Link canale YouTube nel pannello di Home Assistant"),
    ('1.318', '18 dicembre 2026', '1.1.988', "Nuove icone lampada da scrivania e articolata; testo di invito rivisto; link YouTube piu robusto"),
    ('1.317', '18 dicembre 2026', '1.1.987', "Speaker: niente puntino con le barrette; barrette 3D in piedi e nascoste dietro i muri"),
    ('1.316', '18 dicembre 2026', '1.1.986', "Speaker: barrette verdi in riproduzione (opzione)"),
    ('1.315', '18 dicembre 2026', '1.1.985', "Invito a sostenere l'autore anche nelle Istruzioni e a fine manuale"),
    ('1.314', '18 dicembre 2026', '1.1.984', "Novità: solo le ultime 15 versioni; invito più completo"),
    ('1.313', '18 dicembre 2026', '1.1.983', "Novità: invito a sostenere l'autore"),
    ('1.312', '18 dicembre 2026', '1.1.982', "Sirena telecamere: durata di 6 secondi se supportata"),
    ('1.311', '18 dicembre 2026', '1.1.981', "Sirena non disponibile non compare"),
    ('1.310', '18 dicembre 2026', '1.1.980', "Riquadro telecamera: pulsanti più grandi; sirena sempre fermabile"),
    ('1.309', '18 dicembre 2026', '1.1.979', "Riquadro telecamera al massimo: faretto, sirena, X in basso a destra; sotto la barra in alto"),
    ('1.308', '18 dicembre 2026', '1.1.978', "Riquadro telecamera a dimensione massima: non si sposta"),
    ('1.307', '18 dicembre 2026', '1.1.977', "Faretto esterno: nuova icona"),
    ('1.306', '18 dicembre 2026', '1.1.976', "Riquadri delle telecamere spostabili con mouse o dito"),
    ('1.305', '18 dicembre 2026', '1.1.975', "Campanello/telecamera su palo: staffa centrata sul palo"),
    ('1.304', '18 dicembre 2026', '1.1.974', "Campanello su palo: staffa corta a 10 cm"),
    ('1.303', '18 dicembre 2026', '1.1.973', "Telecamera e campanello su palo: selezione in 3D dal corpo"),
    ('1.302', '18 dicembre 2026', '1.1.972', "Campanello video appoggiato al palo"),
    ('1.301', '18 dicembre 2026', '1.1.971', "Zigbee animazione: avviso per nodo mancante in pianta"),
    ('1.300', '17 dicembre 2026', '1.1.970', "Barra del tempo: Adesso = ora vera"),
    ('1.299', '17 dicembre 2026', '1.1.969', "Luce a parete e applique: tolta la maniglia di direzione"),
    ('1.298', '17 dicembre 2026', '1.1.968', "Applique su/giù: luce a ventaglio dalle fessure, senza alone"),
    ('1.298', '17 dicembre 2026', '1.1.968', "Applique su/giù: niente alone centrale, fasci a proiettore"),
    ('1.297', '17 dicembre 2026', '1.1.967', "Applique su/giù: chiazze di luce sul muro al posto dei coni"),
    ('1.296', '17 dicembre 2026', '1.1.966', "Applique esterno su/giù: icona a clessidra"),
    ('1.295', '17 dicembre 2026', '1.1.965', "Applique esterno su/giù: luce proiettata in 3D"),
    ('1.294', '17 dicembre 2026', '1.1.964', "Nuova luce Applique esterno su/giù"),
    ('1.293', '17 dicembre 2026', '1.1.963', "Striscia LED: maniglia di rotazione in pianta (corretti i campi doppi)"),
    ('1.292', '17 dicembre 2026', '1.1.962', "Striscia LED: rotazione e lunghezza"),
    ('1.291', '17 dicembre 2026', '1.1.961', "Faretto esterno e luci da muro: maniglia di direzione"),
    ('1.290', '17 dicembre 2026', '1.1.960', "Collegamento con token: in Edit la pianta si salva sul server"),
    ('1.289', '17 dicembre 2026', '1.1.959', "Riquadro Zigbee in 2D in alto al centro"),
    ('1.288', '17 dicembre 2026', '1.1.958', "Riquadro Zigbee in basso al centro in 3D, orologio nascosto in Solo Zigbee"),
    ('1.287', '17 dicembre 2026', '1.1.957', "Menu 3D a schermo intero e riquadro Zigbee"),
    ('1.286', '17 dicembre 2026', '1.1.956', "Termostato e termosifone: doppio tocco e termosifone"),
    ('1.285', '17 dicembre 2026', '1.1.955', "Termostato in Live: tocco lungo per impostare la temperatura"),
    ('1.284', '17 dicembre 2026', '1.1.954', "Solo Zigbee: segnalazioni e tocco solo sui dispositivi Zigbee"),
    ('1.283', '17 dicembre 2026', '1.1.953', "Orologio 3D: scelta dello stile (classico, neon, ambra, scuro, automatico)"),
    ('1.282', '17 dicembre 2026', '1.1.952', "Vista 3D: orologio sul cielo (spento, ora, ora e data)"),
    ('1.281', '16 dicembre 2026', '1.1.951', "3D: asta del segnale nascosta dietro muri e tetti"),
    ('1.281', '16 dicembre 2026', '1.1.950', "Live: segnali con doppio tocco; manuale: Radio aggiornata"),
    ('1.280', '16 dicembre 2026', '1.1.949', "Sottofondo: aiuti a tutti i comandi, anche Calibra scala e Raddrizza"),
    ('1.279', '16 dicembre 2026', '1.1.948', "Aiuti: finestrella di fianco alla voce, colore viola più evidente"),
    ('1.278', '16 dicembre 2026', '1.1.947', "Aiuto e manuale: aspetto 3D a tre livelli, dati grezzi, Live non scrive"),
    ('1.277', '16 dicembre 2026', '1.1.946', "Live non riscrive la pianta sul server"),
    ('1.276', '16 dicembre 2026', '1.1.945', "Dati grezzi: messaggi a colori e controllo subito con Apri file"),
    ('1.275', '16 dicembre 2026', '1.1.944', "Dati grezzi: un solo formato, uguale al file in /config/home3drone"),
    ('1.274', '16 dicembre 2026', '1.1.943', "Speaker: elenco radio senza nomi tagliati"),
    ('1.273', '16 dicembre 2026', '1.1.942', "Speaker: il pulsante Radio mostra i preferiti di StaRadio"),
    ('1.272', '15 dicembre 2026', '1.1.941', "Libreria aperta con libri, presa Schuko, telecomando a 4 tasti con tasti visibili"),
    ('1.271', '15 dicembre 2026', '1.1.940', "Demo senza segnalazioni vere; voci demo/tour con «dati simulati» e «dati reali»; Sfoglia nel Display immagine; testo della finestra di installazione."),
    ('1.270', '15 dicembre 2026', '1.1.939', "Guida (tocca la versione): testata riordinata (titolo e ✕ sulla stessa riga, pulsanti in ordine), nuovo pulsante GitHub e sezione «Progetto e aggiornamenti»; chiarito cosa fa «Cerca aggiornamenti»."),
    ('1.269', '15 dicembre 2026', '1.1.938', "3D: con la Barra del tempo accesa, «Luce reale» si vede acceso e non cliccabile (la luce è comunque quella reale); spenta la barra torna com'era."),
    ('1.268', '15 dicembre 2026', '1.1.937', "3D: la barra del tempo non copre più i pulsanti Comandi in basso né le Segnalazioni: restano accanto alla barra se c'è posto, altrimenti salgono sopra di essa, anche ridimensionando la finestra."),
    ('1.267', '15 dicembre 2026', '1.1.936', "Cielo 3D: di notte compaiono le stelle principali (circa 250), nella posizione reale per data, ora e luogo del Sito; si spengono in Impostazioni, «Cielo: stelle di notte», o con stars=0 nell'indirizzo."),
    ('1.266', '15 dicembre 2026', '1.1.935', "Telecamere in Live: il faretto compare nel pannello solo se indicato nel campo Faretto"),
    ('1.265', '15 dicembre 2026', '1.1.934', "Intensità colore stanze (2D): ora è uno slider da 0 a 100 a passi di 5, con anteprima"),
    ('1.264', '15 dicembre 2026', '1.1.933', "Pannello azioni della telecamera: icone al posto delle scritte"),
    ('1.263', '15 dicembre 2026', '1.1.932', "Telecamere in Live: il pannello elenca solo faretto e sirena (tolti i led infrarossi)"),
    ('1.262', '15 dicembre 2026', '1.1.931', "Riquadro immagine della telecamera: X per chiuderlo"),
    ('1.261', '15 dicembre 2026', '1.1.930', "Telecamere in Live: il tocco lungo elenca solo faretto, led infrarossi e sirena"),
    ('1.260', '15 dicembre 2026', '1.1.929', "Telecamere in Live: doppio tocco = immagine (2D e 3D), tocco lungo = azioni (faretto, sirena, interruttori, pulsanti)"),
    ('1.259', '15 dicembre 2026', '1.1.928', "Colori default: «Intensità colore stanze (2D)», in %, sotto «Pavimento stanze (3D)» (di partenza 20%, prima 14%). Regola quanto si vede il colore delle stanze nella pianta 2D; in 3D non cambia."),
    ('1.258', '15 dicembre 2026', '1.1.927', "Aiuto: scheda «Terreno (3D)» corretta (si scurisce con il buio solo con Luce reale accesa in Live)."),
    ('1.257', '15 dicembre 2026', '1.1.926', "Aiuto: tour a piedi e demo (velocità con il cursore nella barra, «■ Esci») e colori («Ripristina predefiniti»)."),
    ('1.256', '15 dicembre 2026', '1.1.925', "3D con il mouse: se il mouse si ferma subito dopo un movimento veloce sul nodo Zigbee o su un elemento cliccabile, scheda e cursore a manina compaiono comunque (l'ultima posizione veniva saltata)."),
    ('1.255', '15 dicembre 2026', '1.1.924', "Pulizia interna: tolta una vecchia funzione di migrazione delle regolazioni di vista (non più usata)."),
    ('1.254', '15 dicembre 2026', '1.1.923', "Capitolo 6: aggiunti i parametri dell'indirizzo che mancavano (piani, lucereale, barraauto, notte, cielo, pavimenti, muri, contorni, terreno, blocco, barra, controlliauto, posizionecomandi)."),
    ('1.253', '14 dicembre 2026', '1.1.923', "Live: in Impostazioni > Aspetto, «Live: pulsanti che compaiono al tocco» (Sì di partenza): i pulsanti dei piani, i Comandi e il nome della pianta partono nascosti, compaiono al tocco o al mouse e dopo 10 secondi si nascondono; le Segnalazioni restano sempre visibili. Indirizzo: autocontrols=0."),
    ('1.252', '13 dicembre 2026', '1.1.922', "Avvio: durante «Caricamento…» non compare più il suggerimento di Edit; si vede solo «Caricamento…» e poi la pianta."),
    ('1.251', '13 dicembre 2026', '1.1.921', "Icone nascoste in Live 2D: la scritta «N nascoste · tocca» sta sopra i pulsanti Comandi e le Segnalazioni se li coprirebbe."),
    ('1.250', '13 dicembre 2026', '1.1.920', "Segnalazioni e comandi in basso: etichetta alla stessa altezza e di fianco ai comandi, senza sovrapposizioni"),
    ('1.249', '13 dicembre 2026', '1.1.919', "Pulsanti di comando: posizioni «Sotto a destra» e «Sotto a sinistra» e parametro posizionecomandi nell'indirizzo"),
    ('1.248', '13 dicembre 2026', '1.1.918', "Finestre piccole: in modo a parete la colonna dei piani non lascia 36 px vuoti in alto"),
    ('1.247', '13 dicembre 2026', '1.1.917', "Finestre piccole: pulsanti dei piani proporzionati e scorrevoli, etichetta Segnalazioni compatta e accanto alla colonna"),
    ('1.246', '12 dicembre 2026', '1.1.916', "Barra automatica in Live 3D: la barra in alto si dissolve dopo 10 secondi senza tocchi e riappare al tocco"),
    ('1.245', '12 dicembre 2026', '1.1.915', "Luce reale (menu 3D): spenta di partenza = in Live luce neutra senza buio la sera; accesa = sole e ora vere"),
    ('1.244', '12 dicembre 2026', '1.1.914', "Cursore del mouse: dopo il clic in Live resta la mano col dito"),
    ('1.243', '12 dicembre 2026', '1.1.913', "Cursore del mouse (solo PC): mano chiusa mentre sposti o ruoti la vista, croce a frecce mentre sposti un elemento, mano col dito in Live sopra ciò che risponde al tocco"),
    ('1.242', '12 dicembre 2026', '1.1.912', "Aiuto in linea: campi di fotovoltaico, batteria, meteo, tenda, display, telecamera"),
    ('1.241', '12 dicembre 2026', '1.1.911', "Aiuto in linea: porte, balconi e porticati verificati"),
    ('1.240', '12 dicembre 2026', '1.1.910', "Aiuto in linea: muri e scale verificati"),
    ('1.239', '12 dicembre 2026', '1.1.909', "Aiuto in linea: luci verificate"),
    ('1.238', '12 dicembre 2026', '1.1.908', "Aiuto in linea: sensore di temperatura (display, umidità)"),
    ('1.237', '12 dicembre 2026', '1.1.907', "Manuale cap. 13: date della cronologia corrette"),
    ('1.236', '12 dicembre 2026', '1.1.906', "Manuale cap. 1: Inquadra tutto e doppio tocco"),
    ('1.235', '12 dicembre 2026', '1.1.905', "Manuale cap. 3: schema cartelle completo"),
    ('1.234', '12 dicembre 2026', '1.1.904', "Licenze: testo Apache 2.0 aggiunto"),
    ('1.233', '12 dicembre 2026', '1.1.903', "Manuale cap. 12: licenza, condizioni e componenti di terzi"),
    ('1.232', '12 dicembre 2026', '1.1.902', "Manuale cap. 11: Sicurezza allineato al codice"),
    ('1.231', '12 dicembre 2026', '1.1.901', "Manuale cap. 10: nome corretto della finestra di importazione"),
    ('1.230', '12 dicembre 2026', '1.1.900', "Manuale cap. 9: Impostazioni generali descritte voce per voce"),
    ('1.229', '12 dicembre 2026', '1.1.899', "Manuale cap. 8 allineato al codice (menu 3D, drone con missione, Zigbee, diagnostica)"),
    ('1.228', '12 dicembre 2026', '1.1.898', "Manuale cap. 7: regole del nome e limite del menu Piante fuori da Home Assistant"),
    ('1.227', '12 dicembre 2026', '1.1.897', "Manuale cap. 4: «Appoggiare i dispositivi» allineato al codice"),
    ('1.226', '12 dicembre 2026', '1.1.896', "Manuale cap. 4: elenco del menu Disegna allineato al menu reale"),
    ('1.225', '12 dicembre 2026', '1.1.895', "Guida degli indirizzi allineata al manuale (pianta, arredi, ombrearredi, meteo, tetto)"),
    ('1.224', '12 dicembre 2026', '1.1.894', "Manuale e aiuto: comandi in Live con doppio tocco; indirizzo con http o https"),
    ('1.223', '12 dicembre 2026', '1.1.893', "Manuale: corretti zip di installazione e riga sul 3D nero; spostare le piante"),
    ('1.222', '12 dicembre 2026', '1.1.892', "Manuale: dove sono salvate le piante e come spostarle su un nuovo Home Assistant"),
    ('1.221', '12 dicembre 2026', '1.1.891', "Sensore di temperatura: il display mostra temperatura e umidità in 3D Live da vicino"),
    ('1.220', '11 dicembre 2026', '1.1.890', "Live: doppio clic o doppio tocco in un punto vuoto inquadra la pianta"),
    ('1.219', '11 dicembre 2026', '1.1.889', "3D su Linux: tasto destro sposta la vista."),
    ('1.218', '10 dicembre 2026', '1.1.888', "Stanza selezionata con presenza: in 3D si vede l'effetto."),
    ('1.217', '10 dicembre 2026', '1.1.887', "Stanza con presenza: scelta colore / bordo luminoso."),
    ('1.216', '10 dicembre 2026', '1.1.886', "Ricerca Zigbee: la finestra non sparisce più."),
    ('1.215', '10 dicembre 2026', '1.1.885', "Solo Zigbee: niente effetti dei sensori e delle luci."),
    ('1.214', '10 dicembre 2026', '1.1.884', "Solo Zigbee in 3D: nomi delle stanze sempre nascosti."),
    ('1.213', '10 dicembre 2026', '1.1.883', "Ricerca Zigbee in una finestra a destra, anello magenta."),
    ('1.212', '10 dicembre 2026', '1.1.882', "Rete Zigbee: campo «Cerca» che evidenzia i dispositivi."),
    ('1.211', '10 dicembre 2026', '1.1.881', "Edit: stesso strumento con pannello chiuso riapre il pannello."),
    ('1.210', '10 dicembre 2026', '1.1.880', "Avviso «Solo Zigbee» corretto (pallini dei piani)."),
    ('1.209', '10 dicembre 2026', '1.1.879', "Zigbee: velo al 55%."),
    ('1.208', '10 dicembre 2026', '1.1.878', "Icona davanti al titolo Proprietà."),
    ('1.207', '10 dicembre 2026', '1.1.877', "Zigbee: velo «Scurisci» più scuro."),
    ('1.206', '10 dicembre 2026', '1.1.876', "Cursori del menu 3D con aspetto proprio."),
    ('1.205', '10 dicembre 2026', '1.1.875', "Rete Zigbee: opzione «Scurisci il resto della rete» durante l'animazione."),
    ('1.204', '10 dicembre 2026', '1.1.874', "Telecomando 4 tasti: proprietà Appoggia (coricato sul mobile)."),
    ('1.203', '10 dicembre 2026', '1.1.873', "Telecomando 4 tasti ridisegnato (placchetta quadrata, tasti ai lati)."),
    ('1.202', '10 dicembre 2026', '1.1.872', "Entità event: niente «!» da sconosciuta, niente orario accanto al simbolo."),
    ('1.201', '10 dicembre 2026', '1.1.871', "Nuovo dispositivo Telecomando 4 tasti (variante dell'interruttore)."),
    ('1.200', '10 dicembre 2026', '1.1.870', "Solo Zigbee: arredi 3D spenti all'ingresso, ripristinati all'uscita."),
    ('1.199', '10 dicembre 2026', '1.1.869', "Pulsante «Prestazioni» rinominato «Diagnostica sviluppatore»."),
    ('1.198', '10 dicembre 2026', '1.1.868', "Aiuto Rete Zigbee: sintesi sul tempo reale nella scheda principale."),
    ('1.197', '10 dicembre 2026', '1.1.867', "Aiuto Zigbee: limiti del tempo reale, percorso probabile, LQI."),
    ('1.196', '10 dicembre 2026', '1.1.866', "Orbita automatica riapre il pannello; Solo Zigbee 2D senza nomi stanze."),
    ('1.195', '10 dicembre 2026', '1.1.865', "Segnali raggruppati anche in 3D (numero, tocco avvicina)."),
    ('1.194', '10 dicembre 2026', '1.1.864', "«Solo Zigbee» in 3D: porte e finestre nodo solo come linee."),
    ('1.193', '10 dicembre 2026', '1.1.863', "Segnalazioni visibili anche in «Solo Zigbee»."),
    ('1.192', '10 dicembre 2026', '1.1.862', "Titolo «Proprietà» sul pannello delle proprietà."),
    ('1.191', '10 dicembre 2026', '1.1.861', "Segnali raggruppati in 2D secondo lo zoom: un solo segno col numero, tocco = ingrandisce."),
    ('1.190', '10 dicembre 2026', '1.1.860', "Aiuto di Informazioni e Prestazioni"),
    ('1.189', '10 dicembre 2026', '1.1.859', "Aiuto di speaker e Prova"),
    ('1.188', '10 dicembre 2026', '1.1.858', "Aiuto dei display"),
    ('1.187', '10 dicembre 2026', '1.1.857', "Aiuto di Nascondi in Live 2D, palo e pino"),
    ('1.186', '10 dicembre 2026', '1.1.856', "Aiuto fotovoltaico e auto"),
    ('1.185', '10 dicembre 2026', '1.1.855', "Aiuto della stazione meteo"),
    ('1.184', '10 dicembre 2026', '1.1.854', "Aiuto dei dispositivi"),
    ('1.183', '10 dicembre 2026', '1.1.853', "Apri/Chiudi tutto, Scala e Stazione meteo con varianti"),
    ('1.182', '10 dicembre 2026', '1.1.852', "Arredi: elenco delle varianti"),
    ('1.181', '10 dicembre 2026', '1.1.851', "Arredi con varianti nel menu"),
    ('1.180', '10 dicembre 2026', '1.1.850', "Anteprima arredi centrata"),
    ('1.179', '10 dicembre 2026', '1.1.849', "Aiuto delle luci"),
    ('1.178', '10 dicembre 2026', '1.1.848', "Menu: «Luce generica» e anteprima delle varianti affiancate."),
    ('1.177', '10 dicembre 2026', '1.1.847', "Aiuto: arredi con entità."),
    ('1.176', '10 dicembre 2026', '1.1.846', "Aiuto: chiocciola, balcone, porticato, area."),
    ('1.175', '10 dicembre 2026', '1.1.845', "Aiuto: tetto."),
    ('1.174', '10 dicembre 2026', '1.1.844', "Aiuto: scala e piscina."),
    ('1.173', '10 dicembre 2026', '1.1.843', "Aiuto: pannello Stanza."),
    ('1.172', '10 dicembre 2026', '1.1.842', "Aiuto: ripristinati Struttura, Esterno, Energia."),
    ('1.171', '10 dicembre 2026', '1.1.841', "Aiuto: tolte altre schede ovvie."),
    ('1.170', '10 dicembre 2026', '1.1.840', "Aiuto: tolte le schede ripetitive."),
    ('1.169', '10 dicembre 2026', '1.1.839', "Aiuto: cancello, portone, serratura smart."),
    ('1.168', '10 dicembre 2026', '1.1.838', "Aiuto: porte, passaggi e finestre."),
    ('1.167', '10 dicembre 2026', '1.1.837', "Aiuto: pannello Muro."),
    ('1.166', '10 dicembre 2026', '1.1.836', "Aiuto: comandi dei piani in 3D."),
    ('1.165', '10 dicembre 2026', '1.1.835', "Aiuto: menu della vista 3D."),
    ('1.164', '10 dicembre 2026', '1.1.834', "Aiuto: pannello Piani."),
    ('1.163', '10 dicembre 2026', '1.1.833', "Aiuto: pannelli Colori default e Icone dispositivi."),
    ('1.162', '10 dicembre 2026', '1.1.832', "Segnalazioni: batteria bassa con il simbolo della batteria, entità non disponibile con «!»."),
    ('1.161', '10 dicembre 2026', '1.1.831', "Aiuto: menu Zigbee e nodo Zigbee collegato"),
    ('1.160', '10 dicembre 2026', '1.1.830', "Segnalazioni «?» e batteria anche per porte, finestre, cancelli e portoni con entità collegata"),
    ('1.159', '10 dicembre 2026', '1.1.829', "Nuova luce «Faretto esterno» (proiettore da muro)"),
    ('1.158', '10 dicembre 2026', '1.1.828', "Aiuto: pannello Sito; riquadro e «?» in viola"),
    ('1.157', '10 dicembre 2026', '1.1.827', "Aiuto: il riquadro si attacca al pannello, al menu aperto o alla barra e non li copre"),
    ('1.156', '10 dicembre 2026', '1.1.826', "Aiuto: la spiegazione compare da sola passando sulla voce; F1 accende/spegne; icona prima del titolo"),
    ('1.155', '10 dicembre 2026', '1.1.825', "Drone: i tetti sono ostacoli; aiuto: icona accanto al titolo della scheda"),
    ('1.154', '10 dicembre 2026', '1.1.824', "Aiuto del drone riscritto per esteso (orbita, missione, POI, allarme); schede F1 con paragrafi"),
    ('1.153', '10 dicembre 2026', '1.1.823', "Aiuto: spiegazioni di barra, menu Disegna, strumenti e impostazioni generali (110 voci)"),
    ('1.153', '10 dicembre 2026', '1.1.823', "Aiuto: spiegazioni di barra, menu Disegna, strumenti e impostazioni generali (110 voci)"),
    ('1.152', '10 dicembre 2026', '1.1.822', "Aiuto: il pulsante «?» accende i suggerimenti su ogni voce; F1 = spiegazione completa"),
    ('1.151', '10 dicembre 2026', '1.1.821', "Aiuto sul PC: F1 spiega la voce sotto il mouse"),
    ('1.150', '9 dicembre 2026', '1.1.820', "Aiuto: il «?» non chiude piu' i menu aperti"),
    ('1.149', '9 dicembre 2026', '1.1.819', "Aiuto: pulsante «?» in barra, tocchi una voce e leggi la spiegazione senza eseguirla (primo lotto: drone)"),
    ('1.148', '9 dicembre 2026', '1.1.818', "Drone: velocita' in m/s, riga del POI in corso evidenziata nel pannello, altezza camera sotto il pulsante 3D"),
    ('1.147', '9 dicembre 2026', '1.1.817', "Icona del drone al posto dell'aereo nel menu 3D"),
    ('1.146', '9 dicembre 2026', '1.1.816', "Drone: sosta per ogni POI, tempi spiegati meglio, altezza della camera in Edit 3D"),
    ('1.145', '9 dicembre 2026', '1.1.815', "Drone: pulsante «Prova missione» nel pannello dei POI e POI numerati in 3D in Edit con quello di destinazione evidenziato"),
    ('1.144', '9 dicembre 2026', '1.1.814', "Drone: ingresso e uscita da porte e finestre allineati e al centro, con la camera girata verso l'apertura"),
    ('1.143', '9 dicembre 2026', '1.1.813', "Drone: camera POI molto in alto non e' piu' considerata dentro la stanza (niente discesa attraverso tetto e pavimenti)"),
    ('1.142', '9 dicembre 2026', '1.1.812', "Drone: distanza minima di 2 m da muri e pavimenti nei giri, controllo anche della traiettoria diretta"),
    ('1.141', '9 dicembre 2026', '1.1.811', "Il drone non attraversa nemmeno i pavimenti: per cambiare piano passa fuori dagli ingombri (solette, balconi, vuoti delle scale)"),
    ('1.140', '9 dicembre 2026', '1.1.809', "Il drone, volando tra i POI, aggira i muri invece di attraversarli (messaggio «Evito ostacolo..ricalcolo rotta»)"),
    ('1.139', '9 dicembre 2026', '1.1.808', "Menu 3D sopra i pulsanti di comando; etichette degli interruttori degli arredi subito presenti."),
    ('1.138', '9 dicembre 2026', '1.1.807', "Pannello Sito: «Riquadro telecamere» diviso in due righe (normale e nel volo)."),
    ('1.137', '9 dicembre 2026', '1.1.806', "Prestazioni: il rapporto riporta la versione e un registro degli eventi lenti (disegno con ricompilazione shader, ricostruzione scena, aggiornamento Live) con le cause probabili."),
    ('1.136', '9 dicembre 2026', '1.1.805', "3D: il rinfresco periodico delle ombre si adatta al suo costo (più raro sui dispositivi lenti con molte luci con ombre)."),
    ('1.135', '9 dicembre 2026', '1.1.804', "3D: l'unione dei pezzi fermi include anche i pezzi con materiale condiviso con elementi animati (stessa istanza di materiale)."),
    ('1.134', '9 dicembre 2026', '1.1.803', "3D: l'unione dei pezzi fermi include ora anche i pezzi usati solo per i clic sui dispositivi (la lista dei clic viene aggiornata); il rapporto indica chi cita i pezzi non uniti."),
    ('1.133', '9 dicembre 2026', '1.1.802', "Prestazioni: il rapporto indica per quali motivi i pezzi 3D non vengono uniti."),
    ('1.132', '9 dicembre 2026', '1.1.801', "3D più leggero: i piccoli pezzi fermi di dispositivi e arredi si fondono in blocchi (meno chiamate di disegno, nei test -22%); tolti «Prova riduzioni» e «Misura a mano»; nuova sezione del manuale sulle prestazioni."),
    ('1.131', '9 dicembre 2026', '1.1.799', "Live: durante il movimento della vista 3D gli aggiornamenti dei dispositivi aspettano (max 5 s)."),
    ('1.130', '9 dicembre 2026', '1.1.798', "3D: le ombre si ridisegnano solo quando cambiano scena, luci o vista (e al massimo ogni 0,9 s per gli oggetti animati)."),
    ('1.129', '9 dicembre 2026', '1.1.797', "Primo ingresso in 3D: avviso «Preparo la vista 3D…»; il rapporto indica gli shader compilati."),
    ('1.128', '9 dicembre 2026', '1.1.796', "Prestazioni: il rapporto mostra le attività che bloccano il browser e il ritardo dal tocco su 3D alla schermata."),
    ('1.127', '9 dicembre 2026', '1.1.795', "Prestazioni: il rapporto mostra le fasi del passaggio da 2D a 3D."),
    ('1.126', '9 dicembre 2026', '1.1.794', "Prestazioni Live: gli aggiornamenti automatici dei dispositivi si raggruppano sui dispositivi lenti (limitatore adattivo); le scritte si ricalcolano meno spesso se costano molto."),
    ('1.125', '9 dicembre 2026', '1.1.793', "Prestazioni 3D: la visibilità delle scritte (che costava circa 6 ms a ogni disegno) si ricalcola al massimo ogni 120 ms, con un ultimo ricalcolo a fine gesto. Le misure della finestra Prestazioni ora seguono il comportamento reale (un solo disegno per fotogramma)."),
    ('1.124', '9 dicembre 2026', '1.1.792', "Prestazioni 3D: un solo disegno per fotogramma. Il disegno 3D veniva richiesto più volte per fotogramma (misurato circa 6,5 volte su un PC reale, 150 ms invece di 22) e ora viene eseguito una volta sola, con la camera sempre aggiornata subito. Il profilo «Dove va il tempo» mostra richieste e disegni per fotogramma."),
    ('1.123', '9 dicembre 2026', '1.1.791', "Prestazioni, «Dove va il tempo»: aggiunto il profilo di tutta l'app durante 3 secondi di rotazione automatica, con il confronto tra tempo del codice e tempo del fotogramma (per capire se il peso è nel codice o nella scheda grafica)."),
    ('1.122', '8 dicembre 2026', '1.1.790', "Prestazioni: nuovo pulsante «Dove va il tempo», che misura quanto costa ogni funzione eseguita a ogni fotogramma 3D (oltre al disegno vero) per trovare dove si perde tempo."),
    ('1.121', '8 dicembre 2026', '1.1.789', "Prestazioni: «Misura in uso (automatica)» muove la camera da sola (rotazione, zoom e spostamento, 4 secondi ciascuno) e dà le statistiche di ogni gesto, senza che l'utente faccia nulla. Resta «Misura a mano», guidata: una finestrella in basso dice cosa fare in tre passi e aspetta (20 s per passo, «Salta» e «Fine»). Le finestrelle non coprono più il menu in alto."),
    ('1.120', '8 dicembre 2026', '1.1.788', "Prestazioni, «Prova riduzioni»: la finestra si nasconde durante la prova (contatore in alto) e riappare con i risultati, come «Misura in uso»."),
    ('1.119', '8 dicembre 2026', '1.1.787', "Integrazione: l'indirizzo del pannello nel menu laterale di Home Assistant contiene la versione (index.html?v=…), così dopo un aggiornamento il browser non riusa l'editor vecchio in cache."),
    ('1.118', '8 dicembre 2026', '1.1.786', "Prestazioni, «Misura in uso»: la finestra si nasconde per i 6 secondi della misura, con un contatore in alto, così si può muovere la vista; poi riappare con i risultati."),
    ('1.117', '8 dicembre 2026', '1.1.785', "Informazioni, nuovo pulsante «Prestazioni»: autodiagnosi con dati del dispositivo e della scena (GPU, risoluzione, oggetti, luci, chiamate di disegno, tempi), «Prova riduzioni» (costo di un fotogramma 3D con una riduzione alla volta) e «Misura in uso» (fotogrammi veri per 6 secondi)."),
    ('1.116', '8 dicembre 2026', '1.1.784', "Sezione «Rete Zigbee»: «drone» diventa «camera-drone» come nell'avviso del menu."),
    ('1.115', '8 dicembre 2026', '1.1.783', "Menu Zigbee: l'avviso sotto «Solo Zigbee» parla di «camera-drone» invece di «drone»."),
    ('1.114', '8 dicembre 2026', '1.1.782', "Menu Zigbee: sotto «Solo Zigbee» compare un avviso (in giallo) che ricorda che sospende inseguimento eventi del drone, «?» di segnalazione e pallini dei piani."),
    ('1.113', '8 dicembre 2026', '1.1.781', "Pulsante Zigbee: un tocco accende o spegne la rete (il pulsante si colora quando è accesa), due tocchi aprono il menu con le opzioni. Nuova sezione «Rete Zigbee» con che cosa è in tempo reale e che cosa è una stima."),
    ('1.112', '8 dicembre 2026', '1.1.780', "«Struttura + Zigbee» e «Solo Zigbee»: le luci accese (luce proiettata in 2D, luci e aloni in 3D) sono nascoste."),
    ('1.111', '8 dicembre 2026', '1.1.779', "«Struttura + Zigbee» e «Solo Zigbee» in 3D: il terreno del Cielo non ha più il foro della piscina, quindi non si vede più la sagoma della vasca."),
    ('1.110', '8 dicembre 2026', '1.1.778', "«Struttura + Zigbee» in 2D: gli arredi spariscono del tutto (prima restavano sfumati), come in 3D."),
    ('1.109', '8 dicembre 2026', '1.1.777', "«Solo Zigbee» in 3D: di una porta o finestra che è un nodo resta solo l'infisso, senza i pezzi di muro sopra e sotto l'apertura."),
    ('1.108', '8 dicembre 2026', '1.1.776', "Rete Zigbee, «Animazione live»: quando un nodo cambia stato (o, con la seconda casella, aggiorna un valore) si illumina per 3 secondi con un anello pulsante e il percorso probabile fino al coordinator, in 2D e 3D. Con «Solo Zigbee» sono sospesi inseguimento eventi, «?» e pallini dei piani."),
    ('1.107', '8 dicembre 2026', '1.1.775', "Menu Zigbee: «Struttura + Zigbee» (muri e aperture pieni, resto sfumato) e nuova voce «Solo Zigbee», che nasconde del tutto la struttura in 2D e 3D e lascia solo i nodi Zigbee, le loro aperture e la rete. Una sola scelta alla volta, ricordata sul dispositivo."),
    ('1.106', '8 dicembre 2026', '1.1.774', "Rete Zigbee: il nodo sotto il mouse si evidenzia con un anello giallo (2D e 3D)."),
    ('1.105', '8 dicembre 2026', '1.1.773', "Rete Zigbee 3D: etichette dei collegamenti verso piani nascosti a due righe e senza testo tagliato; la scheda al passaggio sui cerchi compare anche con la vista inclinata."),
    ('1.104', '8 dicembre 2026', '1.1.772', "Rete Zigbee in 3D: collegamento verso un nodo su un piano nascosto = tratto con freccia su/giù e nome del nodo e del piano."),
    ('1.103', '8 dicembre 2026', '1.1.771', "Segnalazioni: la scheda del «?» compare vicino al «?» (sopra o sotto, con una freccia) e lo segue se muovi la vista."),
    ('1.102', '8 dicembre 2026', '1.1.770', "Palo: aggiunto «Nascondi in Live 2D» come per camino, alberi e stazione meteo."),
    ('1.101', '8 dicembre 2026', '1.1.769', "«Segui eventi» (volo del drone in 3D) si ricorda su ogni dispositivo; follow=0/1 nell'indirizzo vince e ora vale anche senza live."),
    ('1.100', '8 dicembre 2026', '1.1.768', "Stazione meteo poggiata sul tetto: con il tetto nascosto sparisce anch'essa in 3D."),
    ('1.99', '8 dicembre 2026', '1.1.767', "Pannello proprietà allargato: anche i campi ID/entità si allargano per leggere tutto il nome."),
    ('1.98', '8 dicembre 2026', '1.1.766', "L'elemento esterno «Pianta» si chiama ora «Albero», per non confonderlo con la pianta della casa."),
    ('1.97', '8 dicembre 2026', '1.1.765', "Pannello proprietà allargabile trascinando il bordo verso la pianta (da 900 px in su); doppio clic per la larghezza standard."),
    ('1.96', '8 dicembre 2026', '1.1.764', "Corretto: la finestrella dei valori della stazione meteo in 3D sparisce davvero da lontano."),
    ('1.95', '8 dicembre 2026', '1.1.763', "Stazione meteo in 3D: la finestrella coi valori compare solo da vicino o con la stazione selezionata."),
    ('1.94', '8 dicembre 2026', '1.1.762', "Incolla: la pianta si inquadra sull'elemento incollato con un anello giallo; da un'altra pianta va in una zona vuota a destra."),
    ('1.93', '8 dicembre 2026', '1.1.761', "Stazione meteo: montaggio su palo (come le telecamere) o poggiata sul tetto (come il camino)."),
    ('1.92', '8 dicembre 2026', '1.1.760', "Correzione: le scritte delle stanze non diventano più enormi zoomando quando in pianta c'è una stazione meteo WS69."),
    ('1.91', '8 dicembre 2026', '1.1.759', "Stazione meteo: nuovo modello WS90 (anemometro a ultrasuoni) accanto al WS69."),
    ('1.90', '8 dicembre 2026', '1.1.758', "Stazione meteo: Nascondi in Live 2D e valori in pianta solo con zoom vicino."),
    ('1.89', '8 dicembre 2026', '1.1.757', "Stazione meteo: simbolo 2D più grande e leggibile."),
    ('1.88', '8 dicembre 2026', '1.1.756', "La Stazione meteo passa in Domotica (Sensori e telecamere); corretta l'anteprima 3D della voce."),
    ('1.87', '8 dicembre 2026', '1.1.755', "Nuova Stazione meteo (menu Esterno): entità di temperatura, umidità, pressione, vento, pioggia, UV e luminosità; 2D, 3D con anemometro animato e Prova."),
    ('1.86', '8 dicembre 2026', '1.1.754', "Pannello display: le spiegazioni vanno su una riga a parte, non più schiacciate accanto ai pulsanti."),
    ('1.85', '8 dicembre 2026', '1.1.753', "Eliminato il tappeto dagli arredi."),
    ('1.84', '8 dicembre 2026', '1.1.752', "Luci come voci del menu Domotica; lavello con variante singolo/doppio; tappeti tolti dal menu Arredi."),
    ('1.83', '8 dicembre 2026', '1.1.751', "Menu Arredi: ogni stanza è un sottomenu con le sue voci (varianti grandi come elementi a parte, con anteprima); nelle proprietà restano le piccole varianti."),
    ('1.82', '7 dicembre 2026', '1.1.750', "Menu Energia: la batteria passa dopo il fotovoltaico."),
    ('1.81', '7 dicembre 2026', '1.1.749', "Nuovo dispositivo Notebook nel gruppo Computer del menu Domotica."),
    ('1.80', '7 dicembre 2026', '1.1.748', "Il PC desktop passa nel menu Domotica (gruppo Computer)."),
    ('1.79', '7 dicembre 2026', '1.1.747', "Pannelli: niente più due sezioni «Collegamento Home Assistant» su PC, elettrodomestici e telecamera."),
    ('1.78', '7 dicembre 2026', '1.1.746', "Pulsante Prova su aperture, tenda, lucernario, batteria, auto, fotovoltaico, serratura, speaker, display antifurto, piscina, faretto della telecamera. Nome per primo nelle aperture."),
    ('1.77', '7 dicembre 2026', '1.1.743', "Auto: scritta di carica sul tetto ruotata di 90°."),
    ('1.76', '7 dicembre 2026', '1.1.742', "Auto: carica stampata sul tetto. Le Prova restano coi pulsanti nelle proprietà."),
    ('1.75', '7 dicembre 2026', '1.1.741', "La prova si avvia con il tasto destro > Test (non più col doppio click)."),
    ('1.74', '7 dicembre 2026', '1.1.740', "Auto: la carica è stampata sul tetto."),
    ('1.73', '7 dicembre 2026', '1.1.739', "Prova con doppio click in Edit su aperture, tenda, luci, telecamere, sensori, hub, camino, stanze e aree; tolti i vecchi pulsanti Prova."),
    ('1.72', '7 dicembre 2026', '1.1.738', "Auto in 3D: fari e stop visibili."),
    ('1.71', '7 dicembre 2026', '1.1.737', "Scritte 3D nascoste anche dietro cancelli, portoni e porte."),
    ('1.70', '7 dicembre 2026', '1.1.736', "Copia e incolla: anche tra piante diverse, con entità e nome «(copia)»."),
    ('1.69', '7 dicembre 2026', '1.1.735', "Nuova tenda da sole motorizzata."),
    ('1.68', '7 dicembre 2026', '1.1.734', "Tetto: si disegna trascinando un riquadro e nasce a due falde."),
    ('1.67', '7 dicembre 2026', '1.1.733', "Scale: nuova forma a chiocciola."),
    ('1.66', '7 dicembre 2026', '1.1.732', "Telecamera: campo «Colore cono»."),
    ('1.65', '7 dicembre 2026', '1.1.731', "Colore dei dispositivi solo per luci e telecamere."),
    ('1.64', '7 dicembre 2026', '1.1.730', "Scheda Zigbee al mouse su tutto il cerchio del nodo."),
    ('1.63', '7 dicembre 2026', '1.1.729', "Mappa Zigbee: scheda del nodo al passaggio del mouse, con il padre dei dispositivi finali."),
    ('1.62', '7 dicembre 2026', '1.1.728', "Mappa Zigbee: elenco dei nodi (da inserire / tutti) e delle entità clima non ZHA."),
    ('1.61', '6 dicembre 2026', '1.1.727', "three.js incluso nel pacchetto: il 3D funziona anche senza internet."),
    ('1.60', '6 dicembre 2026', '1.1.726', "Faretto telecamera: intensità proporzionale all'apertura (doppia a 180°)."),
    ('1.59', '6 dicembre 2026', '1.1.725', "Faretto telecamera: funziona anche su palo, alone dorato in 2D, sfera 3D più forte."),
    ('1.58', '6 dicembre 2026', '1.1.724', "Faretto della telecamera come fascio direzionale (2D e 3D)."),
    ('1.57', '6 dicembre 2026', '1.1.723', "Telecamera con faretto: campo dopo ID/entità, alone più forte, luce anche in 3D."),
    ('1.56', '6 dicembre 2026', '1.1.722', "Telecamere: campo Faretto (entità light); in Live alone di luce davanti alla telecamera, doppio tocco e tocco lungo."),
    ('1.55', '6 dicembre 2026', '1.1.721', "Live: tocco lungo su una luce = pannello intensità, temperatura colore e colore."),
    ('1.54', '6 dicembre 2026', '1.1.720', "Pianta 2D: le scritte delle stanze si adattano alla dimensione della stanza sullo schermo."),
    ('1.53', '6 dicembre 2026', '1.1.719', "Tolta la Vista 3D dall'alto in Live (resa non convincente)."),
    ('1.51', '6 dicembre 2026', '1.1.717', "3D: doppio tocco su Inquadra tutto = vista dall'alto inquadrata e orientata al meglio."),
    ('1.50', '6 dicembre 2026', '1.1.716', "Pulsanti di comando sempre sopra il pannello; la ricerca di Disegna trova anche per titolo del gruppo."),
    ('1.49', '6 dicembre 2026', '1.1.715', "Auto: parabrezza e lunotto in 3D, maniglia di rotazione davanti al veicolo."),
    ('1.48', '6 dicembre 2026', '1.1.714', "Auto più realistica: sagoma con curve e profilo diverso tra berlina e SUV."),
    ('1.47', '6 dicembre 2026', '1.1.713', "Nuovo dispositivo Auto (Energia): berlina o SUV, colore e tre entità di Home Assistant (carica, in carica, collegata)."),
    ('1.46', '6 dicembre 2026', '1.1.712', "Menu Disegna: gruppo «Aree» con Rettangolare e Libera."),
    ('1.45', '6 dicembre 2026', '1.1.711', "Aree e stanze rettangolari: pulsante «Forma libera» per spostare ogni vertice e aggiungerne."),
    ('1.44', '6 dicembre 2026', '1.1.710', "Area libera: contorno a vertici per giardini e vialetti irregolari."),
    ('1.43', '6 dicembre 2026', '1.1.709', "Istruzioni: sullo smartphone i pulsanti in alto vanno a capo senza sovrapporsi."),
    ('1.42', '6 dicembre 2026', '1.1.708', "Manuale PDF: il pulsante scarica sempre il file."),
    ('1.41', '6 dicembre 2026', '1.1.707', "Manuale PDF: apertura da memoria nel browser (Chrome e Opera bloccavano il file diretto)."),
    ('1.40', '6 dicembre 2026', '1.1.706', "Manuale PDF: nell'app Home Assistant il pulsante scarica il file."),
    ('1.39', '6 dicembre 2026', '1.1.705', "Il manuale viaggia con l'integrazione; pulsante «Manuale PDF» nelle istruzioni."),
    ('1.38', '6 dicembre 2026', '1.1.704', "Nessuna novità per l'utente (provato e tolto il blocco angolo con Shift)."),
    ('1.36', '6 dicembre 2026', '1.1.702', "Pulsanti script: con il pannello laterale aperto restano nell'area libera."),
    ('1.35', '6 dicembre 2026', '1.1.701', "Pulsanti script: un solo pulsante attivo compare direttamente; etichetta «Comandi (n)»."),
    ('1.34', '6 dicembre 2026', '1.1.700', "Pulsanti script: cestino per eliminare, «Aggiungi» spento se mancano testo o script, esito rosso/ambra sul tasto."),
    ('1.33', '6 dicembre 2026', '1.1.699', "Pulsanti script: a pannello aperto sparisce il pulsante «Comandi»."),
    ('1.32', '6 dicembre 2026', '1.1.698', "Pulsanti script: pannello a scomparsa o sempre visibili, posizione automatica o scelta, chiusura dopo l'avvio."),
    ('1.31', '6 dicembre 2026', '1.1.697', "Pulsanti script: frecce per scorrere oltre i primi 3."),
    ('1.30', '6 dicembre 2026', '1.1.696', "Pulsanti di comando script: caselle «Attivo» e «Doppio tocco» per ogni pulsante."),
    ('1.29', '6 dicembre 2026', '1.1.695', "Pulsanti di comando script: pulsanti con testo e colore sotto i piani, che avviano uno script di Home Assistant."),
    ('1.28', '6 dicembre 2026', '1.1.694', "Speaker in 3D: tessuto al posto dei puntini colorati e anello luminoso alla base quando suona."),
    ('1.27', '6 dicembre 2026', '1.1.693', "Pannello dei dispositivi: il campo colore dice cosa colora (luce, corpo, corpo e cono)."),
    ('1.26', '6 dicembre 2026', '1.1.692', "Speaker: nuova icona in 2D; in 3D si attacca al muro vicino come il sensore; tolta la maniglia di direzione."),
    ('1.25', '6 dicembre 2026', '1.1.691', "Speaker: pulsante Radio per cercare una radio per nome, avviarla e salvarla tra le preferite."),
    ('1.24', '5 dicembre 2026', '1.1.690', "Speaker: sul telefono la finestra dei comandi non si chiude più subito dopo il doppio tocco."),
    ('1.23', '5 dicembre 2026', '1.1.689', "Piante: la stella per scegliere la pianta predefinita; la vecchia predefinita si può eliminare."),
    ('1.22', '5 dicembre 2026', '1.1.685', "Riquadro della telecamera: zoom con due dita o rotella; torna la regola «se lo tocchi resta»."),
    ('1.21', '5 dicembre 2026', '1.1.684', "Riquadro della telecamera: resta visibile per i secondi impostati anche a evento finito."),
    ('1.20', '4 dicembre 2026', '1.1.683', "Riquadro della telecamera su evento: doppio tocco per ingrandire, chiusura automatica regolabile."),
    ('1.19', '4 dicembre 2026', '1.1.682', "Impostazioni: gruppi Comportamento 2D e Comportamento 3D."),
    ('1.18', '4 dicembre 2026', '1.1.680', "Cambio piano automatico in Live 2D: attesa di 10 secondi dall'ultimo tocco, regolabile nella sezione Comportamento 2D; puntino rosso lampeggiante."),
    ('1.17', '4 dicembre 2026', '1.1.678', "Pannello Icone dispositivi: righe senza sovrapposizioni."),
    ('1.16', '4 dicembre 2026', '1.1.677', "Sensore di movimento con effetto Cono: una sola direzione."),
    ('1.15', '4 dicembre 2026', '1.1.676', "Capitolo 9: Impostazioni a gruppi colorati; Dati grezzi della pianta dentro Piante."),
    ('1.14', '4 dicembre 2026', '1.1.675', "Sottofondo: il pulsante «Sfoglia» carica l'immagine dal dispositivo nella cartella immagini."),
    ('1.13', '4 dicembre 2026', '1.1.674', "Menu e pannelli rivisti: «Duplica» ed «Elimina» sempre presenti, «Selezione» toglie la selezione, «Altezza da terra», voci del menu Impostazioni."),
    ('1.12', '4 dicembre 2026', '1.1.671', "Capitolo 8: nuova sezione «L'aspetto della pianta» (ex «vista predefinita»; i ritocchi del dispositivo sono per pianta)."),
    ('1.11', '4 dicembre 2026', '1.1.669', 'Piante: la prima si chiama «Casa Mia», tutte si rinominano e il file segue il nome; nuovo file predefinita.txt. Capitolo 6: aggiunti arredi, ombrearredi, meteo, tetto.'),
    ('1.10', '3 dicembre 2026', '1.1.661', 'Capitolo 4: maniglia di direzione per i dispositivi non vincolati a un muro.'),
    ('1.9', '3 dicembre 2026', '1.1.660', 'Capitolo 4: il sensore appoggiato resta dove lo metti e non si incolla al muro.'),
    ('1.8', '3 dicembre 2026', '1.1.659', 'Capitolo 4: in Edit la selezione resta passando da 2D a 3D.'),
    ('1.7', '3 dicembre 2026', '1.1.658', 'Appoggiato: anche i dispositivi già impostati «Sul piano» o «Sopra» usano la regola nuova.'),
    ('1.6', '3 dicembre 2026', '1.1.657', 'Capitolo 4: nuova sezione «Appoggiare i dispositivi» (regola unica Appoggiato).'),
    ('1.5', '3 dicembre 2026', '1.1.656', 'Capitolo 6: nuova sezione «Più tablet, piante e viste diverse».'),
    ('1.4', '3 dicembre 2026', '1.1.656', 'Nuova descrizione di Home3Drone: «Crea la tua casa in 2D e 3D, guardala e controllala al volo» (copertina e capitolo 1).'),
    ('1.3', '3 dicembre 2026', '1.1.656', 'Nuovo capitolo Sicurezza: che cosa è pubblico, token, autenticazione a due fattori, Cloudflare Access.'),
    ('1.2', '3 dicembre 2026', '1.1.655', 'Collegamento a Home Assistant: indirizzo corretto in automatico, esito dopo Collega, nuovo problema frequente «vedo una pianta vecchia fuori da Home Assistant».'),
    ('1.1', '2 dicembre 2026', '1.1.654', 'Segui allarme: tempi riordinati (volo, sosta minima, sosta massima per porte e sensori e per telecamere, ritorno) con i valori predefiniti già scritti; nuovo parametro permanenzadisp; la camera non riparte più appena la porta si richiude.'),
    ('1.0', '2 dicembre 2026', '1.1.653', 'Prima edizione: installazione, schema delle cartelle, collegamento a Home Assistant, uso con indirizzo (URL), Live/Edit, 2D/3D, piante multiple, impostazioni.'),
]

# ---------- stili ----------
AC = colors.HexColor('#1e5bd8'); INK = colors.HexColor('#1f2933'); MUT = colors.HexColor('#5b6670'); LN = colors.HexColor('#d5dbe3')
BG = colors.HexColor('#f1f4f8'); WARN = colors.HexColor('#fff4dd'); WLN = colors.HexColor('#e0a526'); GRN = colors.HexColor('#e3f4e8'); GLN = colors.HexColor('#2f9e5b'); BLU = colors.HexColor('#e1ebff')
base = ParagraphStyle('b', fontName='Helvetica', fontSize=10.2, leading=14.6, textColor=INK, spaceAfter=5)
h1 = ParagraphStyle('h1', parent=base, fontName='Helvetica-Bold', fontSize=17, leading=21, textColor=AC, spaceBefore=4, spaceAfter=8, keepWithNext=1)
h2 = ParagraphStyle('h2', parent=base, fontName='Helvetica-Bold', fontSize=11.6, leading=15, spaceBefore=9, spaceAfter=3, keepWithNext=1)
sm = ParagraphStyle('sm', parent=base, fontSize=9, leading=12.5, textColor=MUT)
cell = ParagraphStyle('c', parent=base, fontSize=9.2, leading=12.6, spaceAfter=0)
cellb = ParagraphStyle('cb', parent=cell, fontName='Helvetica-Bold')
code = ParagraphStyle('code', fontName='Courier', fontSize=9, leading=12, textColor=INK)
bul = ParagraphStyle('bul', parent=base, leftIndent=12, bulletIndent=2, spaceAfter=2.5)
toc1 = ParagraphStyle('toc1', parent=base, fontName='Helvetica-Bold', fontSize=10.6, leading=15, leftIndent=0, spaceBefore=1.5, spaceAfter=0, textColor=INK)
toc2 = ParagraphStyle('toc2', parent=base, fontSize=9, leading=11.6, leftIndent=14, spaceAfter=0, textColor=MUT)

def P(t, s=base): return Paragraph(t, s)
def C(t): return '<font name="Courier" size="9.2" color="#0f3d99">%s</font>' % re.sub(r'&(?!amp;|lt;|gt;|#)', '&amp;', t)
def L(key, text): return '<a href="#%s" color="#1e5bd8">%s</a>' % (key, text)
def B(items): return [Paragraph(t, bul, bulletText='•') for t in items]

class Head(Paragraph):
    """Titolo di capitolo/sezione: segnalibro + voce d'indice + riferimento cliccabile."""
    def __init__(self, text, level, key, style):
        Paragraph.__init__(self, '<a name="%s"/>%s' % (key, text), style)
        self.level, self.key, self.plain = level, key, text
def H1(text, key): return Head(text, 0, key, h1)
def H2(text, key): return Head(text, 1, key, h2)

def box(items, kind='info'):
    bg, ln = {'info': (BG, LN), 'warn': (WARN, WLN), 'ok': (GRN, GLN)}[kind]
    t = Table([[items]], colWidths=[170*mm])
    t.setStyle(TableStyle([('BACKGROUND', (0,0), (-1,-1), bg), ('BOX', (0,0), (-1,-1), .7, ln), ('LEFTPADDING', (0,0), (-1,-1), 9), ('RIGHTPADDING', (0,0), (-1,-1), 9), ('TOPPADDING', (0,0), (-1,-1), 7), ('BOTTOMPADDING', (0,0), (-1,-1), 4)]))
    return t
def tree(txt):
    t = Table([[Preformatted(txt, code)]], colWidths=[170*mm])
    t.setStyle(TableStyle([('BACKGROUND', (0,0), (-1,-1), BG), ('BOX', (0,0), (-1,-1), .7, LN), ('LEFTPADDING', (0,0), (-1,-1), 10), ('TOPPADDING', (0,0), (-1,-1), 7), ('BOTTOMPADDING', (0,0), (-1,-1), 7)]))
    return t
def table(rows, w, mono_first=False):
    d = [[P(a, cellb) for a in rows[0]]] + [[P((C(r[0]) if (mono_first and i == 0) else r[0]), cell)] + [P(a, cell) for a in r[1:]] for r in [rr for rr in rows[1:]] for i in [0]]
    t = Table(d, colWidths=w, repeatRows=1)
    t.setStyle(TableStyle([('BACKGROUND', (0,0), (-1,0), BG), ('LINEBELOW', (0,0), (-1,0), .8, AC), ('LINEBELOW', (0,1), (-1,-1), .4, LN), ('VALIGN', (0,0), (-1,-1), 'TOP'), ('TOPPADDING', (0,0), (-1,-1), 4.5), ('BOTTOMPADDING', (0,0), (-1,-1), 4.5)]))
    return t
def step(n, title, body):
    num = Table([[P('<font color="white"><b>%s</b></font>' % n, ParagraphStyle('n', parent=base, alignment=1, fontSize=12, leading=14, spaceAfter=0))]], colWidths=[8*mm], rowHeights=[8*mm])
    num.setStyle(TableStyle([('BACKGROUND', (0,0), (-1,-1), AC), ('VALIGN', (0,0), (-1,-1), 'MIDDLE')]))
    t = Table([[num, [P('<b>%s</b>' % title, ParagraphStyle('st', parent=base, spaceAfter=2))] + body]], colWidths=[12*mm, 158*mm])
    t.setStyle(TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'), ('LEFTPADDING', (0,0), (-1,-1), 0), ('BOTTOMPADDING', (0,0), (-1,-1), 6)]))
    return KeepTogether(t)

# ---------- schema grafico delle cartelle ----------
class Schema(Flowable):
    """Schema delle cartelle: a sinistra l'albero sul server Home Assistant (verde = programma,
    azzurro = i tuoi dati); a destra, sulla stessa riga, l'indirizzo web che arriva a quel file."""
    W, Hh = 170*mm, 112*mm
    def wrap(self, aw, ah): return self.W, self.Hh
    def draw(self):
        from reportlab.pdfbase.pdfmetrics import stringWidth
        c = self.canv; W, Hh = self.W, self.Hh
        LW = W*0.585; XA = W*0.64; RH = 21; top = Hh-26
        # (indent, etichetta, descrizione, zona, indirizzo, didascalia)
        rows = [
            (0, 'config/', 'la cartella con configuration.yaml', 'sys', None, None),
            (1, 'custom_components/home3drone/', '', 'prog', None, None),
            (2, '__init__.py', 'il server: salva le piante', 'prog', None, None),
            (2, 'config_flow.py', 'aggiunta guidata', 'prog', None, None),
            (2, 'manifest.json', 'nome e versione', 'prog', None, None),
            (2, 'www/index.html', "l'editor (la pagina)", 'prog', '/home3drone_app/index.html', "apre l'editor"),
            (2, 'www/ (altri file)', 'guida, lingue, PDF, three.js', 'prog', None, None),
            (2, 'brand/ translations/ LICENSES/ LICENSE', '', 'prog', None, None),
            (1, 'home3drone/', 'i tuoi dati', 'dati', '/api/home3drone/piante', "l'elenco delle piante"),
            (2, 'predefinita.txt', 'nome della pianta da aprire di base', 'dati', None, None),
            (2, 'pianta_NOME.json', 'una per ogni pianta', 'dati', '/api/home3drone/data?nome=NOME', 'legge e salva NOME'),
            (2, 'CANC_pianta_NOME.json', 'pianta eliminata', 'dati', None, None),
            (2, 'immagini/', 'le tue immagini', 'dati', '/home3drone_img/NOME.png', 'serve le immagini'),
        ]
        c.setFillColor(INK); c.setFont('Helvetica-Bold', 9.5)
        c.drawString(0, Hh-10, 'Sul server Home Assistant'); c.drawString(XA, Hh-10, 'Indirizzo web (nel browser)')
        # bande di colore dietro le righe
        def band(i0, i1, fill, line):
            y1 = top-i0*RH+RH-3; y0 = top-i1*RH-3
            c.setFillColor(fill); c.setStrokeColor(line); c.setLineWidth(.8); c.roundRect(0, y0, LW, y1-y0, 5, fill=1, stroke=1)
        band(1, 7, GRN, GLN); band(8, 12, BLU, AC)
        c.setFont('Helvetica-Bold', 7.4); c.setFillColor(GLN); c.drawRightString(LW-6, top-RH*1+RH-14, 'IL PROGRAMMA')
        c.setFillColor(AC); c.drawRightString(LW-6, top-RH*8+RH-14, 'I TUOI DATI')
        for i, (ind, lab, desc, zona, url, cap) in enumerate(rows):
            yc = top-i*RH+3                      # centro riga
            x = 8+ind*14
            folder = lab.endswith('/') and ' ' not in lab.strip()
            if ind > 0:
                c.setStrokeColor(colors.HexColor('#9aa5b1')); c.setLineWidth(.6)
                c.line(x-8, yc+2, x-8, yc+RH/2); c.line(x-8, yc+2, x-2, yc+2)
            c.setFillColor(INK); c.setFont('Courier-Bold' if folder or ind == 0 else 'Courier', 8.4)
            c.drawString(x, yc-1, lab)
            if desc:
                c.setFillColor(MUT); c.setFont('Helvetica', 7.2); c.drawString(172, yc-1, desc)
            if url:
                zc = GLN if zona == 'prog' else AC
                bx, bw, bh = XA, W-XA, 17
                c.setFillColor(colors.white); c.setStrokeColor(zc); c.setLineWidth(.9); c.roundRect(bx, yc-bh/2+2, bw, bh, 3, fill=1, stroke=1)
                c.setFillColor(INK); c.setFont('Courier-Bold', 7.1); c.drawString(bx+4, yc+3, url)
                c.setFillColor(MUT); c.setFont('Helvetica', 6.6); c.drawString(bx+4, yc-4.5, cap)
                # freccia orizzontale dal riquadro alla riga
                xe = LW+3
                c.setStrokeColor(zc); c.setFillColor(zc); c.setLineWidth(1.1); c.line(bx, yc+2, xe+5, yc+2)
                p = c.beginPath(); p.moveTo(xe, yc+2); p.lineTo(xe+6, yc+5); p.lineTo(xe+6, yc-1); p.close(); c.drawPath(p, fill=1, stroke=0)
        c.setFont('Helvetica', 7.4); c.setFillColor(MUT)
        c.drawString(0, 6, 'Verde: il programma, si sostituisce negli aggiornamenti.   Azzurro: i tuoi dati, non si toccano mai.')

# ---------- documento con indice ----------
class Doc(BaseDocTemplate):
    def afterFlowable(self, f):
        if isinstance(f, Head):
            self.canv.bookmarkPage(f.key)
            self.canv.addOutlineEntry(f.plain, f.key, level=f.level, closed=(f.level == 1))
            self.notify('TOCEntry', (f.level, f.plain, self.page, f.key))

def pie(c, d):
    c.saveState(); c.setFont('Helvetica', 8); c.setFillColor(MUT)
    c.drawString(20*mm, 12*mm, "Home3Drone - Manuale d'uso %s  (per la versione %s)" % (MAN_VER, APP_VER)); c.drawRightString(190*mm, 12*mm, 'Pagina %d' % d.page)
    c.setStrokeColor(LN); c.line(20*mm, 16*mm, 190*mm, 16*mm); c.restoreState()
def copertina(c, d): pass

doc = Doc(OUT, pagesize=A4, leftMargin=20*mm, rightMargin=20*mm, topMargin=18*mm, bottomMargin=22*mm, title="Home3Drone - Manuale d'uso", author='Home3Drone', subject="Manuale d'uso di Home3Drone, integrazione di Home Assistant")
fr = lambda: Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id='f', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
doc.addPageTemplates([PageTemplate(id='cop', frames=[fr()], onPage=copertina), PageTemplate(id='p', frames=[fr()], onPage=pie)])

# =====================================================================
#  CAPITOLI  (modifica qui per aggiornare il manuale)
# =====================================================================
def cap_intro():
    s = [H1('1. Che cos\'è Home3Drone', 'c1')]
    s += [P("<b>Crea la tua casa in 2D e 3D, guardala e controllala al volo.</b> Home3Drone è una pianta interattiva per Home Assistant: disegni la casa (muri, porte, finestre, scale, tetti, arredi), ci metti sopra luci, sensori, telecamere, energia e allarmi collegati alle tue entità, e poi la usi dal vivo. Vedi che cosa è acceso, aperto o in allarme, comandi la casa toccando la pianta e, in 3D, un drone virtuale vola dove succede qualcosa."),
          P("È un'<b>integrazione personalizzata</b> (custom component) di Home Assistant, non un add-on: gira dentro Home Assistant, non ha bisogno di Supervisor e funziona con Home Assistant OS, Supervised, Container e Core. Dopo l'installazione compare una voce <b>Home3Drone</b> nel menu laterale."),
          H2('Le quattro viste', 'c1a'),
          table([['Selettore', 'Che cosa fa'],
                 ['Live', 'Usi la casa: stati dal vivo, comandi con un doppio tocco, eventi. Gli strumenti di disegno non ci sono.'],
                 ['Edit', 'Modifichi la pianta: disegni, sposti, imposti le proprietà degli elementi.'],
                 ['2D', 'Pianta vista dall\'alto, un piano alla volta.'],
                 ['3D', 'La casa in tre dimensioni, con i piani, il tetto, il giorno e la notte, il meteo e la telecamera che vola.']], [38*mm, 132*mm]),
          Spacer(1, 6),
          P("I due selettori si combinano: puoi stare in Live 2D, Live 3D, Edit 2D o Edit 3D. Il cambio di piano, di pianta e di vista mantiene la modalità che avevi."),
          box([P("<b>Dove si trovano.</b> I selettori <b>Live / Edit</b> e <b>2D / 3D</b> sono in alto a sinistra. Accanto c'è il menu dei piani e il pulsante <b>Inquadra tutto</b>, che centra e adatta la vista. In 3D, un doppio tocco sul pulsante inquadra la casa dall'alto, orientata al meglio. In Live fa lo stesso un doppio tocco su un punto vuoto della pianta.", cell)])]
    return s

def cap_install():
    s = [H1('2. Installazione', 'c2')]
    s += [P("L'installazione può essere <b>automatica</b>, dal Marketplace di Home Assistant (ex HACS), oppure <b>manuale</b>: si copia una cartella nella configurazione di Home Assistant. Serve Home Assistant 2024.7.0 o successivo e l'accesso ai file della configurazione (Samba, estensione Studio Code Server, SSH o copia diretta sul disco)."),
          step('1', 'Decomprimi il pacchetto', [P("Decomprimi " + C('home3drone-%s-installazione.zip' % APP_VER) + ". Dentro c'è la cartella " + C('home3drone') + ".")]),
          step('2', 'Copia la cartella in Home Assistant', [P("Copia " + C('home3drone') + " dentro " + C('config/custom_components/') + ". Se " + C('custom_components') + " non esiste, creala. Non cambiare i nomi. Lo schema completo è nel capitolo " + L('c3', '3, Schema delle cartelle') + ".")]),
          step('3', 'Riavvia Home Assistant', [P("<b>Impostazioni, Sistema</b>, menu in alto a destra, <b>Riavvia Home Assistant</b>. Serve il riavvio completo: non basta ricaricare la configurazione.")]),
          step('4', "Aggiungi l'integrazione", [P("<b>Impostazioni, Dispositivi e servizi, Aggiungi integrazione</b>, cerca <b>Home3Drone</b> e premi <b>Invia</b>. Non c'è nulla da compilare."), P("Se non la trovi: controlla che il percorso sia " + C('config/custom_components/home3drone/manifest.json') + ", riavvia in modo completo e ricarica il browser senza cache.", sm)]),
          step('5', "Apri l'editor", [P("Nel menu laterale compare <b>Home3Drone</b>. Si apre in <b>Live</b>: per disegnare tocca <b>Edit</b> in alto a sinistra.")]),
          box([P("<b>Marketplace (ex HACS).</b> Il repository è pubblicato su GitHub (github.com/ik1zyq/home3drone): lo aggiungi dal Marketplace di Home Assistant come repository personalizzato (tipo Integrazione), poi lo installi e lo aggiorni dall'interfaccia.", cell)], 'ok')]
    return s

def cap_cartelle():
    s = [H1('3. Schema delle cartelle e dei file', 'c3')]
    s += [P("Home3Drone usa <b>due cartelle</b> nella configurazione di Home Assistant, con ruoli diversi. Tenerle separate è ciò che permette di aggiornare il programma senza toccare il tuo lavoro."),
          Schema(), Spacer(1, 6),
          table([['Cartella', 'Che cosa contiene', 'Negli aggiornamenti'],
                 [C('custom_components/home3drone/'), 'Il programma: server, editor (con guida, lingue, manuali PDF e three.js in ' + C('www') + '), traduzioni, icone, licenze.', 'Si <b>sostituisce</b> con la versione nuova.'],
                 [C('home3drone/'), 'Le tue piante (una per file) e la cartella ' + C('immagini') + '.', 'Non si tocca mai.']], [74*mm, 58*mm, 38*mm]),
          H2('I file delle piante', 'c3a'),
          table([['File', 'Significato'],
                 [C('pianta_NOME.json'), "Una pianta, chiamata NOME: ce n'è uno per ogni pianta. In una nuova installazione la prima si chiama <b>Casa Mia</b> e il file si crea da solo al primo salvataggio. Puoi copiarne uno a mano nella cartella: compare nell'elenco delle piante. Se rinomini una pianta dal menu, cambia anche il nome del suo file."],
                 [C('predefinita.txt'), "Una riga con il NOME della pianta da aprire quando non se ne indica una (un tablet nuovo, per esempio). Lo scrive il server (con la stella nell'elenco delle piante); puoi cambiarlo anche a mano con il nome di un'altra pianta. Se il nome non corrisponde a nessuna pianta, si apre la prima dell'elenco."],
                 [C('CANC_pianta_NOME.json'), "Una pianta <b>eliminata</b> dal menu Piante: il file non si cancella, si rinomina. Per recuperarla togli " + C('CANC_') + " dal nome. Il server non la legge più."]], [52*mm, 118*mm]),
          P("Regole dei nomi: lettere, numeri, spazio, trattino e trattino basso, al massimo 40 caratteri. Un nome non può cominciare con " + C('CANC_') + "."),
          H2('Le immagini', 'c3b'),
          P("Metti i tuoi file (logo, foto, planimetrie) nella cartella " + C('config/home3drone/immagini/') + ". Il server li pubblica all'indirizzo " + C('/home3drone_img/NOME.png') + ". Nelle proprietà dell'editor basta scrivere il solo nome del file, per esempio " + C('logo.png') + ". Per il sottofondo della pianta puoi anche usare <b>Sfoglia</b> (Impostazioni generali, Sottofondo): carica il file da solo in questa cartella."),
          box([P("<b>Backup.</b> La cartella " + C('home3drone') + " è dentro la configurazione di Home Assistant e rientra nei backup completi. Per sicurezza, ogni tanto copia anche i file " + C('pianta*.json') + " altrove: sono il tuo lavoro.", cell)], 'ok')]
    return s

def cap_primi():
    s = [H1('4. Primi passi: disegnare la casa', 'c4')]
    s += [P("In <b>Edit</b>, in alto a sinistra, il menu <b>Disegna</b> raccoglie tutto ciò che si può inserire. Dopo aver inserito un elemento si torna a <b>Seleziona</b>: tieni premuto <b>Maiusc</b> per restare sullo strumento e inserirne altri."),
          table([['Gruppo', 'Elementi'],
                 ['Piani', 'Il pannello dei piani: nome, numero, quota (altezza del pavimento da terra) e altezza di ogni piano; aggiungi un piano sopra o sotto, spostalo su o giù, duplicalo. Serve almeno un piano.'],
                 ['Stanze', 'Rettangolare, Libera, Automatica (la stanza si calcola dai muri).'],
                 ['Aree', 'Rettangolare e Libera (contorno a vertici: tocca i punti uno alla volta e chiudi sul primo). Poi scegli erba, ghiaia, autobloccanti o asfalto dal pannello. Un\'area o una stanza rettangolare ha gli angoli che si muovono insieme: il pulsante <b>Forma libera</b> nel pannello (solo in 2D) permette di spostare ogni vertice e di aggiungerne trascinando il cerchio vuoto su un lato.'],
                 ['Struttura', 'Muro, Porta, Finestra, Scala (dritta, a L, a U, a chiocciola), Tetto (si trascina un riquadro, nasce a due falde, poi si modella con le maniglie), Lucernario, Camino, Tenda da sole (motorizzata: si appoggia al muro, si collega a un\'entità cover), Balcone, Porticato.'],
                 ['Esterno', 'Recinzione, Cancello, Portone Garage, Palo, Albero, Piscina.'],
                 ['Arredi', 'Sottomenu per stanza (Camera da letto, Soggiorno, Cucina, Bagno, Ufficio, Officina) con i relativi elementi e l\'anteprima 3D al passaggio del mouse. Le piccole varianti (misura del letto, posti del divano, ante, cassetti, induzione/gas) si scelgono nelle proprietà.'],
                 ['Energia', 'Auto (berlina o SUV con colore a scelta; collega la carica in %, «in carica» e «collegata»: contorno verde in carica, blu se collegata; la percentuale sul tetto cambia colore con il livello: verde, arancione, rosso), Fotovoltaico, Batteria.'],
                 ['Dispositivi domotici', 'Hub domotico; Luci (luce, piantana, lampada da scrivania, soffitto, plafoniera, lampadario, faretto, parete, applique, applique esterno su/giù, lampione, faretto esterno, striscia LED). La striscia LED si gira con la maniglia di rotazione (in pianta e in 3D) o con il campo Rotazione del pannello. Il faretto esterno ha la maniglia di direzione: con la direzione impostata sta sul lato del muro verso cui guarda (per metterlo fuori, giralo verso l\'esterno e trascinalo vicino al muro); luce a parete e applique si agganciano al muro dal lato in cui le metti; Sensori e telecamere (movimento, presenza, temperatura, stazione meteo Ecowitt WS69 (coppe) o WS90 (ultrasuoni) con entità facoltative di temperatura, umidità, pressione, vento, pioggia, UV e luminosità, generico, telecamera); Comandi (interruttore, telecomando a 4 tasti, presa, serratura smart, termostato); Audio (speaker); Display (testo, immagine, antifurto, televisore); Computer (PC desktop, notebook); Altro (Ripetitore Zigbee e Coordinatore Zigbee, vedi la rete Zigbee nel capitolo 8).']], [38*mm, 132*mm]),
          Spacer(1, 6),
          P("Accanto c'è il menu <b>Strumenti</b>: Misura, Copia, Incolla, Duplica, Annulla selezione. Toccando <b>Selezione</b> si toglie la selezione. Le <b>proprietà</b> dell'elemento selezionato compaiono nel pannello a destra, con <b>Duplica</b> ed <b>Elimina</b> in fondo (si mostra e si nasconde con il pulsante a forma di cursori, in alto a destra)."),
          H2('Scorciatoie', 'c4a'),
          *B(["<b>Selezione multipla:</b> Ctrl o Maiusc più clic. Trascinando sullo sfondo si seleziona con un riquadro: da sinistra a destra prende solo ciò che è dentro, da destra a sinistra anche ciò che tocca.",
              "<b>Spostare un gruppo:</b> trascina uno degli elementi selezionati.",
              "<b>Copiare e duplicare:</b> Ctrl+C, Ctrl+V, Ctrl+D.",
              "<b>Spostare la vista:</b> con il mouse il tasto centrale, il destro o la barra spaziatrice; con il dito basta trascinare. Pizzica per lo zoom.",
              "<b>Aggancio libero:</b> tieni premuto Alt (Opzione su Mac) mentre disegni o sposti: gli agganci (griglia, muri vicini, linee dritte) si spengono e il punto va dove lo porti, al centimetro.",
              "<b>Annulla e ripeti:</b> i due pulsanti a freccia in alto a destra."]),
          P("<b>Selezione tra 2D e 3D.</b> In Edit, se passi da 2D a 3D (e viceversa) l'elemento selezionato resta selezionato, con le sue proprietà. Con più elementi selezionati insieme la selezione si azzera. In Live si azzera sempre."),
          H2('Appoggiare i dispositivi', 'c4c'),
          P("Sensore di movimento, speaker, sensore di temperatura, telecomando a 4 tasti, lampade da scrivania e display (televisore, immagine) possono <b>appoggiarsi</b> a un arredo. La regola è una sola: il dispositivo si posa sul <b>punto più alto che ha sotto il suo centro</b>, qualunque arredo o televisore sia (tavolo, ripiano, libreria, pensile, caminetto, bordo del televisore…), anche se ci sta sopra solo con il bordo. I tappeti non contano: è come stare a terra."),
          *B(["<b>Appoggiato</b>: la quota si calcola da sola e il campo Altezza non conta.",
              "<b>Quota libera</b>: il dispositivo ignora gli arredi e vale l'Altezza che scrivi. Serve, per esempio, quando hai un mobile con una mensola sopra e lo vuoi sul mobile e non sulla mensola.",
              "Le lampade da scrivania hanno invece la scelta <b>Appoggiato / Pavimento</b> (Pavimento = sta sempre a terra) e i display il montaggio <b>Appoggiato (su mobile o a terra)</b>: la regola del punto più alto è la stessa.",
              "<b>Direzione.</b> Sensore di temperatura, interruttore, presa e termostato a muro guardano da soli la stanza. Se non sono vincolati a un muro (appoggiati su un arredo, oppure senza muri a meno di 40 cm) compare la maniglia di direzione in 2D e in 3D, e per la temperatura anche il campo Direzione, come per il sensore di movimento.",
              "<b>Presa e interruttore smart: potenza.</b> Per le prese che misurano il consumo (per esempio Schuko Zigbee) il pannello ha anche il campo «Entità potenza (W)»: scegli il sensore di potenza (W o kW). Sopra la presa compare, in 2D e in 3D, una scritta arancione con i watt assorbiti, solo quando sono più di 5 W. L'entità principale resta lo switch per accendere e spegnere. Lo stesso campo c'è sull'interruttore (non sul telecomando a 4 tasti). In 2D la scritta resta leggibile da lontano e cresce piano con lo zoom.",
              "<b>Conferma prima di comandare.</b> Per i dispositivi comandati da un'entità switch o input_boolean (prese, interruttori, apparecchi con switch) il pannello ha la casella «Chiedi conferma prima di accendere/spegnere», sotto l'entità di comando e <b>accesa di partenza</b>: in Live il doppio tocco chiede prima «Accendere/Spegnere …?». Togliendo la spunta il comando parte subito. Luci e tende comandano sempre subito.",
              "Un dispositivo appoggiato resta dove lo hai messo, anche vicino a un muro (senza appoggio, i sensori vicini a un muro si incollano alla sua faccia)."]),
          H2('Il pulsante «Vista 2D»', 'c4b'),
          P("In alto a destra nella pianta 2D c'è un pulsante quadrato che apre il riquadro delle opzioni di visualizzazione 2D. Contiene tre interruttori. <b>Nomi stanze</b> mostra o nasconde il nome delle stanze sul pavimento, in Edit e in Live; <b>Temperature</b> e <b>Brano in riproduzione</b> mostrano o nascondono, sotto il nome, la temperatura della stanza e il brano che sta suonando. La scelta resta su quel dispositivo; con l'indirizzo " + C('names=0') + " (o " + C('names=1') + ") si impone per una singola pagina."),
          P("Una stanza può anche nascondere il proprio nome: nelle sue proprietà c'è la casella <b>Nome sul pavimento</b>.")]
    return s

def cap_ha():
    s = [H1('5. Collegamento a Home Assistant', 'c5')]
    s += [P("Home3Drone legge lo stato delle entità di Home Assistant e può comandarle. Il collegamento cambia a seconda di <b>dove</b> apri la pagina."),
          H2('Dentro Home Assistant: automatico', 'c5a'),
          P("Se apri Home3Drone dal <b>menu laterale</b>, oppure dentro una <b>scheda della dashboard</b> (scheda Pagina web / iframe che punta a " + C('/home3drone_app/index.html') + "), la pagina usa il collegamento di Home Assistant stesso: non devi inserire né indirizzo né password."),
          H2('Fuori da Home Assistant: indirizzo e token', 'c5b'),
          P("Se apri la pagina da sola, per esempio su un tablet a muro o in una scheda del browser, serve un collegamento con token. Nelle <b>Impostazioni generali</b> premi <b>Collegamento a Home Assistant</b>:"),
          *B(["<b>Indirizzo:</b> lo stesso con cui apri la pagina, per esempio " + C('https://tuo-dominio.it') + ", senza percorso e senza barre in fondo. Se sbagli, Home3Drone lo corregge da solo (aggiunge http:// o https://, toglie il percorso) e ti avvisa se è diverso da quello della pagina.",
              "<b>Token di accesso a lungo termine:</b> si crea nel tuo profilo utente di Home Assistant, sezione <b>Sicurezza</b>, in fondo a <b>Token di accesso a lungo termine</b>.",
              "Premi <b>Collega</b>: compare l\'esito. Verde = collegato e pianta letta dal server; giallo = collegato ma la pianta non arriva dal server (con il motivo); rosso = non collegato (indirizzo o token). Poi premi <b>Chiudi</b>. Con <b>Scollega</b> il collegamento si toglie."]),
          box([P("<b>Importante.</b> Il token da fuori serve per gli <b>stati dal vivo</b> e per i comandi. La planimetria, in quel caso, in <b>Live</b> viene solo <b>letta</b>; in <b>Edit</b> si <b>salva sul server</b> come dentro Home Assistant (se non sei collegato al server, i dati restano solo nel browser).", cell)], 'warn'),
          H2('Dove viene salvata la pianta', 'c5c'),
          table([['Come apri la pagina', 'Dove finisce la pianta'],
                 ['Dal menu laterale, con l\'integrazione installata', 'Sul server, nella cartella ' + C('config/home3drone') + ': una sola pianta per tutti gli utenti.'],
                 ['Dentro Home Assistant, senza l\'integrazione', 'Nel profilo dell\'utente di Home Assistant.'],
                 ['Fuori da Home Assistant, senza token', 'Solo su quel dispositivo (nel browser).'],
                 ['Fuori da Home Assistant, con token', 'Stati dal vivo; la pianta si legge ma non si salva da lì.']], [66*mm, 104*mm]),
          H2('Collegare un elemento a un\'entità', 'c5d'),
          P("Ogni dispositivo ha nelle sue proprietà la sezione <b>Home Assistant</b> con il campo <b>ID/entità</b>. Cominci a scrivere e compare l'elenco delle entità di Home Assistant che corrispondono (cerca nel codice e nel nome descrittivo); tocca una voce per sceglierla. Puoi scrivere a mano anche un'entità che non è nell'elenco."),
          H2('Che cosa fa in Live', 'c5e'),
          *B(["<b>Luci, prese, interruttori</b> (entità light, switch, input_boolean): un <b>doppio tocco</b> li accende e li spegne (si evitano le accensioni per errore).",
              "<b>Sensori e telecamere:</b> mostrano lo stato dal vivo; con la casella <b>Segui in 3D</b> la telecamera della vista 3D vola verso il sensore che scatta (il pulsante <b>Prova</b> nelle proprietà lo simula). Il pulsante <b>Prova</b> c'è su tutto ciò che mostra un comportamento visivo: cancello, portone, porte, finestre e passaggi (si aprono e chiudono), tenda da sole, lucernario, batteria e auto (livelli e carica), fotovoltaico (potenza), serratura smart, speaker (onde), display antifurto (stati e gabbia), piscina (misure, luci, copertura), faretto della telecamera, hub, sensori, camino, stanze con presenza e aree. La prova fa un solo ciclo e si ferma da sola, o toccando altrove; in quel tempo i contorni di selezione spariscono. Non comanda Home Assistant e non salva nulla. Quando suona il campanello video (rilevamento <b>Visitatore</b>) compare la scritta rossa lampeggiante <b>VISITATORE</b>, sopra il campanello in 3D e sotto il simbolo della campana in 2D. In Live 3D, durante un rilevamento, accanto alla telecamera compare un riquadro con l'immagine: con un <b>doppio tocco</b> (o doppio clic) si ingrandisce alla massima dimensione, con un altro doppio tocco torna com'era. Se lo tocchi resta visibile 30 secondi dall'ultimo tocco, anche a evento finito; poi si chiude da solo (si cambia in Impostazioni, <b>Comportamento 3D</b>, «Telecamera su evento: chiudi dopo»; 0 = sparisce a fine evento). Se l'evento continua e non tocchi, dopo 30 secondi si chiude e resta chiuso fino al prossimo evento. Con <b>due dita</b> (o la rotella del mouse) si ingrandisce l'immagine fino a 6 volte; con un dito la si sposta; un doppio tocco per ridurre riporta lo zoom a 1. In Live, anche in 2D, un <b>doppio tocco sulla telecamera</b> apre o chiude lo stesso riquadro con l'immagine (serve l'entità camera in «ID/entità»; si chiude da solo dopo i secondi impostati, o dopo 60 secondi se «chiudi dopo» è 0). Un <b>tocco lungo</b> sulla telecamera apre il pannello delle azioni: elenca, tra le entità dello stesso dispositivo di Home Assistant, solo il faretto, se è indicato nel campo «Faretto» della telecamera, e la sirena, se il dispositivo la ha (altre luci e i led infrarossi non sono proposti, per non spegnerli per errore). I pulsanti sono icone: lampadina gialla (accesa) o grigia (spenta) per il faretto, campanello rosso per la sirena, due cursori per «Regola…» (intensità e colore); il pulsante della sirena diventa una spunta rossa per confermare e uno stop rosso per fermarla. Il faretto si accende e si spegne con un tocco; la sirena chiede una conferma (secondo tocco entro 4 secondi) e, se suona, si ferma subito. Il doppio tocco non accende più il faretto. In ogni riquadro con l'immagine c'è in alto a destra una <b>X</b> per chiuderlo (2D e 3D): se era comparso per un rilevamento resta chiuso fino al prossimo evento. Il riquadro si può spostare dove si vuole: lo si trascina con mouse o dito (con l'immagine ingrandita si tiene premuto mezzo secondo, finché il bordo si illumina); a dimensione massima resta centrato, con in basso a destra i pulsanti del faretto e della sirena (la sirena chiede conferma) e la X, e in 3D Live sta sotto la barra in alto quando è visibile; la posizione non si ricorda. L'elenco dipende dal registro delle entità di Home Assistant: se l'utente non può leggerlo si vede solo il faretto scelto nel campo «Faretto». In Edit non c'è nulla di tutto questo.",
              "<b>Termostato e termosifone</b> (entità climate): accanto al simbolo si legge la temperatura attuale; in 3D, con la camera molto vicina, il displayino del termostato mostra la temperatura misurata e quella impostata («imp. 22°», oppure «off»), in Edit e in Live. Con doppio tocco (o doppio clic) o tenendo premuto in Live, sul termostato o sul termosifone, si apre un pannello con <b>−</b> e <b>+</b> per impostare la temperatura, con passo, minimo e massimo dell'entità; la richiesta parte pochi istanti dopo l'ultimo tocco.",
              "<b>Speaker:</b> in 2D è un altoparlante con onde. In 3D, a meno di circa 40 cm da un muro (e non appoggiato su un arredo), si attacca al muro con la parte alta verso la stanza, come il sensore di movimento; altrimenti resta steso dove lo metti. È rotondo, quindi non ha una direzione da regolare. In 3D ha la cupola rivestita di tessuto grigio chiaro e un anello luminoso alla base che si accende solo quando suona, in Live. Un doppio tocco apre la finestra dei comandi (precedente, play/pausa, successivo, volume, muto, brano in corso). Il pulsante <b>Radio</b> compare solo se in Home Assistant c'è StaRadio (il sensore <b>sensor.staradio_preferiti</b>): mostra le tue radio preferite, e un tocco sul nome la fa partire sullo speaker. Se dopo 8 secondi lo speaker non suona, l'app avvisa che quella radio non parte e puoi provarne un'altra. Senza StaRadio il pulsante non c'è e restano i comandi e il volume.",
              "<b>Hub domotico:</b> un doppio tocco esegue lo script collegato. Il led diventa verde a script eseguito, rosso se non parte o non risponde entro 8 secondi; si può chiedere conferma prima di eseguire. Sotto lo script, <b>+ Dato</b> aggiunge righe con nome e valore (per esempio <b>nome</b> = Notte): lo script le riceve come variabili, come nei Pulsanti di comando script.",
              "<b>Segnalazioni:</b> i segnali in pianta e in 3D (il «?», la batteria, l'entità non disponibile) si aprono con un <b>doppio tocco</b>, così il dito che ruota o sposta la vista partendo da un segnale non lo apre per sbaglio. In Edit basta un tocco. Il contatore <b>Segnalazioni</b> in basso e il suo elenco si aprono con un tocco solo.",
              "<b>Ultime 24 ore:</b> in Live, in 2D e in 3D, un <b>tocco lungo</b> (circa mezzo secondo) su un dispositivo collegato a un'entità apre la finestra «Ultime 24 ore» con lo storico letto da Home Assistant. Per i valori numerici (temperatura, umidità) è una linea con minimo, massimo e valore di adesso; per acceso/spento (movimento, porta, presa) sono barre colorate con il numero di cambi e il tempo in cui è stato attivo. In 3D il tocco lungo vale su tutto il corpo del dispositivo, non solo sul punto al centro; un trascinamento, invece, ruota la vista come sempre. I dati si chiedono a Home Assistant solo quando apri la finestra. Se l'entità è esclusa dallo storico (recorder) di Home Assistant, o è più nuova di 24 ore, il grafico è vuoto o più corto e lo dice. Non c'è per ripetitore, coordinatore, hub, telecamera e speaker; luci e termostati hanno il loro pannello (tocco lungo).",
              "<b>Segui eventi tra i piani:</b> quando un sensore o una porta con «Segui» scatta su un altro piano, sul pulsante di quel piano compare un puntino rosso (con il numero se gli eventi sono più di uno). Il puntino resta finché l'evento è attivo e per 20 secondi dopo, e sparisce scegliendo quel piano. Solo in Live."]),
          H2('Cambio automatico del piano in Live 2D', 'c5f'),
          P("In <b>Impostazioni generali</b>, nella sezione <b>Comportamento 2D</b>, c'è l'opzione <b>Live 2D: segui eventi tra i piani</b> (spenta di default). Se è accesa, in Live 2D la vista passa da sola al piano dove scatta un sensore o una porta con «Segui». Se hai toccato, spostato o ingrandito la pianta (o scelto un piano) da meno di 5 secondi la vista non cambia: resta il puntino rosso, che lampeggia. Ogni tuo tocco fa ripartire l'attesa. I secondi sono quelli di <b>Freeze in 2D</b> (sezione <b>Freeze (Live)</b>, di partenza 5); con il Freeze spento la vista cambia subito. A fine evento la vista resta dove è. Con l'indirizzo " + C('followfloor=1') + " (o " + C('0') + ") si decide per una singola pagina: utile sui tablet a muro.")]
    return s

def cap_url():
    s = [H1('6. Uso con indirizzo (URL)', 'c6')]
    s += [P("Aggiungendo dei <b>parametri</b> all'indirizzo della pagina si decide come si apre. È pensato soprattutto per i <b>tablet a muro</b> e per le schede della dashboard. L'indirizzo base si ottiene scrivendo, dopo l'indirizzo del tuo Home Assistant, " + C('/home3drone_app/index.html') + ". Per esempio:"),
          tree('http://IP-DI-HOME-ASSISTANT:8123/home3drone_app/index.html'),
          Spacer(1, 4),
          P("Qui " + C('IP-DI-HOME-ASSISTANT') + " e la porta (la 8123 è quella standard) sono quelli che usi tu: va bene anche un indirizzo esterno o " + C('https') + ", con o senza porta."),
          Spacer(1, 4),
          P("Il primo parametro si scrive dopo un punto interrogativo " + C('?') + ", gli altri si aggiungono con " + C('&') + ". Sono tutti facoltativi. Dentro la pagina, toccando la <b>versione</b> in alto a destra, si apre una guida con gli indirizzi pronti: toccandone uno lo copi."),
          box([P("<b>Dal menu laterale non si possono aggiungere parametri.</b> Per usarli apri l'indirizzo diretto, oppure mettilo in una scheda Pagina web della dashboard.", cell)]),
          H2('Come si apre', 'c6a'),
          table([['Parametro', 'Effetto'],
                 ['(nessuno)', 'Si apre in Live: usi la casa.'],
                 ['edit', 'Si apre subito in Edit: modifichi la pianta.'],
                 ['live', 'Vista senza modifica: niente strumenti né pulsante Edit. Obbligatorio per i tablet.'],
                 ['plan=NOME', "Apre la pianta NOME (per esempio " + C('?plan=Villa') + "), senza cambiare l'ultima usata. Senza questo parametro si apre l'ultima usata, e se non c'è quella predefinita (vedi predefinita.txt)."],
                 ['view=2d | 3d', 'Come si apre: pianta 2D o vista 3D.'],
                 ['floor=N', 'Quali piani mostrare, con i numeri del menu (0 piano terra, 1 primo, -1 seminterrato). Un piano: ' + C('floor=1') + '; più piani: ' + C('floor=0,2') + '; un intervallo: ' + C('floor=0..2') + ' (anche ' + C('..2') + ' o ' + C('1..') + '). Senza: tutti i piani in 3D, il piano terra in 2D. In 2D si vede solo il primo indicato.']], [38*mm, 132*mm], mono_first=True),
          H2('Vista 3D e tablet', 'c6b'),
          table([['Parametro', 'Effetto'],
                 ['explode=200', 'In 3D, se i piani mostrati sono più di uno, li distanzia di tanti cm (vista esplosa).'],
                 ['return=120', 'Secondi senza tocchi dopo i quali torna alla vista iniziale.'],
                 ['buttons', 'Mostra i pulsanti della vista 3D.'],
                 ['demo=1', 'Parte da sola la modalità demo (giro attorno alla casa, solo Live 3D). Si esce toccando DEMO in basso.'],
                 ['furniture=0 | 1 | 2', 'Come si vedono gli arredi in 3D: 0 spenti, 1 solo neon (contorni), 2 pieni. Prevale sull\'impostazione salvata, solo per quella pagina.'],
                 ['furnshadows=0 | 1', 'Se gli arredi proiettano la propria ombra (1) oppure no (0). Accetta anche no, off, false.'],
                 ['weather=off | light | full', 'Effetto del meteo in 3D (anche con i numeri 0, 1, 2).'],
                 ['clockstyle=classic | neon | amber | dark | auto', 'Lo stile dell\'ora in 3D (anche con i numeri da 0 a 4).'],
                 ['Genera indirizzo…', 'Voce del menu Impostazioni, sotto Istruzioni e aggiornamenti (in 2D e in 3D): costruisce l\'indirizzo con la vista di adesso, la pianta e il modo di apertura (tablet a muro, Live, Edit). Si scelgono le voci da scrivere e si copia. Il token non viene scritto.'],
                 ['temperature=1 | 0', 'La temperatura esterna scritta sul cielo della vista 3D, accanto all\'ora o da sola (1 = accesa, 0 = spenta).'],
                 ['clock=off | time | date', 'L\'ora scritta sul cielo della vista 3D: <b>time</b> = solo l\'ora, <b>date</b> = ora e data (anche con i numeri 0, 1, 2).'],
                 ['roof=hidden | visible | transparent', 'Come si vede il tetto in 3D (anche con i numeri 0, 1, 2).'],
                 ['floors=all | upto | only | exploded', 'Modo di mostrare i piani in 3D, gli stessi del menu dei piani: <b>all</b> = tutti i piani; <b>only</b> = solo il piano scelto (quello selezionato con i pulsanti dei piani); <b>upto</b> = dal piano più basso fino al piano scelto, quelli sopra restano nascosti; <b>exploded</b> = tutti i piani distanziati (la distanza si indica con ' + C('explode=') + ', in cm). Se scrivi anche ' + C('floor=') + ', i piani mostrati sono solo quelli indicati lì: ' + C('esplosa') + ' li distanzia, mentre all, only e upto non cambiano nulla. Senza questo parametro: tutti in 3D.'],
                 ['reallight=0 | 1', 'Luce reale in 3D: 1 la luce segue il sole e l\'ora vera (di sera è buio), 0 luce neutra e chiara. Come l\'interruttore «Luce reale» del menu 3D, solo per quella pagina.'],
                 ['autobar=0', 'In Live 3D spegne la barra automatica: la barra in alto resta sempre visibile (con 1 si riaccende). Solo per quella pagina.'],
                 ['notte, cielo, pavimenti, muri, contorni, terreno, blocco, barra =0 | 1', 'Accendono (1) o spengono (0) l\'interruttore omonimo del menu 3D (Modalità notte, Cielo, Pavimenti, Muri trasparenti, Contorni, Terreno trasparente, Blocco di terra, Barra del tempo). Accettano anche no, off, false. Valgono solo per quella pagina e prevalgono su quanto salvato.']], [38*mm, 132*mm], mono_first=True),
          H2('Vista 2D', 'c6c'),
          table([['Parametro', 'Effetto'],
                 ['stars=0 | 1', 'Spegne (0) o accende (1) le stelle del cielo notturno in 3D (serve il pulsante Cielo acceso). Prevale sull\'impostazione salvata.'],
                 ['followfloor=1', 'In Live 2D il piano cambia da solo quando un sensore o una porta con «Segui» scatta su un altro piano (0 = no). Vale per quella pagina e prevale sull\'impostazione salvata.'],
                 ['names=0', 'Nasconde i nomi delle stanze in 2D (1 = li mostra). Vale per quella pagina e prevale sull\'impostazione salvata.']], [38*mm, 132*mm], mono_first=True),
          H2('Pulsanti e comandi', 'c6h'),
          table([['Parametro', 'Effetto'],
                 ['autocontrols=0 | 1', 'In Live (2D e 3D) i pulsanti dei piani, i Comandi e il nome della pianta partono nascosti e compaiono al tocco o al movimento del mouse; dopo 10 secondi senza toccare si nascondono. Con ' + C('autocontrols=0') + ' restano sempre visibili. Vince sull\'impostazione «Live: pulsanti che compaiono al tocco», solo per quella pagina.'],
                 ['controlspos=auto | left | right | bottom | bottomright | bottomleft', 'Dove stanno i pulsanti di Comando script. Vince sulla posizione scelta nella pianta, solo per quella pagina. Con auto: a destra se la finestra è larga, sotto se è alta.']], [38*mm, 132*mm], mono_first=True),
          H2('Telecamera che segue i sensori («Segui in 3D»)', 'c6d'),
          table([['Parametro', 'Effetto'],
                 ['follow=0', 'Spegne la telecamera che segue i sensori (vale anche senza live; con follow=1 la riaccendi). Senza il parametro, vale l\'ultima scelta fatta col pulsante «Segui eventi» su quel dispositivo.'],
                 ['flightdist=800', 'Distanza finale del volo, in cm, per i dispositivi senza un valore proprio (se manca si calcola dalla stanza).'],
                 ['flightexplode=1000', 'Massimo di cm di cui si distanziano i piani durante il volo, calcolato quanto basta per vedere il piano interessato (0 = nessuna esplosione).'],
                 ['dwell=15', 'Sosta minima: secondi in cui la camera resta ferma sul sensore dopo l\'arrivo; vale solo se nel menu Drone 3D non hai scritto un valore tuo in «Sosta minima».'],
                 ['dwellmax=600', 'Per le telecamere, secondi massimi di permanenza finché il rilevamento è attivo.'],
                 ['dwelldevices=120', 'Per porte e sensori, secondi massimi di permanenza finché sono ancora aperti o attivi; vale solo se in «Sosta massima porte e sensori» non hai scritto un valore tuo.'],
                 ['pause=20', 'Secondi minimi tra due eventi dello stesso sensore.'],
                 ['camsize=25', 'Larghezza del riquadro delle telecamere in allarme, in % della vista 3D (da 10 a 90).'],
                 ['camsizeflight=50', 'Larghezza del riquadro mentre il volo è su quella telecamera, in %.']], [38*mm, 132*mm], mono_first=True),
          H2('Drone che orbita', 'c6e'),
          table([['Parametro', 'Effetto'],
                 ['drone=20', 'Il drone orbita attorno alla casa dopo 20 secondi senza interazione (0 lo spegne). Si imposta anche da Impostazioni generali, Drone.'],
                 ['droneheight=6', 'Altezza del drone in metri (minimo 1).'],
                 ['dronedistance=15', 'Distanza dal centro della casa in metri (se manca, è automatica).'],
                 ['dronetime=60', 'Secondi per una oscillazione completa.'],
                 ['dronearc=160', 'Ampiezza del giro in gradi.']], [38*mm, 132*mm], mono_first=True),
          H2('Esempi pronti', 'c6f'),
          table([['Per', 'Indirizzo (da aggiungere a ' + C('.../home3drone_app/index.html') + ')'],
                 ['Tablet: tutta la casa in 3D', C('?live&view=3d&return=120')],
                 ['Tablet: solo il primo piano in 3D', C('?live&view=3d&floor=1&return=120')],
                 ['Tablet: piani 0 e 2 in 3D', C('?live&view=3d&floor=0,2')],
                 ['Tablet: piani da 0 a 2, esplosi', C('?live&view=3d&floor=0..2&explode=200')],
                 ['Tablet: pianta del piano terra', C('?live&view=2d&floor=0&return=120')],
                 ['Tablet: pianta di una pianta precisa', C('?live&view=2d&plan=Villa&followfloor=1')],
                 ['Aprire la pianta Villa in modifica', C('?edit&plan=Villa')]], [62*mm, 108*mm]),
          H2('Più tablet, piante e viste diverse', 'c6g'),
          P("Tutti i tablet possono usare <b>la stessa istanza</b> di Home Assistant, ognuno con la sua pianta e la sua vista: basta un indirizzo diverso per ciascuno. Il server tiene insieme tutte le piante e ogni pagina legge la sua."),
          table([['Tablet', 'Indirizzo (da aggiungere a ' + C('.../home3drone_app/index.html') + ')'],
                 ['Ingresso: pianta del piano terra', C('?live&view=2d&plan=Casa&floor=0&return=120')],
                 ['Cucina: 3D del primo piano', C('?live&view=3d&plan=Casa&floor=1')],
                 ['Seconda casa: tutta in 3D', C('?live&view=3d&plan=Villa')]], [62*mm, 108*mm]),
          *B(["<b>Usa sempre «live»</b> sui tablet: non salvano nulla e non c'è il rischio di modificare per sbaglio. Due dispositivi in Edit sulla <i>stessa</i> pianta si sovrascrivono: vince l'ultimo salvataggio. Piante diverse non si disturbano.",
              "<b>Dopo una modifica</b> fatta dal PC, ricarica i tablet che mostrano quella pianta per vedere il cambiamento.",
              "Con il collegamento da fuori (token) funziona allo stesso modo: ogni tablet legge la pianta indicata nell'indirizzo."]),
          P("Se dopo aver sostituito il file il numero di versione non cambia, apri la pagina con un parametro " + C('?v=') + " nuovo per saltare la memoria del browser.", sm)]
    return s

def cap_piante():
    s = [H1('7. Piante multiple e dati', 'c7')]
    s += [P("Puoi tenere più piante (per esempio la casa, la villa al mare, una prova) e passare da una all'altra. Si lavora su <b>una sola alla volta</b>: quando rientri si riapre l'ultima usata."),
          H2('Il menu Piante', 'c7a'),
          P("In <b>Impostazioni generali</b> la voce <b>Piante</b> apre l'elenco a scomparsa. Per ogni pianta puoi:"),
          *B(["<b>Aprirla</b> toccando il nome (la pianta aperta è evidenziata). Si resta nella vista che avevi: Live o Edit, 2D o 3D.",
              "<b>Rinominarla</b> e <b>duplicarla</b>.",
              "<b>Eliminarla</b>: la riga diventa rossa e chiede conferma. Il file non si cancella, diventa " + C('CANC_pianta_NOME.json') + " (vedi " + L('c3a', 'I file delle piante') + ").",
              "<b>Crearne una nuova</b>, vuota."]),
          P("Tutte le piante si possono rinominare, anche la prima; non si eliminano solo la pianta <b>aperta</b> e quella <b>predefinita</b>. In una nuova installazione la prima pianta si chiama <b>Casa Mia</b>. Rinominare una pianta cambia anche il nome del suo file in " + C('config/home3drone/') + "."),
          P("Il nome può avere lettere, numeri, spazi, trattino e trattino basso, al massimo 40 caratteri (gli altri segni vengono tolti). <b>L'elenco delle piante funziona dentro Home Assistant</b> (menu laterale o scheda della dashboard): se apri la pagina da fuori con il collegamento a token, il menu mostra solo l'avviso «Più piante funzionano dentro Home Assistant»; da fuori puoi scegliere la pianta con " + C('plan=NOME') + " (capitolo " + L('c6', '6') + ")."),
          P("Accanto a ogni pianta c'è una <b>stella</b>: piena sulla pianta predefinita (quella che si apre quando non ne scegli una), vuota sulle altre. Toccando la stella vuota quella pianta diventa la predefinita: cambia solo il nome scritto in " + C('predefinita.txt') + ", nessun file viene rinominato, e la pianta aperta resta com'è. La vecchia predefinita diventa una pianta come le altre e si può eliminare (resta un file di sicurezza CANC_…). Serve l'integrazione aggiornata e il riavvio di Home Assistant."),
          H2('Il nome sullo schermo', 'c7b'),
          P("Se hai più di una pianta, il nome di quella aperta compare in alto a sinistra, con il colore evidenziato. Toccandolo si apre l'elenco rapido per cambiare pianta al volo. Dal menu delle impostazioni si gestisce tutto il resto."),
          H2('Aggiungere un file a mano', 'c7c'),
          P("Un file chiamato " + C('pianta_NOME.json') + ", messo in " + C('config/home3drone/') + ", compare nell'elenco delle piante. Vale anche per un file che contiene direttamente la pianta, senza altro."),
          H2('Dati grezzi della pianta', 'c7d'),
          P("In <b>Impostazioni generali, Dati grezzi della pianta</b> si vede il contenuto (JSON) della pianta aperta. Da lì puoi <b>Copiare</b> il testo, <b>Salvare su file</b>, <b>Aprire un file</b>, <b>Applicare e salvare</b> un testo incollato e <b>Svuotare tutto</b>. È il modo più semplice per fare una copia di sicurezza o per spostare una pianta su un altro Home Assistant."),
          P("Il testo ha sempre la stessa forma, <b>{\"ts\": …, \"s\": {…}}</b>: <b>s</b> è la pianta e <b>ts</b> l'orario dell'ultima modifica. È la stessa forma dei file <b>pianta_*.json</b> in <b>config/home3drone</b>, quindi puoi incollare qui anche il contenuto di uno di quei file (per esempio un backup). Un testo con un'altra forma viene rifiutato. I messaggi sono a colori: <b>verde</b> se il testo o il file è stato letto bene, <b>rosso</b> se c'è un errore. Con <b>Aprire un file</b> il controllo avviene subito, prima di <b>Applicare e salvare</b>."),
          box([P("<b>Attenzione a «Svuotare tutto» e «Applica e salva»:</b> sostituiscono la pianta aperta. Prima di provarli salva una copia su file. Importa solo piante di cui ti fidi: per sicurezza l'app ripulisce ogni pianta che entra (colori non validi tolti, simboli &lt; &gt; e virgolette nei nomi resi innocui).", cell)], 'warn')]
    return s

def cap_3d():
    s = [H1('8. Vista 3D, drone e demo', 'c8')]
    s += [P("In 3D la casa si vede con i piani, il tetto, il terreno e il cielo. Il pulsante in alto a destra della vista 3D apre il menu delle opzioni:"),
          table([['Opzione', 'Che cosa fa'],
                 ['Vista dall\'alto', 'Porta la camera sopra la pianta; premuta di nuovo torna alla vista inclinata.'],
                 ['Modalità notte, Cielo, Barra del tempo', 'Giorno e notte, cielo (di notte con le stelle principali, nella posizione vera) e la barra per scegliere data e ora (con avvio, arresto e velocità).'],
                 ['Finestre piccole', 'In una finestra bassa (per esempio la scheda iframe di Home Assistant) i pulsanti dei piani si riducono fino a 30 px e, se sono troppi, scorrono; salgono quando la barra automatica si nasconde. L\'etichetta delle segnalazioni diventa «⚠ N» e si sposta accanto ai pulsanti dei piani; se ci sono anche i pulsanti di comando in basso, sta alla loro stessa altezza e di fianco, senza sovrapporsi.'],
                 ['Barra automatica', 'Solo in Live 3D (acceso di partenza): dopo 10 secondi senza toccare lo schermo la barra in alto si dissolve e la vista 3D diventa più grande; un tocco o il mouse la riportano. Non sparisce con un menu aperto. Nell\'indirizzo: autobar=0 per spegnerla.'],
                 ['Luce reale', 'Spenta (di partenza), in Live la luce è sempre neutra e chiara, anche di sera; accesa, segue il sole e l\'ora vera. Compare solo se il Sito ha latitudine e longitudine. In Edit la luce è sempre neutra.'],
                 ['Tetto', 'A ogni tocco cambia: trasparente, visibile, nascosto.'],
                 ['Piani (se hai più piani)', 'Tutti i piani, Solo il piano scelto, Fino al piano scelto, Vista esplosa. In vista esplosa compare <b>Distanza piani</b> per distanziarli.'],
                 ['Pavimenti, Muri trasparenti, Contorni', 'Come si disegnano pavimenti, muri e linee di contorno.'],
                 ['Terreno trasparente, Blocco di terra', 'Servono solo se c\'è un piano sotto il suolo (quota negativa). Il terreno è parte del Cielo: senza Cielo acceso non si vede. Terreno trasparente: il suolo diventa trasparente e i piani interrati si vedono interi. Blocco di terra: la massa di terra attorno ai piani interrati. Se guardi un solo piano interrato (Fino al piano scelto o Solo il piano scelto, in Live e in Edit) il terreno è trasparente comunque; con Tutti e con la vista esplosa decide l\'interruttore.'],
                 ['Nomi stanze, Temperature, Brano in riproduzione', 'Le scritte dei nomi delle stanze in 3D. Sotto il nome compaiono la temperatura della stanza e il brano in riproduzione; ognuno ha il suo interruttore. Come nel menu 2D, ma indipendenti.'],
                 ['Orologio', 'Scrive l\'ora sul cielo della vista 3D. A ogni tocco cambia: <b>spento</b>, <b>ora</b>, <b>ora e data</b>. Con la camera bassa, quando il cielo è in vista, la scritta è grande; guardando dall\'alto diventa piccola per non coprire la casa. Non si vede con le viste Zigbee («Struttura + Zigbee» e «Solo Zigbee»). Mostra l\'ora vera; se in Edit muovi la barra del sole mostra l\'ora simulata. Si ricorda sul dispositivo e si può salvare con «Imposta come aspetto della pianta».'],
                 ['Temperatura', 'Scrive la temperatura esterna sul cielo della vista 3D: a ogni tocco passa da <b>spenta</b> ad <b>accesa</b>. Compare a destra dell\'ora, più piccola, oppure da sola se l\'orologio è spento. Il valore è quello della <b>stazione meteo</b> disegnata in pianta; se non c\'è, o non risponde, quello dell\'entità <b>weather</b> scelta nelle impostazioni del meteo. Il dato viene da Home Assistant, quindi si vede in Live; in Edit la scritta «--°» mostra solo dove va. Si ricorda sul dispositivo e si salva con «Imposta come aspetto della pianta».'],
                 ['Stile orologio', 'Una riga di cinque pallini sotto «Orologio» e «Temperatura», solo se uno dei due è acceso: tocca quello che vuoi, in ordine <b>classico</b> (bianco), <b>neon</b> (azzurro luminoso), <b>ambra</b> (giallo-arancio), <b>scuro</b> (per i cieli chiari) e <b>automatico</b> (scuro di giorno, chiaro di notte). Posizione e grandezza restano automatiche. Si ricorda sul dispositivo e si salva con «Imposta come aspetto della pianta».'],
                 ['Arredi, Stile arredi, Ombre arredi', 'Arredi pieni o spenti; stile pieno o solo neon (contorni); ombre degli arredi.'],
                 ['Meteo', 'A ogni tocco: spento, leggero, pieno. Dal menu si sceglie l\'entità meteo di Home Assistant, e una casella di prova (Sereno, Pioggia, Neve, Temporale…) mostra l\'effetto senza aspettare il tempo vero. Pioggia, neve e grandine cadono sopra la casa, entro l\'ingombro dei muri più un margine del 40% (almeno 3 m per lato), dal suolo a 40 m. Da lontano i puntini diventano più piccoli e trasparenti, ma restano sopra la casa.'],
                 ['Segui eventi', 'La telecamera vola verso i sensori che scattano (vedi «Segui allarme: i tempi» più sotto).'],
                 ['Demo Luci on/off', 'Solo in Edit: accende o spegne tutte le luci per provare l\'effetto.'],
                 ['Imposta / Ripristina aspetto della pianta', "Imposta (solo in Edit) salva l'aspetto attuale (giorno e notte, cielo, tetto, arredi, meteo, distanza dei piani) nella pianta aperta; Ripristina torna a quello salvato (vedi sotto)."]], [58*mm, 112*mm]),
          H2("L'aspetto della pianta", 'c8d'),
          P("L'<b>aspetto</b> è l'insieme delle opzioni che decidono come appare la pianta in 3D (giorno e notte, cielo, tetto, arredi, meteo, distanza dei piani). Ha tre livelli, dal più debole al più forte:"),
          *B(["<b>Aspetto della pianta.</b> In Edit, con <b>Imposta come aspetto della pianta</b>, si salva dentro la pianta aperta e vale per tutti i dispositivi che la aprono. Ogni pianta ha il suo.",
              "<b>Ritocchi del dispositivo.</b> Quello che cambi da un dispositivo resta su quel dispositivo, <b>per ogni pianta</b> e separatamente per Live ed Edit: cambiando pianta ritrovi i ritocchi di quella pianta, oppure il suo aspetto. <b>Ripristina aspetto della pianta</b> li cancella per la pianta aperta.",
              "<b>Indirizzo.</b> I parametri come " + C('furniture=2') + " o " + C('weather=off') + " prevalgono su tutto, solo per quella schermata (vedi " + L('c6b', 'Vista 3D e tablet') + ")."]),
          box([P("<b>In Live non si scrive.</b> Chi guarda la pianta in Live, anche un tablet con la pagina rimasta aperta, non la salva né la rimanda a Home Assistant: i ritocchi del dispositivo restano sul dispositivo. Solo l'Edit scrive la pianta, e l'aspetto della pianta si salva solo con il pulsante in Edit.", cell)], 'info'),
          H2('Segui allarme: i tempi', 'c8c'),
          P("Quando un sensore, una porta o una telecamera con «Segui in 3D» scatta, la camera <b>1</b> vola sull'evento, <b>2</b> resta ferma almeno la sosta minima, <b>3</b> se il dispositivo è ancora attivo resta ancora, fino alla sosta massima, <b>4</b> torna alla vista di prima. I tempi si impostano nel menu del drone (<b>Impostazioni generali, Drone</b>), gruppo <b>Segui allarme</b>. I valori predefiniti sono già scritti nei campi; se ne svuoti uno vale il predefinito, che compare in grigio chiaro."),
          table([['Campo', 'Predefinito', 'Che cosa regola'],
                 ['1 · Volo', '5 s', 'Il tempo per arrivare sul dispositivo.'],
                 ['2 · Sosta minima', '15 s', "Quanto resta ferma, contato dall'arrivo. Vale per tutti i dispositivi, anche se la porta si richiude subito."],
                 ['3 · Sosta massima porte e sensori', '120 s', 'Se la porta è ancora aperta o il sensore ancora attivo a fine sosta minima, la camera resta, fino a questo limite.'],
                 ['3 · Sosta massima telecamere', '600 s', 'Come sopra, per le telecamere con rilevamento attivo.'],
                 ['4 · Ritorno', '3 s', 'Il tempo per tornare alla vista di prima.']], [60*mm, 24*mm, 86*mm]),
          P("Se lo stesso dispositivo scatta di nuovo entro 20 secondi (parametro " + C('pausa') + ") il secondo evento viene ignorato. Gli stessi tempi si possono imporre da indirizzo (vedi " + L('c6d', 'Telecamera che segue i sensori') + ")."),
          H2('Drone: orbita e missione', 'c8a'),
          P("Nel menu <b>Impostazioni generali, Drone</b> (solo Live 3D) ci sono due modi. <b>Orbita automatica</b>: spunta «Orbita automatica quando non si interagisce» (di partenza è spenta) e il drone gira attorno alla casa dopo i secondi di «Parte dopo» (20 s di partenza) senza tocchi. Si regolano altezza (minimo 1 m), distanza dal centro (vuoto = automatica), tempo di un'oscillazione e ampiezza dell'arco; il pulsante <b>Prova</b> la fa partire subito. I valori si possono anche imporre da indirizzo (vedi " + L('c6e', 'Drone che orbita') + ")."),
          P("<b>Missione con POI</b>: con almeno due POI (punti di vista) il drone vola da uno all'altro al posto dell'orbita. Ti sposti in 3D e premi <b>Aggiungi POI qui</b>; per ogni POI ci sono <b>Vai</b>, <b>Aggiorna qui</b>, le frecce per cambiare l'ordine, la X per eliminarlo e una sosta propria. Si imposta la velocità in m/s (vuota: valgono i secondi per volare da un POI al successivo) e la sosta su ogni POI. Se il punto di vista di un POI è dentro una stanza disegnata, il drone entra dalla porta o finestra esterna più vicina; volando aggira i muri. <b>Prova missione</b> la fa partire dal POI 1 senza aspettare Live e si ferma con un tocco."),
          H2('Demo e tour', 'c8b'),
          P("Toccando la <b>versione</b> in alto a destra si apre la guida (dopo un aggiornamento si apre prima l'elenco delle novità: toccala di nuovo), con un menu <b>Avvia una demo o un tour</b>:"),
          *B(["<b>Demo: volo drone (dati simulati):</b> giro attorno alla casa con valori simulati.",
              "<b>Demo: tour a piedi (dati simulati):</b> visita la casa con valori simulati.",
              "<b>Tour a piedi (dati reali):</b> visita la casa con i valori veri di Home Assistant."]),
          P("Si ferma dallo stesso menu."),
          H2('Preparare la pianta per il tour', 'c8t'),
          P("Il tour è lo stesso per la demo e per i dati reali. Perché parta e faccia un bel giro la pianta deve avere queste cose:"),
          *B(["<b>Ingresso:</b> una porta impostata come «Portoncino» su un muro esterno, con una stanza normale disegnata fino al muro da una sola parte (dentro). Le stanze segnate come area, portico, balcone o piscina non contano. Senza un ingresso valido compare il messaggio «Nessun portoncino…».",
              "<b>Più portoncini:</b> vale quello con la spunta «Ingresso del Tour in casa»; se nessuno ce l'ha, il tour ne sceglie uno da solo (non si può dire quale), quindi conviene spuntarlo. Si guardano prima i piani più bassi.",
              "<b>Partenza:</b> il tour parte da 10 m fuori dal cancello con la spunta «Partenza del Tour in casa»; senza spunta usa il cancello più vicino che sia ad almeno 4 m dalla porta. Senza cancelli parte a 10 m davanti alla porta.",
              "<b>Ostacoli all'esterno:</b> auto, batteria, alberi (il tronco), cespugli e pali vengono aggirati se c'è spazio di lato.",
              "<b>Scavalcamento:</b> se un ostacolo sbarra del tutto il passaggio, o un cancello è chiuso, il tour sale sopra e ridiscende, rallentando e abbassando un poco lo sguardo. Nel tour demo il cancello si apre da solo; nel tour con dati reali non comanda mai i dispositivi veri, quindi un cancello chiuso viene scavalcato.",
              "<b>Giro in casa:</b> visita le stanze con almeno un elemento (arredi, dispositivi, finestre) passando dalle porte, sale dalle scale ai piani di sopra ed esce dalla porta verso l'esterno più comoda."])]
    s += [H2('Rete Zigbee (ZHA e Zigbee2MQTT)', 'c8z'),
          P("Il pulsante con la rete Zigbee compare quando Home Assistant ha ZHA oppure Zigbee2MQTT (l'app riconosce da sola quale usi). <b>Un tocco</b> accende o spegne la rete (il pulsante è colorato quando è accesa); <b>due tocchi</b> aprono il menu con le opzioni, anche a rete spenta. Il singolo tocco parte un quarto di secondo dopo, il tempo di capire se ne arriva un secondo."),
          *B(["<b>Struttura + Zigbee:</b> muri e aperture restano pieni, tutto il resto (stanze, arredi, luci, piscina) si nasconde.",
              "<b>Solo Zigbee:</b> nasconde anche la struttura; restano i nodi, le loro porte e finestre (solo l'infisso) e la rete. Gli arredi 3D si spengono (tornano come erano uscendo), non ci sono più i nomi delle stanze né gli effetti dei sensori (onde, pulsazioni, aree di presenza, coni delle telecamere, onde degli speaker). Sono sospesi l'inseguimento eventi della camera-drone e i pallini di evento sui piani; le segnalazioni di batteria bassa e «non disponibile» restano, ma solo per i dispositivi Zigbee; gli altri dispositivi (telecamere comprese) non rispondono al tocco e l'orologio 3D si nasconde. Lo stesso vale con «Struttura + Zigbee».",
              "<b>Animazione live (sperimentale):</b> quando un nodo cambia stato si illumina per 3 secondi con il percorso fino al coordinator. Una seconda casella la estende agli aggiornamenti di valore (spesso frequenti: temperatura, potenza); una terza, «Scurisci il resto della rete», scurisce un poco i collegamenti e i nodi che non fanno parte del percorso acceso. Se il percorso passa da un nodo non inserito in nessuna pianta, il tratto è tratteggiato e compare l'avviso arancione «Manca in pianta: nome».",
              "<b>Cerca nella rete Zigbee:</b> con la rete accesa compare una finestra (riducibile con il «–»): in 2D in alto al centro, sotto la barra dei menu; in 3D in basso al centro con il campo «Nome o entità». I nodi trovati, per nome, modello, IEEE, entità o nome sulla pianta, hanno un anello magenta con una piccola lente, in 2D e in 3D; sotto il campo l'elenco dei trovati con il piano, e in 2D un tocco porta su quel piano e lo centra. La ricerca non si ricorda: si azzera chiudendo l'app.",
              "<b>Nodi e collegamenti:</b> in fondo al menu c'è la legenda dei colori (LQI: da 150 in su ottimo, 80–149 buono, 30–79 debole, sotto 30 critico) e l'elenco dei nodi Zigbee, «solo da inserire sulla pianta» oppure tutti, con le entità di ciascuno e, a parte, le entità clima che non appartengono alla rete (per esempio Tuya: la mappa legge ZHA e Zigbee2MQTT). Toccando una linea della rete si apre la finestra con LQI e dettagli dei due dispositivi."]),
          P("<b>Ripetitore Zigbee:</b> tra i dispositivi (sezione «Altro») c'è anche il «Ripetitore Zigbee», per esempio quelli IKEA. Si posiziona liberamente, anche in altezza. Non ha comandi: nel 3D è un piccolo modulo bianco con una spia, <b>verde</b> se il suo nodo Zigbee è online, <b>rossa</b> se è offline, <b>grigia</b> se non è collegato a un nodo; in 2D ha il simbolo a maglia della rete Zigbee. Per collegarlo scegli un'entità del ripetitore nel pannello (update, button o sensor) oppure usa «Collega a nodo Zigbee…»."),
          P("<b>Coordinatore Zigbee:</b> stessa sezione «Altro». Rappresenta la chiavetta o la scatola che fa da coordinatore (per esempio Sonoff o SMLIGHT): scatola con antenna e spia, posizionabile anche in altezza, senza comandi. Nel pannello non c'è il campo ID/entità: usa «Collega a nodo Zigbee…» e scegli il nodo «coordinator». Se anche l'Hub è collegato allo stesso nodo, le linee della rete partono da entrambi."),
          H2('Che cosa è in tempo reale e che cosa è una stima', 'c8zr'),
          table([['Dato', 'Com\'è'],
                 ['Stati dei sensori (acceso/spento, movimento, valori)', '<b>Tempo reale.</b> Arrivano da Home Assistant al momento del cambio; l\'animazione li controlla ogni mezzo secondo (ritardo massimo circa 0,5 s). Il ritardo vero dipende dal dispositivo: molti sensori a batteria comunicano solo quando cambia qualcosa o a intervalli lunghi.'],
                 ['Collegamenti, LQI e padre dei nodi (Zigbee2MQTT)', '<b>Fotografia, solo a richiesta.</b> Sono quelli dell\'ultima scansione, che parte solo premendo «Aggiorna mappa»; non si aggiornano da soli. Nodi e stato online/offline si rileggono circa ogni 60 secondi.'],
                 ['Segnale del dispositivo (Zigbee2MQTT)', '<b>Tempo reale, ma solo quando il dispositivo parla.</b> La scheda mostra «LQI n (ricevuto … fa)», preso dal campo linkquality (da 0 a 255) dell\'ultimo messaggio che il dispositivo ha mandato a Zigbee2MQTT. Un sensore a batteria che comunica di rado resta senza valore finch\xe9 non manda un messaggio. Zigbee2MQTT non invia l\'RSSI in dBm: c\'\xe8 solo l\'LQI.'],
                 ['Collegamenti, LQI e padre dei nodi (ZHA)', '<b>Fotografia.</b> Letti da ZHA circa ogni 60 secondi; ZHA stessa aggiorna le tabelle dei vicini lentamente. La forza dei collegamenti non è «live».'],
                 ['Segnale «LQI 0 · RSSI −100 dBm (non misurato)»', '<b>Non affidabile.</b> Sono i valori salvati da ZHA, non quelli del collegamento: nel registro dettagliato gli stessi pacchetti avevano LQI tra 16 e 92. <b>Che cosa fare:</b> abilita in Home Assistant le entità LQI e RSSI del dispositivo (di solito disattivate); su un telecomando IKEA, dopo averlo fatto, sono comparsi i valori veri. È un\'osservazione su un solo dispositivo. Conta solo un valore diverso da 0 e −100.'],
                 ['Percorso illuminato dall\'animazione', '<b>Stima.</b> ZHA non dice la strada reale di un messaggio: Home3Drone usa il padre del sensore e poi il minor numero di salti sui collegamenti noti. Il messaggio vero può aver preso un altro ripetitore.']], [62*mm, 108*mm]),
          H2('Zigbee2MQTT: «Aggiorna mappa»', 'c8zm'),
          P("Con Zigbee2MQTT il menu Zigbee ha in più una sezione con il pulsante <b>Aggiorna mappa</b> (con ZHA non serve e non compare). Le tabelle dei vicini non sono già pronte in Home Assistant: bisogna chiedere a Zigbee2MQTT una scansione della rete, e solo allora si vedono i collegamenti con l'LQI. Finché non la premi, i nodi compaiono ma le linee no. La sezione porta la dicitura <b>sperimentale</b>: è stata provata solo su un impianto di prova."),
          *B(["<b>Tempi:</b> da pochi secondi a qualche minuto; i dispositivi spenti o scomparsi la rallentano. Mentre va, il pulsante dice «Scansione in corso»; se Zigbee2MQTT non risponde entro 5 minuti compare un avviso.",
              "<b>Carico:</b> la scansione interroga i router uno alla volta e carica un po' la rete: falla quando serve (dopo aver spostato un router o aggiunto un dispositivo), non di continuo.",
              "<b>Fotografia:</b> non si ripete da sola; sotto il pulsante c'è l'ora dell'ultima scansione. È ricordata solo su quel browser: un tablet o un altro PC devono fare la propria.",
              "<b>Dispositivi a batteria:</b> sensori e telecomandi che dormono spesso non compaiono nei collegamenti (li vede solo il router che li ha come figli) e possono restare senza padre. I dispositivi offline non disegnano collegamenti.",
              "<b>Requisiti:</b> integrazione MQTT di Home Assistant con Zigbee2MQTT collegato e un utente amministratore. L'app usa il prefisso standard «zigbee2mqtt» degli argomenti MQTT."])]
    s += [H2('Prestazioni e dispositivi lenti', 'c8p'),
          P("Home3Drone si adatta da solo ai dispositivi lenti, senza impostazioni: il disegno 3D parte una sola volta per fotogramma; le ombre si ridisegnano solo quando cambiano scena, luci o vista (e al massimo ogni 0,9 secondi per gli oggetti animati); le scritte dietro le strutture si ricalcolano più di rado se costano molto; gli aggiornamenti Live aspettano mentre muovi la vista (al massimo 5 secondi) e, dopo un aggiornamento costoso, si distanziano; i piccoli pezzi fermi di dispositivi e arredi si fondono in blocchi, con meno chiamate di disegno."),
          P("Per misurare, tocca la versione in alto a destra e nella guida premi <b>Diagnostica sviluppatore</b> (dati tecnici, non serve all'uso normale). Il rapporto mostra dispositivo, scena (oggetti, chiamate di disegno, shader, unione dei pezzi), tempi di ricostruzione e disegno, i tempi dell'ultimo passaggio da 2D a 3D e le attività che hanno bloccato il browser nell'ultimo minuto. <b>Misura in uso</b> muove la vista da sola (rotazione, zoom, spostamento) e dà i fotogrammi al secondo per gesto; <b>Dove va il tempo</b> elenca quanto costa ogni funzione in un fotogramma; <b>Copia</b> copia il rapporto."),
          P("Il primo ingresso in 3D è il più lento (compilazione degli shader e carico delle texture, anche alcuni secondi su un tablet vecchio): compare un avviso; i passaggi successivi sono molto più rapidi. Per confronti, aggiungendo <b>?d3=nomerge</b> all'indirizzo si disattiva l'unione dei pezzi, con <b>?d3=shauto</b> le ombre tornano a ridisegnarsi a ogni fotogramma.")]
    return s

def cap_impo():
    s = [H1('9. Impostazioni generali', 'c9')]
    s += [P("Si aprono dall'ingranaggio in alto, in Edit. Le voci sono divise in gruppi con intestazione colorata: <b>Pianta</b> (verde), <b>Aspetto</b> (arancio), <b>Comportamento 3D</b> (viola), <b>Comportamento 2D</b> (verde acqua), <b>Freeze (Live)</b> (blu), <b>Home Assistant</b> (azzurro) e <b>Aiuto</b> (grigio). I <b>Dati grezzi della pianta</b> si trovano subito sotto <b>Piante</b>."),
          table([['Voce', 'A che cosa serve'],
                 ['Piante', 'Elenco, nuova, rinomina, duplica, elimina (vedi ' + L('c7a', 'capitolo 7') + ').'],
                 ['Dati grezzi della pianta', 'Copia, salva, apri e applica il contenuto della pianta (vedi ' + L('c7d', 'capitolo 7') + ').'],
                 ['Sito e bussola', 'Latitudine, longitudine e direzione del nord (0° = nord verso l\'alto della pianta, 90° = a destra; si ruota anche trascinando la bussola): servono al sole e al meteo in 3D. Qui ci sono anche <b>Luce proiettata</b> (in % nel 2D, di partenza 100, 0 = spenta), <b>Riquadro telecamere</b> (% di partenza 25) e <b>Riquadro telecamere nel volo</b> (% di partenza 50), e la <b>Durata delle prove</b> in secondi (di partenza 20).'],
                 ['Sottofondo: immagine della pianta', 'Un\'immagine (per esempio la planimetria dell\'architetto) da usare come sottofondo da ricalcare. Vale per il piano che stai guardando. Il pulsante <b>Sfoglia</b> sceglie il file dal tuo dispositivo (PNG, JPG, WEBP o GIF, massimo 8 MB) e lo carica da solo nella cartella ' + C('immagini') + '. Poi regoli larghezza, posizione e rotazione, con <b>Calibra scala</b> e <b>Raddrizza</b>, e puoi nasconderlo (<b>Mostra</b>), bloccarlo (<b>Blocca</b>) o rimuoverlo. <b>Calibra scala</b>: clicca sulla pianta due punti di cui conosci la distanza reale (per esempio un muro quotato), scrivi la distanza vera in centimetri e premi <b>Applica</b>; l\'immagine si ingrandisce o si riduce attorno al primo punto, che resta fermo. <b>Raddrizza orizz.</b> e <b>Raddrizza vert.</b>: clicca due punti lungo una linea del disegno che deve diventare orizzontale o verticale; l\'immagine ruota attorno al primo punto. In Live il sottofondo non si vede.'],
                 ['Passo griglia', 'La griglia di aggancio: 5, 10, 25 o 50 cm.'],
                 ['Colori default', 'I colori usati dagli elementi con colore «Auto» (porta interna, portoncino, finestre, tetti, finiture dei muri in 3D…); quelli con un colore proprio non cambiano. «Predefinito» ripristina ogni colore.'],
                 ['Icone dispositivi', 'La <b>Dimensione</b> delle icone nel 2D (di partenza 100%) e la soglia di <b>Batteria bassa</b> (di partenza 20%: icona ambra sotto la soglia, rossa sotto la metà). Per cinque gruppi in Live 2D (Sicurezza, Luci prese e interruttori, Audio e video, Riscaldamento, Temperature) scegli se le icone sono sempre visibili o solo quando il dispositivo è attivo. Un tocco sulla pianta le mostra tutte per 10 secondi (quel tocco non comanda); restano visibili i dispositivi in allarme, senza entità o non disponibili, e i sensori per 8 secondi dopo l\'ultima attività. In Edit e in 3D si vedono sempre.'],
                 ['Mostra elementi nascosti in Live 2D', 'Sì: in Live 2D si vedono anche gli elementi con la casella «Nascondi in Live 2D». No: restano nascosti.'],
                 ['Live: pulsanti che compaiono al tocco', 'Sì (di partenza): in Live i pulsanti dei piani, i Comandi e il nome della pianta partono nascosti e compaiono al tocco o al movimento del mouse; dopo 10 secondi senza toccare si nascondono di nuovo. No: restano sempre visibili. Vale per questo dispositivo; l\'indirizzo con <b>autocontrols</b> vince.'],
                 ['Lingua / Language', "Sceglie la lingua del programma, italiano o inglese: interfaccia, suggerimenti, guida e manuale PDF. Vale per questo dispositivo; l'indirizzo con <b>lang=it</b> o <b>lang=en</b> vince. Cambiandola la pagina si ricarica."],
                 ['Drone: orbita automatica', 'Orbita, missione con POI e tempi di Segui allarme (vedi ' + L('c8a', 'capitolo 8') + ').'],
                 ['Telecamera su evento: chiudi dopo', 'In Live 3D, i secondi senza toccare dopo cui il riquadro della telecamera che compare durante un evento si chiude da solo; 0 = sparisce quando finisce l\'evento. Un doppio tocco sul riquadro lo ingrandisce al massimo, un altro doppio tocco lo riporta com\'era.'],
                 ['Cielo: stelle di notte (3D)', 'Con il pulsante Cielo acceso, di notte compaiono le stelle principali (circa 250), nella posizione reale per data, ora e luogo del Sito. Di giorno non si vedono. L\'indirizzo <b>stars</b> vince.'],
                 ['Live 2D: segui eventi tra i piani', 'Cambio automatico del piano su un evento (vedi ' + L('c5f', 'capitolo 5') + ').'],
                 ['Freeze dopo il tocco (Live 2D e 3D)', 'In Live l\'app pu\u00f2 muoversi da sola (volo «Segui» in 3D, cambio piano automatico in 2D, riquadri telecamera che si aprono). Con il Freeze acceso, per alcuni secondi dopo ogni tuo tocco (tocco, trascinamento, rotella, tasto) tutto questo resta fermo. In basso a destra compare, piccolo e tenue, il conto alla rovescia in secondi (passandoci sopra compare «Freeze»; se i Comandi occupano quell\'angolo sale sopra di loro). Un evento che arriva in quel momento non va perso: compare un avviso breve («in attesa») e, a fine Freeze, se \u00e8 ancora attivo (nato da meno di 60 secondi) parte il volo, il riquadro telecamera o il cambio piano; ne parte uno solo, il pi\u00f9 recente, e non si riprendono gli eventi causati da un tuo comando. Un riquadro telecamera gi\u00e0 aperto resta com\'\u00e8; in Edit non c\'\u00e8. S\u00ec di partenza. Nell\'indirizzo: freeze=0 o freeze=1.'],
                 ['Freeze in 3D: secondi dopo l\'ultimo tocco', 'Di partenza 5, da 1 a 60. Ogni tocco, trascinamento o rotella riparte da capo.'],
                 ['Freeze in 2D: secondi dopo l\'ultimo tocco', 'Di partenza 5, da 1 a 60. Ogni tocco, trascinamento o rotella riparte da capo. Vale anche per il cambio piano automatico di \u00abLive 2D: segui eventi tra i piani\u00bb: la vista cambia piano solo dopo questi secondi dall\'ultimo tocco. Il tempo delle icone nascoste \u00e8 un\'altra cosa: 10 secondi fissi al tocco.'],                 ['Pulsanti di comando script', 'Crei pulsanti con testo, colore e script di Home Assistant (caselle facoltative: «Attivo», se tolta il pulsante non compare; «Doppio tocco», per i comandi di cui vuoi essere sicuro; «Chiedi conferma»). <b>Dati per lo script</b> (facoltativi): sotto lo script, «+ Dato» aggiunge una riga con nome e valore (per esempio <b>nome</b> = Notte e <b>azione</b> = avvia); lo script li riceve come variabili, che in Home Assistant sono i «campi» dello script. I numeri e true/false sono riconosciuti; un valore tra virgolette resta testo. Il nome può avere solo lettere, numeri e _ e non può iniziare con un numero. Compaiono in 2D e in 3D. In cima all\'elenco scegli il <b>Modo</b> (pannello a scomparsa: un solo pulsante «Comandi (n)» che apre gli altri, oppure direttamente il pulsante se ce n\'è uno solo; oppure sempre visibili), la <b>Posizione</b> (automatica: schermo largo = fascia destra, schermo alto = fascia sotto; oppure sinistra, destra, sotto, sotto a destra, sotto a sinistra; nell\'indirizzo: <b>controlspos</b>=auto, left, right, bottom, bottomright o bottomleft, che vince su quella salvata nella pianta) e se il pannello si chiude dopo l\'avvio. Con il pannello laterale aperto i pulsanti si spostano nell\'area libera, accanto o sopra al pannello. L\'esito si vede sul tasto: pulsa mentre lo script gira, poi bordo verde con ✓; rosso con ✗ se Home Assistant segnala un errore o lo script non parte; ambra con ? se l\'esito non si riesce a leggere. Per eliminare un pulsante c\'è il cestino; «Aggiungi pulsante» resta spento finché testo e script non sono compilati. In Live un tocco avvia lo script, in Edit un tocco apre questo elenco.'],
                 ['Collegamento a Home Assistant', 'Indirizzo e token, per l\'uso fuori da Home Assistant (vedi ' + L('c5b', 'capitolo 5') + ').'],
                 ['Istruzioni e aggiornamenti', 'La guida con gli indirizzi pronti, le novità, la ricerca di aggiornamenti e le note. Il pulsante <b>Manuale PDF</b> apre questo manuale (compare quando usi Home3Drone dentro Home Assistant). Il file si scarica e lo apri dai file scaricati o dalla notifica: non si apre nel browser perché il visualizzatore PDF di alcuni browser (Chrome e Opera, in certe installazioni) lo blocca con l\'errore ERR_BLOCKED_BY_CLIENT.',]], [60*mm, 110*mm]),
          H2('Le mie note', 'c9a'),
          P("Nella guida (tocca la versione) c'è un campo <b>Le mie note</b>: quello che scrivi si salva insieme alla pianta.")]
    return s

def cap_manut():
    s = [H1('10. Aggiornare, problemi, disinstallare', 'c10')]
    s += [H2('Aggiornare', 'c10a'),
          P("Sostituisci la cartella " + C('custom_components/home3drone') + " con quella nuova e riavvia Home Assistant. I tuoi dati non si toccano, perché stanno in " + C('config/home3drone') + ". Se cambia soltanto la pagina, basta sostituire la cartella " + C('www') + " (tutta, non solo " + C('index.html') + ": lingue, guida e manuale sono in altri file) e ricaricare senza cache. Toccando la <b>versione</b> in alto a destra si vedono le <b>Novità</b> e, con <b>Cerca aggiornamenti</b>, si controlla se il file della pagina su questo Home Assistant ha una versione diversa da quella aperta (serve per provare subito un file sostituito a mano; non guarda GitHub). Se lo hai installato dal Marketplace, gli aggiornamenti arrivano da Home Assistant. Il pulsante <b>GitHub</b> della guida apre la pagina del progetto (github.com/ik1zyq/home3drone), dove trovi codice, versioni e segnalazioni. Se il numero non cambia dopo aver sostituito il file, apri la pagina con un parametro nuovo, per esempio " + C('?v=2') + "."),
          H2('Problemi frequenti', 'c10b'),
          table([['Cosa succede', 'Cosa fare'],
                 ['Home3Drone non compare tra le integrazioni', 'Controlla il percorso ' + C('config/custom_components/home3drone/manifest.json') + ' e riavvia in modo completo. In <b>Impostazioni, Sistema, Registri</b> cerca errori su ' + C('home3drone') + '.'],
                 ['Compare nel menu ma la pagina è vuota o vecchia', 'Ricarica senza cache (Ctrl+F5). Nell\'app per telefono chiudi e riapri; se serve svuota la cache dell\'app.'],
                 ['La vista 3D resta nera', 'La libreria three.js si carica da internet (cdnjs.cloudflare.com) e, se non è raggiungibile, dal file ' + C('www/three.min.js') + ' dell\'integrazione. Controlla che esista in ' + C('config/custom_components/home3drone/www/') + '.'],
                 ['«Elenco non disponibile» nel menu Piante', 'Il server è più vecchio della pagina: ricopia l\'intera cartella ' + C('home3drone') + ' e riavvia Home Assistant.'],
                 ['Fuori da Home Assistant vedo una pianta vecchia', 'Riapri <b>Collegamento a Home Assistant</b> e premi Collega: se l\'esito è giallo, leggi il motivo. Di solito l\'indirizzo è diverso da quello della pagina: scrivi lo stesso, per esempio ' + C('https://tuo-dominio.it') + '.'],
                 ['I dispositivi non rispondono', 'Apri <b>Collegamento a Home Assistant</b> e leggi lo stato. Dal menu laterale è automatico; fuori serve il token.'],
                 ['L\'elenco entità non compare nell\'app per telefono', 'Tocca il campo ID/entità e scrivi qualche lettera: l\'elenco compare sotto o sopra il campo.'],
                 ['Un file di pianta messo a mano non compare', 'Deve chiamarsi ' + C('pianta_NOME.json') + ' ed essere in ' + C('config/home3drone') + '. Poi riapri il menu Piante.'],
                 ['Ho eliminato una pianta per sbaglio', 'In ' + C('config/home3drone') + ' cerca ' + C('CANC_pianta_NOME.json') + ' e togli ' + C('CANC_') + ' dal nome. Se esisteva già un file con quel nome, trovi data e ora prima di ' + C('.json') + '.']], [62*mm, 108*mm]),
          H2('Spostare le piante su un nuovo Home Assistant', 'c10d'),
          P("1) Installa l'integrazione come nel capitolo " + L('c2', '2') + ". 2) Copia i file " + C('pianta_*.json') + " in " + C('config/home3drone') + " (crea la cartella se manca; vedi il capitolo " + L('c3', '3') + "). 3) Apri Home3Drone e il menu Piante: le trovi tutte. In alternativa, nel menu Impostazioni generali apri <b>Dati grezzi della pianta</b> e usa <b>Apri file</b>, poi <b>Applica e salva</b>."),
          H2('Disinstallare', 'c10c'),
          P("<b>Impostazioni, Dispositivi e servizi, Home3Drone</b>, menu a tre puntini, <b>Elimina</b>. Poi cancella la cartella " + C('custom_components/home3drone') + " e riavvia. Le piante restano in " + C('config/home3drone') + ": cancellale a mano solo se non ti servono più.")]
    return s

def cap_sicurezza():
    s = [H1('11. Sicurezza', 'c11s')]
    s += [P("Se apri Home Assistant da internet (per esempio con Cloudflare), conviene sapere che cosa è visibile a tutti e che cosa no."),
          H2('Che cosa è pubblico e che cosa no', 'c11a'),
          table([['Indirizzo', 'Chi lo vede'],
                 [C('/home3drone_app/index.html'), '<b>Chiunque.</b> È solo il programma, uguale per tutti (come gli altri file della cartella ' + C('www') + ', per esempio il manuale): non contiene la tua pianta, né token, né password. Senza un token valido non si collega a nulla.'],
                 [C('/home3drone_img/NOME.png'), '<b>Chi conosce il nome esatto del file.</b> Non c\'è un elenco da sfogliare, ma non va considerato riservato: non metterci la planimetria vera con punti sensibili.'],
                 [C('/api/home3drone/...'), '<b>Solo chi ha fatto il login</b> o ha un token. Senza, il server risponde 401 (non autorizzato): è la pianta, l\'elenco delle piante e il caricamento delle immagini di sottofondo.'],
                 ['Stati e comandi (WebSocket)', '<b>Solo con login o token.</b>']], [62*mm, 108*mm]),
          box([P("<b>In sintesi.</b> Il file pubblico non dà accesso a nulla. Il punto delicato è il <b>token a lungo termine</b>: permette di leggere e comandare tutti i dispositivi dell'utente che lo ha creato e salta l'autenticazione a due fattori.", cell)], 'warn'),
          H2('Come proteggersi', 'c11b'),
          *B(["<b>Chi può modificare le piante.</b> Sul server solo gli utenti <b>amministratori</b> di Home Assistant possono salvare, cancellare e rinominare le piante e caricare immagini; gli altri le vedono ma non le cambiano (un tablet a muro con un utente normale funziona benissimo in Live). Se un salvataggio viene rifiutato, il messaggio dice il perché. Il server rifiuta anche contenuti che non sono una pianta o sono più grandi di 5 MB.",
              "<b>Utente dedicato.</b> Crea in Home Assistant un utente <b>non amministratore</b> e genera il token da lì: avrà solo i permessi di quell'utente.",
              "<b>Revoca.</b> Se perdi un dispositivo o un tablet, revoca il token: profilo utente, <b>Sicurezza</b>, token di accesso a lungo termine.",
              "<b>Dove sta il token.</b> Resta nel browser del dispositivo, non cifrato: non inserirlo su computer che non sono tuoi o condivisi.",
              "<b>Autenticazione a due fattori</b> sugli utenti di Home Assistant (profilo, Sicurezza). Si chiede solo al login con password: il menu laterale, le schede della dashboard e i tablet già collegati continuano a funzionare senza altri passaggi.",
              "<b>Blocco dei tentativi.</b> In " + C('configuration.yaml') + " imposta " + C('http: ip_ban_enabled: true') + " e " + C('login_attempts_threshold: 5') + ": chi sbaglia la password più volte viene bloccato.",
              "<b>Cloudflare Access</b> (Zero Trust). Davanti al dominio chiede un accesso con email e codice prima ancora di arrivare alla pagina. È la protezione più forte; i tablet fissi si collegano con un token di servizio o dalla rete locale.",
              "<b>Indirizzo https.</b> Usa l'indirizzo con https:// nel campo di collegamento: con http il traffico, token compreso, non è protetto, e se la pagina è aperta in https il browser blocca le chiamate verso un indirizzo http.",
              "<b>Token nell'indirizzo.</b> Se apri la pagina con un indirizzo del tipo " + C('index.html#ha=INDIRIZZO&amp;token=TOKEN') + ", l'app toglie subito la parte dopo il # dalla barra e salva il collegamento nel dispositivo; se l'indirizzo è nuovo (diverso da quello già salvato e da quello della pagina) prima compare una finestra con l'indirizzo e i pulsanti «Collega» e «Annulla», e finché non premi «Collega» non viene salvato nulla. Se non hai aperto tu quel link, premi «Annulla» (la parte dopo il # non viene inviata al server). Non salvare comunque come preferito o segnalibro un indirizzo che contiene il token, e non condividerlo."]),
          P("Queste indicazioni vengono dal funzionamento dell'integrazione e di Home Assistant. Non sostituiscono una verifica di sicurezza professionale.", sm)]
    return s

def cap_licenza():
    s = [H1('12. Licenza e crediti', 'c11')]
    s += [P("Home3Drone è di <b>Roberto Bonetto</b> (IK1ZYQ, radioamatore), 2026. È stato realizzato in <i>vibe coding</i>, in dialogo con Claude, l'assistente di Anthropic: idee, prove e decisioni sono di Roberto, il codice è scritto da Claude."),
          P("La licenza è <b>per uso non commerciale</b>: si può usare, modificare e condividere gratuitamente per uso privato, hobby, studio e senza scopo di lucro, mantenendo il nome dell'autore e la licenza. Vendita, servizi a pagamento e uso in un'attività economica richiedono l'autorizzazione scritta dell'autore. Il testo completo (italiano, con traduzione inglese) è nel file " + C('LICENSE') + ", che trovi anche nella cartella di installazione."),
          P("<b>Condizioni:</b> in ogni copia mantieni l'avviso di copyright, il nome dell'autore e la licenza; se modifichi il programma, scrivi che è modificato e da chi; se lo condividi, lo fai alle stesse condizioni (compreso il divieto di uso commerciale); non usare il nome dell'autore, il nominativo o «Home3Drone» in modo da far credere che un tuo prodotto sia suo. La licenza vale finché ne rispetti le condizioni."),
          P("Componenti di terzi: <b>three.js</b> (MIT) per il 3D; <b>Material Design Icons</b> (Pictogrammers, Apache 2.0) per molte icone. Restano sotto le loro licenze, elencate nel file " + C('THIRD_PARTY_NOTICES.md') + "; il testo della licenza Apache 2.0 è in " + C('LICENSES/Apache-2.0.txt') + ". Progetto indipendente: non è ufficiale né affiliato a Home Assistant. Fornito «così com'è»: non va usato come unico sistema per funzioni di sicurezza (allarmi, serrature, rilevazione di fumo o gas).")]
    return s

def cap_manuale():
    s = [H1('13. Come si aggiorna questo manuale', 'c12')]
    s += [P("Questo manuale è <b>un documento vivo</b>: si rigenera da un unico file sorgente (" + C('genera_manuale.py') + "), tenuto insieme al codice di Home3Drone. A ogni lotto che cambia ciò che l'utente vede o fa, si aggiorna il capitolo che lo riguarda, si alza il numero del manuale e si aggiunge una riga alla cronologia. L'indice, i segnalibri e i collegamenti si rifanno da soli."),
          P("Qui sotto trovi le <b>ultime modifiche</b>. Lo <b>storico completo</b> di tutte le versioni è in un documento a parte, <b>Home3Drone_Storico_modifiche.pdf</b>, che trovi su GitHub insieme al manuale. Nell'app, il menu delle novità mostra le più recenti."),
          table([['Manuale', 'Data', 'Home3Drone', 'Che cosa cambia']] + [[a, b, c, d] for a, b, c, d in CRONOLOGIA[:8]], [19*mm, 31*mm, 27*mm, 93*mm])]
    return s

CAPITOLI = [cap_intro, cap_install, cap_cartelle, cap_primi, cap_ha, cap_url, cap_piante, cap_3d, cap_impo, cap_manut, cap_sicurezza, cap_licenza, cap_manuale]

# ---------- montaggio ----------
story = []
story += [Spacer(1, 40*mm)]
if LOGO:
    try:  # logo ridotto per tenere piccolo il PDF
        from PIL import Image as PI; import tempfile
        _im = PI.open(LOGO).convert('RGBA'); _im.thumbnail((420, 420)); LOGO = os.path.join(tempfile.gettempdir(), 'h3d_logo_small.png'); _im.save(LOGO)
    except Exception: pass
    story += [Image(LOGO, width=46*mm, height=46*mm, kind='proportional', hAlign='LEFT'), Spacer(1, 6)]
story += [P('<font size="34"><b>Home3Drone</b></font>', ParagraphStyle('t', parent=base, fontSize=34, leading=40)),
          P("Manuale d'uso", ParagraphStyle('t2', parent=base, fontSize=20, leading=26, textColor=AC, spaceAfter=14)),
          P("Crea la tua casa in 2D e 3D, guardala e controllala al volo", ParagraphStyle('t3', parent=base, fontSize=12, textColor=MUT)),
          Spacer(1, 40*mm),
          table([['Manuale', MAN_VER], ['Riferito a Home3Drone', APP_VER], ['Data', DATA], ['Autore', 'Roberto Bonetto (IK1ZYQ)']], [50*mm, 90*mm]),
          NextPageTemplate('p'), PageBreak()]
toc = TableOfContents(); toc.levelStyles = [toc1, toc2]; toc.dotsMinLevel = 0
toc.tableStyle = TableStyle([('VALIGN', (0,0), (-1,-1), 'TOP'), ('TOPPADDING', (0,0), (-1,-1), 0), ('BOTTOMPADDING', (0,0), (-1,-1), 0.6), ('LEFTPADDING', (0,0), (-1,-1), 0), ('RIGHTPADDING', (0,0), (-1,-1), 0)])
story += [P('<b>Indice</b>', ParagraphStyle('ti', parent=h1, spaceAfter=10)), P('Tocca un capitolo per saltarci. Nel lettore PDF trovi lo stesso elenco anche nei segnalibri.', sm), Spacer(1, 6), toc, PageBreak()]
for i, cap in enumerate(CAPITOLI):
    story += cap()
    if i < len(CAPITOLI)-1: story += [Spacer(1, 10), CondPageBreak(95*mm)]
# ---------- invito a sostenere l'autore (ultima pagina, ben visibile) ----------
def cuore(sz=7*mm):
    import math
    pts = []
    for k in range(64):
        t = 2*math.pi*k/64
        pts += [16*math.sin(t)**3, 13*math.cos(t) - 5*math.cos(2*t) - 2*math.cos(3*t) - math.cos(4*t)]
    f = sz/34.0
    d = Drawing(sz, sz)
    d.add(Polygon([ (v + 17)*f if i % 2 == 0 else (v + 18)*f for i, v in enumerate(pts) ], fillColor=colors.HexColor('#e03131'), strokeColor=colors.HexColor('#e03131'), strokeWidth=.3))
    return d
_sup = Table([[cuore(), P('<b>Questo progetto &egrave; stato realizzato per la comunit&agrave;, con lo spirito di imparare, costruire e condividere con il prossimo.</b><br/>Sentiti libero di supportare lo sviluppatore abbonandoti al suo <link href="https://www.youtube.com/channel/UCjcRwyrW7FgjIZdhUF6n3ng/join" color="#1e5bd8"><u>canale YouTube</u></link>, o in qualunque altro modo ritieni opportuno &mdash; grazie!', ParagraphStyle('sup', parent=base, fontSize=11, leading=15))]], colWidths=[14*mm, 156*mm])
_sup.setStyle(TableStyle([('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#fdeceb')), ('BOX', (0,0), (-1,-1), .8, colors.HexColor('#e03131')), ('VALIGN', (0,0), (-1,-1), 'MIDDLE'), ('LEFTPADDING', (0,0), (-1,-1), 8), ('RIGHTPADDING', (0,0), (-1,-1), 8), ('TOPPADDING', (0,0), (-1,-1), 8), ('BOTTOMPADDING', (0,0), (-1,-1), 8)]))
story += [Spacer(1, 16), KeepTogether(_sup)]
doc.multiBuild(story)
print('OK', OUT)

# ---------- storico completo delle modifiche (documento a parte) ----------
OUT2 = os.path.join(os.path.dirname(os.path.abspath(OUT)), 'Home3Drone_Storico_modifiche.pdf')
def pie2(c, d):
    c.saveState(); c.setFont('Helvetica', 8); c.setFillColor(MUT)
    c.drawString(20*mm, 12*mm, "Home3Drone - Storico delle modifiche  (aggiornato alla versione %s)" % APP_VER); c.drawRightString(190*mm, 12*mm, 'Pagina %d' % d.page)
    c.setStrokeColor(LN); c.line(20*mm, 16*mm, 190*mm, 16*mm); c.restoreState()
doc2 = Doc(OUT2, pagesize=A4, leftMargin=20*mm, rightMargin=20*mm, topMargin=18*mm, bottomMargin=22*mm, title="Home3Drone - Storico delle modifiche", author='Home3Drone', subject='Elenco di tutte le modifiche di Home3Drone, versione per versione')
fr2 = Frame(doc2.leftMargin, doc2.bottomMargin, doc2.width, doc2.height, id='f2', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
doc2.addPageTemplates([PageTemplate(id='p2', frames=[fr2], onPage=pie2)])
story2 = [H1('Storico delle modifiche', 'st1'),
          P("Questo documento elenca <b>tutte</b> le modifiche di Home3Drone, dalla più recente alla più vecchia. Non serve per usare l'app: le istruzioni, i consigli e le schermate d'aiuto sono nel <b>Manuale d'uso</b> (" + C('Home3Drone_Manuale_d_uso.pdf') + ")."),
          P("Ogni riga indica il numero del manuale, la data, la versione di Home3Drone e che cosa è cambiato. Aggiornato alla versione <b>" + APP_VER + "</b>."),
          Spacer(1, 6),
          table([['Manuale', 'Data', 'Home3Drone', 'Che cosa cambia']] + [[a, b, c, d] for a, b, c, d in CRONOLOGIA], [19*mm, 31*mm, 27*mm, 93*mm])]
doc2.multiBuild(story2)
print('OK', OUT2)
