# Kit di test – Home3Drone (v.1.1.537)

Prova la **logica** dell'`index.html` di Home3Drone (pianta interattiva 2D/3D per Home Assistant: «Crea la tua casa in 2D e 3D, guardala e controllala al volo»). Le prove controllano numeri, strutture e testi, **non l'aspetto grafico** (quello va guardato dal vivo): il renderer WebGL e le tele sono finti, e nei test Chrome il 3D è un three.js finto.

## Uso
    npm install                                     # solo la prima volta (jsdom + three@0.128.0)
    H3D_HTML=/percorso/index.html ./run_all.sh
Se `H3D_HTML` manca, cerca `../index.html`. Serve Node 18 o più recente. `run_all.sh` lancia solo i test jsdom (00–25) e salta quelli Chrome.

## Due tipi di test
- **jsdom (00–25)**: girano con `run_all.sh`. Servono `jsdom` e `three@0.128.0` (`npm install`).
- **Chrome (26–265)**: usano Chrome e Playwright (`require('playwright')`, `executablePath` di Chrome da adattare al tuo PC), aprono `index.html` come pagina vera (percorso scritto nel file) e stampano righe `OK`/`FAIL`; escono con codice 1 se qualcosa fallisce. Si lanciano uno per volta: `node 265_zigbee.js`.

## Stato noto (v.1.1.537)
Falliscono già dalla 1.1.526, per test vecchi o three finto incompleto, non per l'app: 20, 25, 58, 59, 60, 63, 80, 108, 198, 199, 204, 215, 224. Lenti o instabili: 66, 70, 78.

## Funzioni Zigbee (prefisso `zb`)
Il test **265_zigbee** copre modello (`zbModel`: miglior LQI, nodi offline e archi a 0 scartati, padre), abbinamento ai dispositivi (`zbNode`, collegamento manuale `zb`), livello 2D, tocco sul collegamento (`zbHit`, `zbInfo`), filtro «Solo struttura + Zigbee» e menu. Il 3D (`zb3`, `zbSolo3`, `zb3Hit`) è provato solo con three finto. Se aggiungi un test che estrae funzioni a mano (242, 243, 244, 248, 250), ricordati di dare un finto anche a `zb3Hit` e `zbInfo`.

## Per scrivere un nuovo test
Copia un test Chrome recente (es. `259_simbolo_cam_davanti.js` o `265_zigbee.js`): blocca la rete con `page.route`, parte in Live (`toggleLive()` per Edit), legge le variabili globali con `page.evaluate`, Home Assistant finto con `window.haConn=()=>({states:{...},callService(){},callWS(){}})`. Non chiamare variabili di prova `ST` (collide con la funzione `ST()` dell'app).

## Cosa copre
| File | Argomento |
|---|---|
| 00_sintassi | sintassi degli `<script>` |
| 01_aperture_e_pianta | porte (portoncino, vetri, maniglia), portone garage, stato invertito, strumenti, inserimento col tocco |
| 02_batteria | batteria: livello %, colori 50/20, selezione, 2D e 3D |
| 03_fotovoltaico | campo: geometria, unità W/kW/MW, scritte, selezione, 3D, montanti |
| 04_sul_tetto | pulsante «Sul tetto» (direzione, pendenza, quota) |
| 05_cavo_tratti_gialli | cavo: percorso, piani diversi, velocità, animazione, vista esplosa, copie |
| 06_tetto_nascosto | campi sul tetto nascosti col tetto nascosto |
| 07_scritte_dietro_strutture | scritte 3D nascoste/sfumate dietro muri, tetto, varchi |
| 08_scritta_stampata | scritta fluo sul pannello (Stampata/Sospesa/Entrambe, colore) |
| 09_live_senza_fantasmi | Live 2D senza il piano sotto |
| 10_menu_fisarmonica | menu Strumenti a fisarmonica; si ricorda il gruppo aperto |
| 11_luce_2d | luce proiettata in Live 2D (muri, vetri di porte e finestre) |
| 12_live_senza_griglia | Live 2D senza quadretti (nero col tema scuro) |
| 13_icone_2d | icone MDI nel cerchio dei dispositivi in 2D |
| 14_sovrapposti_in_cima | riga «Qui sotto ci sono» in cima al pannello |
| 15_display | display: testo, Prima/Dopo, unità, entità |
| 16_display_scorrimento | display: testo lungo (Scorre / Rimpicciolisce) |
| 17_display_a_parete | display a parete: direzione, sporgenza, avviso muro |
| 18_drone_altezza | drone: altezza minima impostabile |
| 19_vista_bassa | vista manuale: altezza minima 1 m |
| 20_display_bifacciale | display bifacciale |
| 21_piscina | piscina interrata: vasca, acqua, foro nel terreno |
| 22_effetti_sensori | effetti dei sensori in Live 2D (onde, pulsazione) |
| 23_effetti_area | area dell'effetto: Muri e Stanza |
| 24_effetti_cono | area a Cono (direzione, apertura, maniglie) |
| 25_pannello_righe | pannello Proprietà a righe |
| 26_prova_effetto (Chrome) | il tasto «Prova» dell'effetto compare solo con Onde/Pulsazione |
| 27_effetti_3d (Chrome) | effetto sensori in 3D: disegno, Prova, spegnimento |
| 28_pannello_sezioni (Chrome) | sezioni a fisarmonica: sensori, telecamera, FV, display, LED |
| 29_display_falda (Chrome) | display sul tetto: geometria (normale, verso del testo, quota) |
| 30_display_falda_esploso (Chrome) | display sul tetto: quota con i piani in vista esplosa |
| 31_display_falda_segue (Chrome) | display sul tetto: segue la falda quando si sposta |
| 32_fv_tetto_segue (Chrome) | fotovoltaico sul tetto: segue la falda; «A terra» no |
| 33_piscina_misure (Chrome) | piscina: misure da entità, semaforo, soglie, scheda 2D |
| 34_piscina_scheda_3d (Chrome) | piscina: scheda delle misure in 3D (disegno, posizione) |
| 35_pannello_sezioni_corte (Chrome) | sezioni a fisarmonica: luci, prese, termostato, batteria |
| 36_piscina_luci_copertura (Chrome) | piscina: righe Luci/Copertura, acqua che si illumina e telo in 3D (three finto) |
| 38_drone_poi (Chrome) | missione del drone: aggiungi/aggiorna/ordina/elimina POI, volo in sequenza con sosta (vista 3D finta; gli errori setSize/style sono della vista finta) |
| 39_pino (Chrome) | pino tra le piante: tipo, valori predefiniti, pannello, 3D a cono (three finto) |
| 40_pino_natale (Chrome) | pino addobbato: periodo (anche a cavallo d anno), puntini 2D, palline e stella 3D (three finto), pannello |
| 41_pino_lucine (Chrome) | pino: lucine bianche a cascata o spirale con luce che scorre (numero, posizioni, materiali animati; three finto) |
| 42_campanello (Chrome) | campanello video come aspetto della telecamera: modello nel pannello, icona 2D, cono e inclinazione predefiniti, corpo 3D (three finto) |
| 43_porticato (Chrome) | porticato con tende bianche fisse a intreccio: disegno col rettangolo, 2D (pali, travi, traverse), pannello e sezioni, 3D (conteggi e posizioni, three finto) |
| 44_drone_porta (Chrome) | missione del drone: POI con la vista dentro una stanza raggiunto da una finestra/porta esterna, esce e rientra tra stanze diverse (vista 3D finta) |
| 45_zoom_al_punto (Chrome) | zoom 3D verso il punto sotto il cursore/dita (punto fermo sullo schermo), distanza minima 30 cm, camera sempre ≥ 1 m da terra (punto simulato) |
| 46_collegamento_token (Chrome) | voce di menu e finestra «Collegamento a Home Assistant», pagina fuori da HA: collegamento WebSocket con token (server HA finto), token errato, stati dal vivo, comando, pianta non salvata da qui, immagine camera con indirizzo, Scollega |
| 47_display_immagine (Chrome) | display immagine: voce di menu, immagine da file/indirizzo e da entità HA con rinnovo, Intero/Riempi, 2D a pavimento, pannello, display testo invariato (three finto, server locale; l'errore su fill3 con 3D finto è atteso) |
| 48_display_antifurto (Chrome) | display antifurto: stati di alarm_control_panel → icona/colore (verde, arancione, rosso, grigio), pulsa/lampeggia, scritta, 2D a pavimento con animazione, pannello (three finto, canvas vero) |
| 49_display_trasparente (Chrome) | struttura trasparente dei display (testo, immagine, antifurto): senza scatola 3D né sfondo nero (angolo trasparente), piano a misura piena, bifacciale, riquadro 2D invisibile in Live e tratteggiato in Edit, pannello (three finto, canvas vero) |
| 50_maniglia_direzione (Chrome) | maniglia di direzione in Edit 2D per display, fotovoltaico e batteria: compare con l'elemento selezionato (non sul tetto, non in Live, non per le camere), trascinamento con il mouse vero a passo 5°, scritta «Direzione», annulla, il centro non si sposta |
| 51_display_limiti (Chrome) | display: larghezza e altezza fino a 1000 cm, altezza testo fino a 600, «Colore cornice» nascosto con struttura trasparente |
| 52_tende_singole (Chrome) | porticato: teli presenti a scelta (r.tx): 3D senza il telo spento e senza spostare gli altri (alternanza sopra/sotto invariata), 2D tratteggiato con numeri solo in Edit selezionato, pulsanti nel pannello e ripristino (three finto) |
| 53_quote_stanze (Chrome) | quote sulle stanze rettangolari selezionate (larghezza sopra, profondità a destra) che si aggiornano ridimensionando con le maniglie; poligoni: due lati attorno al vertice trascinato; niente in Live né senza selezione (mouse vero) |
| 54_copia_incolla_piani (Chrome) | menu «Componenti» (ex Strumenti) e nuovo menu «Strumenti» a fianco (solo Edit 2D) con Misura, Copia, Incolla, Duplica, Annulla selezione: Copia/Duplica/Annulla grigi senza selezione, Incolla visibile solo con appunti e con riepilogo, menu che si chiude, avvisi, incolla in un altro piano (porte ricollegate, entità svuotate), Ctrl+C/V invariati, niente nel pannello, nascosto in 3D e Live |
| 55_area (Chrome) | Area esterna (erba, ghiaia, autobloccanti, asfalto): voce in Componenti > Esterno, disegno col rettangolo, campitura 2D (anche in Live, senza tratteggio), pannello con materiali e colore, «Trasforma in Area» / «Torna stanza», esclusa da rilevamento/drone, priorità sotto le stanze, 3D finto con buco per la piscina e texture ripetuta |
| 56_area_entita (Chrome) | colore dell'area da entità HA: regole stato→colore (3 righe, confronto senza maiuscole), stato attuale nel pannello, aggiornamento dal vivo (haLive) in 2D e colore/texture in 3D, entità non trovata, senza collegamento, cancella regola, copia con entità, «Torna stanza» toglie l'entità; casella «Pulsa» per regola: lampo bianco SVG in 2D (anche Live) e luminosità pulsante in 3D solo per la regola attiva, tolta se si toglie la casella |
| 57_salva_con_nome (Chrome) | Dati > Salva su file: «Salva con nome» del browser (showSaveFilePicker finto) con nome proposto modificabile e ricordato, annullamento senza salvare, senza supporto download col nome del campo (caratteri non validi puliti) |
| 58_meteo_3d (Chrome) | meteo nel 3D da entità weather.*: nuvole (Leggero/Pieno), luce del sole e cielo oscurati, nebbia, nuvole solo con il cielo acceso, Spento, Prova meteo, stato sconosciuto, haSig aggiorna al cambio stato, riga entità nascosta in Live, deriva lenta delle nuvole solo in Pieno (THREE e v3 finti) |
| 59_pioggia_3d (Chrome) | precipitazioni nel 3D: linee per pioggia (600/1500, metà in Leggero), punti per neve, grandine, nevischio (2 strati), lampi senza particelle, temporale con pioggia; movimento e ripetizione nel riquadro, nessun ricalcolo se lo stato non cambia, pulizia col sereno, lampo che sale sopra la luce base e torna (uno dopo ~1,5 s, poi circa uno al minuto), ciclo fermo col sereno; nebbia relativa alla distanza: la casa resta al 62% (Pieno) / 80% (Leggero) a qualsiasi zoom, la densità si aggiorna in draw3 (THREE finto) |
| 60_vento_3d (Chrome) | direzione del vento (wind_bearing numerico o N/NE/…) col nord della pianta: nuvole che vanno nel verso del vento, pioggia/neve inclinate dal lato giusto (più con vento forte) e coda della scia sopravvento, senza direzione verso +x come prima, testo «vento da SO 18 km/h» nel pannello (THREE finto) |
| 61_lucernario (Chrome) | lucernario rettangolare: menu Struttura, inserimento, segue la falda (inclinazione/direzione/quota), 2D con diagonale (X se aperto, % se cover parziale), entità cover/binary_sensor, non disponibile, Live senza toggle, 3D finto (vetro alzato, esploso, fuori tetto), copia |
| 62_segui_tempi (Chrome) | «segui allarme» con vista 3D finta: tempi di volo, sosta contata dall'arrivo, ritorno dolce; campi Sosta/Avvicinamento/Ritorno in Impostazioni > Sito (vuoto = predefiniti 15/5/4 s; `node 62_segui_tempi.js '{"fh":3,"fz":2,"fr":1.5}'` prova valori propri); stampa la linea del tempo (l'errore su style è della vista finta) |
| 63_demo_giro (Chrome) | modalità demo lotto 1: pulsante «Modalità demo» nelle Informazioni, badge DEMO, giro continuo (velocità angolare costante, quota e raggio smorzati tra inquadrature bassa/media/alta, niente salti), tocchi ignorati, sospesa durante il volo «segui», uscita dal badge o lasciando Live 3D (vista 3D finta) |
| 64_demo_meteo (Chrome) | modalità demo lotto 2: meteo a rotazione (gruppi sereno/grigio/bagnato/freddo, nessuna ripetizione di seguito, nebbia rarefatta, tutti i tempi mostrati), interpolazione di wxNow (nuvole/oscuramento a metà, tipo di precipitazione dopo metà), cielo acceso e ripristino del tempo precedente al termine (vista 3D finta) |
| 65_demo_sensori_luci (Chrome) | modalità demo lotto 3: stati simulati (proxy su haConn, eid temporanei light.demo_* e binary_sensor.demo_*) per luci e sensori pir/porta anche non collegati, giorno accelerato (durata da localStorage home3drone.demoms, qui 0,5 min), luci che si accendono una a una al tramonto e si spengono all'alba con visita della camera (anello giallo, senza banner), sensori che scattano col «segui» (anello rosso), con `nosun` senza coordinate (altezza sole finta), ripristino di eid/haConn/ora, HA mai toccato (vista 3D finta) |
| 66_demo_aperture_cam (Chrome) | demo: porte/finestre che si aprono all'arrivo della camera e si richiudono (eid temporanei binary_sensor.demo_o*, bersaglio OA 1→0, inv rispettato), telecamere con rilevamento simulato (CSIM), onde/pulsazione sui sensori senza effetto, ripristino di eid/fx/CSIM/haConn, HA non toccato (vista 3D finta) |
| 67_demo_piani (Chrome) | demo: chiusura dell'esplosione dei piani — uscita dalla demo durante un «segui» con i piani esplosi ripristina l'assetto, rete di sicurezza (esploso senza allarmi né voli per più di 3 s torna come all'avvio), esplosione scelta dall'utente prima della demo lasciata com'è (vista 3D finta, fwNeed forzato) |
| 68_tetto_quota_muri (Chrome) | il tetto poggia sui muri (rfBase): quota = muro più alto entro 40 cm dal contorno (w.h), muri interni e lontani ignorati, senza h/muri altezza del piano; stessa quota per display, FV, lucernario sul tetto e 3D finto (gronda con la sporgenza) |
| 69_tetto_due_falde (Chrome) | tetto a due falde (r.two): colmo in mezzo, falde simmetriche, colmo fuori centro (falda corta più ripida, stessa altezza di colmo), display/FV seguono la falda sotto (rot opposte), nessun muro nel colmo in 3D finto, ritorno a una falda |
| 70_tetto_vertici (Chrome) | tetto: puntino in mezzo al lato = nuovo vertice trascinabile, vertice scelto evidenziato e «Togli il vertice scelto» (minimo 3), anche a due falde, annulla (mouse vero) |
| 71_camino (Chrome) | camino solo visivo (type chim): voce in Struttura, inserimento col tocco, quota dalla falda sotto, rotazione automatica o manuale, pannello, 2D, hit-test, 3D finto (corpo che scende sotto la falda, cappello Sì/No), 2D anche in Live |
| 72_nascondi_live (Chrome) | flag «Nascondi in Live 2D» (nl) su porticato, camino, piante: in Live 2D né disegnati né toccabili (le luci restano), in Edit attenuati, casella nel pannello, 3D invariato |
| 73_nascondi_strutture (Chrome) | «Nascondi in Live 2D» esteso a muri (porte/finestre senza entità sul muro nascosto spariscono e non si toccano, quelle con entità restano), stanze, aree, scale, tetto, lucernario; piscina inclusa con la scheda misure; Edit attenuato; casella nei pannelli |
| 74_camino_fumo (Chrome) | camino collegato a un'entità riscaldamento (climate con hvac_action, water_heater, switch, binary_sensor, input_boolean; inverti): fumo in 3D (7 sbuffi che salgono e svaniscono) e foro arancione in 2D, «Mostra sempre il fumo» per provare, cappello Nessuno/Piatto/Monofalda (predefinito), haSig con hvac_action (HA e three finti) |
| 75_decorazioni_live (Chrome) | voce «Visualizza elementi nascosti per il 2D» (No/Sì) nel menu Impostazioni generali, salvata in S.site.deco: No = elementi col flag «Nascondi in Live 2D» né disegnati né toccabili in Live 2D; Sì = si vedono; nessun pulsante nella barra |
| 76_figura_persona (Chrome) | figura persona |
| 77_segui_area (Chrome) | il drone del «segui allarme» inquadra l'area (sensore PIR: centro area effetto; telecamera: centro del cono), non l'elemento |
| 78_demo_selettore (Chrome) | Modalità demo (lotto 3): stati simulati (proxy su haConn, eid temporanei) per sensori e luci anche non collegati, giorno accelerato (durata regolabile), luci che si accendono al tramonto con visita della camera (anello giallo, senza banner), sensori che scattano col drone che li va a vedere (anello rosso, banner), ripristino totale a fine demo (eid, haConn, ora), Home Assistant non toccato. Vista 3D finta. Argomento: JSON con S.site (es. senza coordinate) oppure 'nosun'. |
| 79_filtro_dispositivi (Chrome) | filtro dispositivi in Edit 2D (menu Strumenti > Mostra solo): i dispositivi scelti restano normali, il resto e sfumato |
| 80_demo_figura_camera (Chrome) | in demo anche le telecamere mostrano la figura persona quando rilevano «Persona» (3D con THREE finto) |
| 81_demo_ripristino_figura (Chrome) | la demo non cambia le impostazioni dell'utente: figura persona gia spuntata resta, quelle messe dalla demo spariscono all'uscita; confronto completo della pianta prima/dopo |
| 82_vista_insieme (Chrome) | il drone del «segui allarme» sceglie direzione e inclinazione per vedere l'area oltre i muri (confronto con la versione precedente passata come argomento: percorso di un index.html) |
| 83_vista_pianta_roberto (Chrome) | verifica con la pianta reale di Roberto: il drone del «segui» vede la figura delle telecamere in stanza? (muri e solai di tutti i piani come ostacoli opachi, piani esplosi come da fwTo) |
| 84_figura_auto (Chrome) | figura auto (azzurra) per telecamere che rilevano «Veicolo»: solo fuori stanza, affiancata alla persona se attive entrambe; 2D e 3D (THREE finto) |
| 85_campanello_suona (Chrome) | rilevamento «Suonato» per il campanello (cam con g.bell): UI, icona 2D, testo drone, demo |
| 86_piano_edit_live (Chrome) | il piano scelto resta lo stesso passando Edit<->Live (e viceversa) |
| 87_segui_tetto (Chrome) | segui allarme: il tetto del piano dell'allarme si scompone (rx in piu) e si ricompone; nessun nascondimento |
| 89_nome_stanza_pavimento (Chrome) | nome della stanza sul pavimento in 3D (THREE finto): creato per stanze normali con nome, non per piscina/area/porticato, spento con nf=0; colore a contrasto |
| 90_simboli_con_anello (Chrome) | simboli/figure restano finche c'e l'anello rosso (allarme): camAct/fxOn memorizzati; lo stato reale (raw) non cambia |
| 91_meteo_in_volo (Chrome) | meteo (precipitazioni) nascosto/fermo mentre il drone si muove, torna 0,4 s dopo (THREE finto) |
| 92_aperture_esterne (Chrome) | con la pianta reale: per ogni apertura perimetrale (una parte in stanza, l'altra fuori) il drone guarda dall'esterno? |
| 93_arredi (Chrome) | arredi: una voce di menu per tipo, varianti nelle proprieta (lotto 1 (THREE finto): inserimento con lo strumento, 2D Edit/Live, hit, pannello, parti 3D per livello, nascosti durante allarme |
| 94_arredi_maniglia (Chrome) | arredi: maniglia di rotazione in 2D Edit (stessa del display/batteria): compare sul selezionato, trascinandola ruota con scatti di 5 gradi |
| 95_luci_scrivania (Chrome) | luci da scrivania (semplice e articolata): menu, inserimento, 2D, pannello, filtro Luci, modello 3D, raggio |
| 96_lampade_appoggiate (Chrome) | lampade da scrivania appoggiate al piano dell'arredo sotto; spariscono con l'arredo |
| 97_vista_2d_3d (Chrome) | Edit: 2D->3D parte dalla zona vista in 2D; 3D->2D riprende la zona del 3D (Chrome, v3 finto: si provano le due funzioni di passaggio con misure vere) |
| 98_tipo_famiglia (Chrome) | «Tipo» dei dispositivi: solo la famiglia, aggiorna l'altezza se era quella predefinita, telecamera/campanello nella combo |
| 99_menu_luci_una_voce (Chrome) | menu Componenti: una sola voce «Luce»; il tipo si sceglie in combo nel pannello dello strumento e viene ricordato |
| 100_luce_50 (Chrome) | le luci nuove nascono al 50% di intensita (le altre no), le vecchie restano al 100% |
| 101_combo_varianti (Chrome) | varianti di arredi e piante come tendina con icone (strumento e proprieta) |
| 102_combo_lotto3 (Chrome) | lotto 3 tendine: muro/recinzione, stile, scala, display (montaggio), aperture (tipo, tipo porta, pannello, garage) |
| 103_tetto_lucernario (Chrome) | il tetto ha un foro dove c'e un lucernario (solo se l'ingombro sta dentro la falda); foro un po' piu piccolo della cornice |
| 104_stanza_presenza (Chrome) | stanza collegata a un sensore di presenza: pannello, prova, 2D piu pieno con presenza, firma HA, 3D emissivo (THREE finto solo per il materiale) |
| 105_display_nl_aree_prova (Chrome) | display: «Nascondi in Live 2D»; aree: «Prova» (colore di una regola senza entita); stanze: stessa intestazione |
| 106_cucina_elettro (Chrome) | cucina/elettrodomestici: voci menu, varianti, elevazione pensile, supporto lampade, svg 2D |
| 107_bagno (Chrome) | cucina/elettrodomestici: voci menu, varianti, elevazione pensile, supporto lampade, svg 2D |
| 108_ufficio (Chrome) | cucina/elettrodomestici: voci menu, varianti, elevazione pensile, supporto lampade, svg 2D |
| 109_pc_desktop (Chrome) | PC desktop in Ufficio: entita (ping), stato acceso/spento in pannello, 2D e firma HA |
| 110_caminetto (Chrome) | PC desktop in Ufficio: entita (ping), stato acceso/spento in pannello, 2D e firma HA |
| 111_ordine_menu (Chrome) | ordine menu |
| 112_cubo_edit (Chrome) | voci 3D nel cubo anche in Edit: nessuna fisarmonica "Vista 3D" nelle impostazioni, vmenu resta nel contenitore 3D |
| 113_maniglia_fronte (Chrome) | arredi: la maniglia di orientamento sta davanti (lato frontale), non dietro |
| 114_libreria_libri (Chrome) | cucina/elettrodomestici: voci menu, varianti, elevazione pensile, supporto lampade, svg 2D |
| 115_pc_su_scrivania (Chrome) | pc su scrivania |
| 116_cubi (Chrome) | cucina/elettrodomestici: voci menu, varianti, elevazione pensile, supporto lampade, svg 2D |
| 117_menu_arredi_stanze (Chrome) | menu arredi raggruppato per stanza (5 voci) + tendina Tipo |
| 118_moduli_cucina (Chrome) | cucina/elettrodomestici: voci menu, varianti, elevazione pensile, supporto lampade, svg 2D |
| 119_elettro_migrato (Chrome) | Elettrodomestici tolti dal menu: voci spostate in Cucina (frigo, gas, lavastoviglie, lavello) e Bagno (lavatrice); vecchi oggetti convertiti |
| 120_elettro_funzionamento (Chrome) | lavastoviglie, lavatrice, induzione: entita (stato o potenza), prova, pallino 2D, parti 3D luminose |
| 121_frigo_temperatura (Chrome) | frigorifero: entita temperatura, testo in 2D (sempre) e in 3D (sprite visibile entro 4,5 m dalla camera), allarme sopra soglia, Prova |
| 122_lavello_doppio (Chrome) | cucina/elettrodomestici: voci menu, varianti, elevazione pensile, supporto lampade, svg 2D |
| 123_tour_a_piedi (Chrome) | Tour a piedi: partenza >=12 m, giro attorno ai muri (A*), solo stanze con elementi o di passaggio, uscita da una porta esterna (THREE finto: si prova il percorso, non l'aspetto) |
| 124_demo_combo (Chrome) | le attivazioni demo stanno in una combo nella finestra Istruzioni; nel cubo resta solo il Tour reale |
| 125_partenza_cancello (Chrome) | flag "Partenza del Tour in casa" sul cancello: se spuntato il tour parte da li anche se vicino; pannello del cancello |
| 126_drone_cancello (Chrome) | caselle Tour/Drone in fondo al pannello del cancello; il volo demo parte da terra dal cancello con il flag drone |
| 127_controllo_manuale (Chrome) | demo: il mouse sul 3D dà il controllo; dopo 3 s senza toccare torna la guida autonoma (THREE finto) |
| 128_apertura_uscita (Chrome) | in uscita porta/cancello si aprono (anche se sono quelli d'ingresso): ogni attraversamento ha il tag open |
| 129_varco_stretto (Chrome) | percorso esterno: varco stretto tra due fabbricati -> nessun taglio in linea retta |
| 130_tour_pianta_reale (Chrome) | tour pianta reale |
| 131_dentro_muri (Chrome) | dentro muri |
| 132_mappa_percorso (Chrome) | mappa percorso |
| 133_dbg (Chrome) | dbg |
| 134_pannello_porta (Chrome) | pannello porta |
| 135_sguardo_basso (Chrome) | sguardo basso |
| 136_demo_chiuso (Chrome) | demo chiuso |
| 137_volo_fine_tour (Chrome) | fine tour: 2 s dopo l'ultimo varco dissolvenza e uscita (nessun volo collegato) |
| 138_sporgenza_falda (Chrome) | sporgenza falda |
| 139_decollo_cancello (Chrome) | Volo Drone dal cancello: parte fuori, inquadra ingombro cancello + 3 m, decollo verticale, poi orbita |
| 140_drone_portoncino (Chrome) | flag Volo Drone anche sul portoncino; con piu punti flaggati la scelta e casuale; il portoncino parte dal lato esterno |
| 141_img_base (Chrome) | nomi di file immagine senza percorso: dall'integrazione (/home3drone_app/) si cercano in /home3drone_img/ |
| 142_doppio_tocco_live (Chrome) | in Live un dispositivo collegato si comanda con DOPPIO tocco (2D); in Edit un click seleziona soltanto |
| 143_cielo_su_camera (Chrome) | cielo, sole e luna centrati sulla camera (direzione reale, distanza costante); terreno fermo ma piu grande |
| 144_luna_vera (Chrome) | luna vera: posizione (eclissi 8/4/2024: luna = sole entro 0,1 gradi), fase, etichetta |
| 145_luna_skyU (Chrome) | skyU con luna vera: visibilita, direzione, illuminazione (stub minimi) |
| 146_piano_sotto (Chrome) | "Piano sotto/sopra": il piano corrente segue i dati; riparazione dei piani gia rovinati |
| 147_piani_3d (Chrome) | menu Piani in Edit 3D: elenco, seleziona, sposta, elimina (THREE finto: fill3/draw3 neutralizzati) |
| 148_scambio_piani (Chrome) | sposta piano = scambio di posto: numeri e quote restano alle posizioni (pianta reale di Roberto) |
| 149_nomi_piani (Chrome) | menu Piani 3D: Sopra/Sotto/Duplica e nomi automatici dei piani |
| 150_elimina_piano (Chrome) | elimina piano: i piani sopra scendono, se si elimina il terra il piano sopra diventa 0 |
| 151_terreno_alone (Chrome) | «Terreno trasparente» e texture dell'alone non condividono piu la stessa proprieta (v3.gt) |
| 152_pannello_piano_3d (Chrome) | Edit 3D: toccando un piano nel menu Piani il pannello mostra Nome/Numero/Quota/Altezza |
| 153_piani_temporanei (Chrome) | menu Piani aperto: vista temporanea con tutti i piani e terreno trasparente; ripristino alla chiusura; niente salvataggio |
| 154_terreno_interrato (Chrome) | terreno trasparente automatico in Edit quando lavori su un piano interrato (caso di Roberto: gt=false salvato, seminterrato corrente) |
| 155_putage_ripiano (Chrome) | arredi: Cucina a legna (putage) come variante del Caminetto, e nuovo arredo Ripiano (mensola / piano d'appoggio) con quota da terra |
| 156_termosifone (Chrome) | arredi: Termosifone (elementi regolabili, entita climate tipo valvola SONOFF) |
| 157_cubi_numero (Chrome) | mobile a cubi: numero di cubi in larghezza e altezza |
| 158_sgabello_alto (Chrome) | sedia: variante «Sgabello alto con schienale» |
| 159_ricerca_disegna (Chrome) | menu Disegna: campo di ricerca (strumenti, arredi con variante, dispositivi) |
| 160_tavolo_penisola (Chrome) | tavolo a penisola (piano con estremita tonda, blocco in muratura e gamba) |
| 161_cappa (Chrome) | cucina: variante «Cappa aspirante» (a camino), collegabile a un'entita |
| 162_putage_canna (Chrome) | putage: canna fumaria fino al soffitto, o girata verso il muro piu vicino (entro ~55 cm) |
| 163_putage_rosso (Chrome) | putage: cerchi che diventano rossi quando acceso (3D tono luce, 2D tratto rosso) |
| 164_sgabelli_schienale (Chrome) | sgabelli: opzione Schienale si/no |
| 165_lampadario_stili (Chrome) | lampadario: stile Moderno / Classico |
| 166_temperatura_stanza (Chrome) | temperatura sotto il nome della stanza (sensore > termostato > termosifone, media) |
| 167_lavabo_doppio_doccia (Chrome) | bagno: lavabo doppio e doccia con vetri trasparenti e maniglia |
| 168_oblo_tondo (Chrome) | lavatrice: oblo tondo (cilindro) con anello in acciaio |
| 169_asciugatrice (Chrome) | bagno: Asciugatrice (oblo grande, acceso = arancione) |
| 170_potenza_elettrodomestici (Chrome) | potenza assorbita sopra gli elettrodomestici (entita Potenza o entita principale in W/kW) |
| 171_distanza_scritte (Chrome) | scritte su frigo/termosifone/elettrodomestici visibili fino a 9 m (prima 4,5 m) |
| 172_lavabo_mobile (Chrome) | lavabo (singolo e doppio): mobile sottostante con ante o cassetti |
| 173_colore_porte (Chrome) | colore predefinito delle porte: legno (interna) e marrone scuro (portoncino), uguale in 2D, pannello e 3D |
| 174_portoncino_pomello (Chrome) | extSide: lato esterno del portoncino (solo pomello); colore rossastro |
| 175_colori_porte_sito (Chrome) | colori predefiniti porte in Impostazioni > Sito |
| 176_icone_solo_attive (Chrome) | menu Icone dispositivi: dimensione + sensori visibili solo quando rilevano (Live 2D) |
| 177_colori_default_altri (Chrome) | v.378/379 (pini fissi) - Colori default: muri, pavimento, piante |
| 178_live2d_temp_stanza (Chrome) | Live 2D: nome stanza + temperatura (solo stanze con temperatura) |
| 179_colori_finestre_tetti (Chrome) | Colori default: finestre e tetti |
| 180_colori_applica_tutti (Chrome) | Colori default: applica a tutti con conferma e annulla |
| 181_finitura_muri (Chrome) | finitura muri 3D: pieno / mattoni / intonaco / pietra |
| 182_finitura_solo_esterno (Chrome) | finitura solo sul lato esterno: wSides + default colore interno |
| 183_fzcaps_gruppi (Chrome) | fzCaps conserva i gruppi (materiali per faccia) quando toglie le testate coperte: in Live 3D i muri con finitura sparivano |
| 184_codice_colore (Chrome) | codice #rrggbb accanto ai selettori colore: mostra, incolla, copia |
| 185_filtro_elementi (Chrome) | filtro «Mostra solo» esteso: muri, aperture, stanze, scale, tetti, arredi, piante |
| 186_muro_auto_default (Chrome) | il colore Auto del muro è il default di Colori default (non più #14202e) + «Predefinito» per ogni colore |
| 187_colore_interno_muro (Chrome) | colore interno per singolo muro (con finitura) |
| 188_stanza_senza_pavimento (Chrome) | stanza «Senza pavimento»: conta come stanza (lato interno dei muri) ma niente pavimento 3D |
| 189_scala_sbalzo (Chrome) | scala «A sbalzo»: gradini a lastra sospesi (non pieni fino a terra) |
| 190_scala_alzata_pedata (Chrome) | scala: campi Alzata e Pedata |
| 191_scala_gradini_rampe (Chrome) | scala a L/U: numero di gradini diverso per le due rampe |
| 192_serratura_smart (Chrome) | dispositivo «Serratura smart» (entità lock.*): chiusa / aperta / bloccata |
| 193_serratura_3d (Chrome) | serratura smart in 3D: corpo + pomello colorato dallo stato (proxy THREE) |
| 194_tour_senza_meteo (Chrome) | durante il Tour in casa il meteo 3D e' spento (wxNow null), poi torna |
| 195_villa_esempio (Chrome) | villa_esempio.json: carica, nessun errore, 2D piano terra/1, tour pianificabile |
| 196_tour_scale (Chrome) | Tour in casa: salita e discesa dalla scala (pianificazione + quota/piano durante il percorso) |
| 197_velocita_tour (Chrome) | cursore velocita' del tour: tempo scalato 0,5x-2x, ricordato, limiti |
| 198_velocita_drone (Chrome) | demo Volo Drone: barra come quella del tour (cursore 0,5x-5x, "Tocca per uscire", niente pallino rosso lampeggiante); la velocita' scala l'orbita |
| 199_barre_sopra_tempo (Chrome) | le barre di tour e demo drone si alzano sopra la barra del tempo se si sovrappongono |
| 200_menu_demo_senza_doppione (Chrome) | menu demo nelle Informazioni: la voce del titolo e' solo il titolo del menu, non compare nell'elenco |
| 201_demo_tempo_barra (Chrome) | demo drone: il tempo scorre con la barra del tempo (5 min/s), che compare; all'uscita tutto torna com'era; niente piu' «Giorno in x min» |
| 202_porta_inquadrata (Chrome) | tour a piedi: la porta si apre quando la camera comincia a inquadrarla (non mentre ci si sta ancora girando) |
| 203_tour_luci_buio (Chrome) | tour demo: di sera/notte entrando in una stanza si accendono (simulate) le sue luci; di giorno no |
| 204_icone_menu_disegna (Chrome) | menu Disegna: ogni voce di gruppo (anche i sottogruppi domotici) ha la sua icona |
| 205_demo_antifurto (Chrome) | demo Volo Drone: eventi simulati dell'antifurto (display antifurto con entita' finta) |
| 206_banco_lavoro (Chrome) | arredo «Banco da lavoro»: 3 lunghezze, due cassetti, simbolo 2D, menu Officina |
| 207_paretina_attrezzi (Chrome) | arredo «Paretina attrezzi»: pannello a muro con attrezzi appesi |
| 208_banco_morsa_trapano (Chrome) | banco da lavoro: accessori morsa e trapano da banco (posizione l/c/r) |
| 209_maniglie_arredi (Chrome) | maniglie di ridimensionamento degli arredi (larghezza e profondita) in Edit 2D |
| 210_pir_cupola (Chrome) | sensore di movimento in 3D: corpo + cupoletta sul fronte; a parete o in piedi (mai a soffitto dal v.592); proxy THREE |
| 211_serratura_smart_porta (Chrome) | Serratura Smart sulle porte: opzione per lato al posto della maniglia (3D) + menu nel pannello della porta |
| 212_hub_tars (Chrome) | Hub domotico in stile Tars: menu (primo), 3D (4 lastre, schermo con testo da entità), pulsazione da seconda entità, pannello, 2D |
| 213_hub_script (Chrome) | doppio tocco sull'hub in Live: avvia uno script HA, esito con led e toast |
| 214_hub_script_2d (Chrome) | doppio tocco 2D sull'hub (anche senza entità schermo) avvia lo script |
| 215_hub_livelli (Chrome) | Hub: modalità livelli (4 lastre = 4 entità, barra e colore blu→rosso, etichetta verticale) |
| 216_hub_barra_script (Chrome) | la barra sotto la scritta dell'hub si riempie mentre lo script è in esecuzione |
| 217_hub_spia (Chrome) | Hub: spia in alto da entità (verde/giallo/rosso lampeggiante) e punto collegamento HA |
| 218_gabbia_faraday (Chrome) | gabbia di Faraday attorno alla casa con antifurto inserito (display antifurto, opzione «Sì») |
| 219_tour_tre_piani (Chrome) | Tour in casa su tre piani (terra, primo, mansarda): sale più piani di fila; scale che arrivano appena fuori da una stanza usano la stanza più vicina |
| 220_maniglie_componenti (Chrome) | maniglie di ridimensionamento per Batteria, Lucernario, Display (pavimento/parete), Fotovoltaico |
| 221_soffitto_stanza (Chrome) | colore del soffitto della stanza: campo nel pannello + mesh rivolta verso il basso in 3D |
| 222_barra_demo (Chrome) | barra in alto nascosta del tutto in demo e Tour demo; fermando il tour la vista resta dov'è. (v.465: barra ridotta durante demo e Tour in demo |
| 223_hub_conferma (Chrome) | opzione «Chiedi conferma» sul doppio tocco dell'hub in Live |
| 224_tasto_esci (Chrome) | tasto di uscita demo/Tour ben visibile |
| 225_tour_reale_menu (Chrome) | «Tour a piedi reale» nel menu Informazioni; la voce «Tour in casa» non c'e' piu' nel menu 3D |
| 226_esplosa_schermo_luce (Chrome) | vista esplosa: schermi d'ombra invisibili sopra i muri di ogni piano (solo in esplosa) |
| 227_soffitto_ombra (Chrome) | soffitto d'ombra invisibile quando i piani sopra non sono disegnati o il tetto e' nascosto |
| 228_arredi_ricevono_ombre (Chrome) | gli arredi ricevono sempre le ombre; «Ombre arredi» decide solo se proiettano |
| 229_tetto_ombra_trasparente (Chrome) | il tetto proietta ombra anche quando e' trasparente (la trasparenza serve solo a vederci attraverso); nascosto: non disegnato |
| 230_alone_luce_nella_stanza (Chrome) | l'alone luminoso a terra attorno a una lampada viene ritagliato sul poligono della stanza (non esce dai muri) |
| 231_vista_locale_predefinita (Chrome) | vista: Live -> dispositivo; Edit temporaneo, «Imposta come vista predefinita» (2 clic) salva nella pianta; «Ripristina» azzera il dispositivo; migrazione chiavi vecchie; tre livelli pianta < dispositivo < indirizzo |
| 232_terreno_colori_default (Chrome) | colore terreno nel pannello Colori default; «Demo Luci on/off» |
| 233_mostra_solo_dinamico (Chrome) | «Mostra solo» dinamico: una voce per ogni tipo presente nel piano corrente, luci in una voce, ricerca, conteggi, evidenziazione per tipo |
| 234_icona_sensore_generico (Chrome) | il sensore generico non ha piu l'icona della porta |
| 235_tour_esci_vista (Chrome) | «■ Esci» dal tour: l'occhio resta dov'era (perno di rotazione portato a 3 m); barra in alto nascosta durante il tour demo |
| 236_tour_demo_nessun_evento (Chrome) | fine del Tour demo in Live: i valori veri dei sensori non devono sembrare un evento «va in allarme» (niente volo di camera) |
| 237_note_dispositivi (Chrome) | campo «Note» (max 200) in ogni elemento che ha un campo entita (dispositivi, aperture, stanze, arredi) |
| 238_tour_tutti_i_piani (Chrome) | il tour parte sempre con tutti i piani visibili e all'uscita ripristina il filtro di prima |
| 239_autore_istruzioni (Chrome) | nelle Istruzioni compare il blocco «Autore» (Roberto Bonetto, IK1ZYQ, vibe coding con Claude) con licenza e crediti |
| 240_eula_gate (Chrome) | accettazione condizioni all'avvio: blocca l'app finche' non si scorre il testo, si spunta e si accetta; ricorda la scelta |
| 241_barre_demo_uguali (Chrome) | barre Volo Drone e Tour a piedi con lo stesso stile, scritta del tipo di demo, pulsante «■ Esci»; «Vista dall'alto» nascosto durante demo/tour |
| 242_drag3d_logica (Chrome) | Edit 3D lotto 1: logica del trascinamento di un dispositivo selezionato (estratta da index.html e provata con una camera finta ma matematica vera: raggio, intersezione col piano alla quota del dispositivo, snap, un solo annulla, annullamento con 2 dita). NON prova il three.js reale. |
| 243_rot3d_logica (Chrome) | Edit 3D lotto 2: maniglia di rotazione. Logica estratta da index.html, camera finta ma matematica vera; NON prova il three.js reale. |
| 244_dim3d_logica (Chrome) | Edit 3D lotto 3: maniglie di dimensione (funzioni szInfo/arSzPt/arSzDrag REALI estratte da index.html). Logica estratta da index.html, camera finta ma matematica vera; NON prova il three.js reale. |
| 245_fv_tetto_maniglie (Chrome) | fotovoltaico SUL TETTO: maniglie di dimensione (colonne/file) in 2D e in 3D; la rotazione resta assente (direzione dal tetto) |
| 246_maniglie_hub_camino_palo_pianta (Chrome) | maniglie di dimensione per hub, camino, palo, pianta (funzioni reali di index.html in una pagina vera) |
| 247_inserimento_dispositivi (Chrome) | inserimento dispositivi: creazione condivisa 2D/3D (mkDevT), flusso 2D invariato, setTool resta in 3D per gli strumenti dispositivo |
| 248_inserimento_3d_logica (Chrome) | Edit 3D lotto 4: inserimento con un tocco sul pavimento (place3 reale estratta; mkDevT/isDevTool reali) (estratta da index.html e provata con una camera finta ma matematica vera: raggio, intersezione col piano alla quota del dispositivo, snap, un solo annulla, annullamento con 2 dita). NON prova il three.js reale. |
| 249_luce_lavoro_edit (Chrome) | luce da lavoro in Edit: (storico) mezzogiorno fisso in Edit, ora reale in Live/demo/tour; barra del tempo accesa non viene toccata |
| 250_quota3d_logica (Chrome) | Edit 3D lotto 5: maniglia di quota (qtInfo/hd3Sync reali) (funzioni szInfo/arSzPt/arSzDrag REALI estratte da index.html). Logica estratta da index.html, camera finta ma matematica vera; NON prova il three.js reale. |
| 251_nome_piano_pannello (Chrome) | nome del piano accanto al titolo del pannello, solo con piu piani, solo Edit |
| 252_inquadratura_live (Chrome) | inquadratura 2D<->3D anche in Live (view2to3 / view3to2 con camera finta) |
| 253_diagnostica_istruzioni (Chrome) | «Diagnostica Segui in 3D» in Istruzioni solo se ci sono eventi o errori |
| 254_demo_eid_non_salvati (Chrome) | le entita finte della demo/tour non finiscono nei dati salvati, esportati o importati |
| 255_azzera_entita (Chrome) | ✕ accanto ai campi entità del pannello: azzera il campo con la stessa logica del cambio manuale |
| 256_annulla_mantiene_selezione (Chrome) | Annulla/Ripeti non deselezionano l'elemento se esiste ancora |
| 257_luce_edit_neutra (Chrome) | in Edit con barra del tempo spenta la luce e neutra da disegno; Live/demo/tour e barra accesa usano il sole |
| 258_demo_rispetta_vista (Chrome) | la demo del drone rispetta la vista impostata: eventi e cancello solo dai piani visibili |
| 259_simbolo_cam_davanti (Chrome) | il simbolo del rilevamento della telecamera sta davanti alla telecamera, non sulla figura (3D e 2D) |
| 260_speaker (Chrome) | nuovo dispositivo «Speaker» (media_player): menu, inserimento, entità, stato Live, modello 3D |
| 261_speaker_comandi (Chrome) | doppio tocco sullo speaker in Live: finestra comandi (precedente/play-pausa/successivo, volume, muto) |
| 262_appoggia_piano (Chrome) | «Appoggia sul piano» per speaker e sensore di temperatura |
| 263_speaker_onde (Chrome) | onde dello speaker (2D e 3D): solo Live, in riproduzione, non muto, raggio proporzionale al volume |
| 264_brano_stanza (Chrome) | «Mostra brano in riproduzione» sul nome della stanza (Live 2D e 3D) |
| 265_zigbee (Chrome) | rete Zigbee (ZHA): modello, abbinamento ai dispositivi, 2D, tocco sul collegamento, filtro «Solo struttura + Zigbee», menu |

## Numerazione delle versioni (dalla 1.0.252)
Formato `MAGGIORE.MINORE.BUILD` nella costante `const VER='1.0.252'` di `index.html` (mostrata come «v.1.0.252»).
- **BUILD** (terza cifra): contatore progressivo che sale a OGNI consegna, anche per una piccola correzione, e non riparte mai da zero. Identifica in modo univoco il file e i backup (`/tmp/index<build>.html`).
- **MINORE**: sale per una funzione nuova o un lotto (es. 1.0.260 -> 1.1.261). La build continua a salire.
- **MAGGIORE**: sale solo se si rompe la compatibilità (formato del file pianta, nomi delle opzioni). Es. 1.4.300 -> 2.0.301.
- Il controllo aggiornamenti confronta la stringa intera e mette `?v=<VER>` nell'indirizzo per rompere la cache: funziona con qualsiasi stringa, anche con i punti. Le versioni vecchie con solo numero (`252`) si aggiornano da sole alla prima verifica.
- Storia: fino alla build 252 la versione era il solo numero progressivo; la 252 corrisponde a 1.0.252.

## Arredi (1.1.253 lotto 1; 1.1.255 una voce di menu per tipo)
Dispositivo `arr`: cinque voci nel gruppo «Arredi» del menu (tool `ar:letto|divano|tavolo|sedia|armadio`), ognuna con le sue varianti (campo `av`, scelta prima di inserire o in «Variante» nelle proprietà; `aw/ad/ah` le sovrascrivono), definite in `ARK`. Solo visivi: in 3D con tre livelli per dispositivo (menu 3D «Arredi: spenti/neon/pieni», «Ombre arredi» solo per i pieni; ricordati in `home3drone.ar`/`home3drone.ars`, indirizzo `arredi=0|1|2`). Nascosti durante gli allarmi (volo o anello). In Live 2D restano nascosti (flag `nl`). Non ancora fusi in un unico oggetto per piano: va misurato il peso sul tablet prima di allargare la libreria.

## Luci da scrivania (1.1.256) e appoggio (1.1.257)
Tipi `scrivania` e `articolata` (articolata, con rotazione) tra le luci, raggio predefinito 250. Costante `ARL`: la lampada si appoggia al piano dell'arredo con `sp:1` (tavolo, armadio) che la contiene (`arSup`), `sup:'f'` la forza a terra; con arredi spenti (livello 0) sparisce insieme alla sua luce, durante gli allarmi sparisce il modello (lista `v3.ar`) ma la luce resta. Test 95, 96.

## Inquadratura 2D↔3D (1.1.259)
Solo in Edit: toggle3D passa a `view2to3` il centro/ampiezza della zona 2D visibile (3D parte lì), exit3 chiama `view3to2` che rimette in 2D centro e zoom del 3D (`v3.t`, `v3.d`). In Live nessun cambio. Test 97 (funzioni con v3 finto; l'integrazione con three vero va provata a mano).

## «Tipo» come combo di famiglia (1.1.260, lotto 1)
Nelle proprietà dei dispositivi generici il «Tipo» elenca solo la famiglia (`DFAM`: luci e telecamera/campanello; sensori e comandi non hanno combo). `setDvT` aggiorna l'altezza solo se era quella predefinita e non tocca più `devType`. Regola scelta: le varianti (classificazioni) vanno tutte in combo, anche con due sole opzioni; restano pulsanti gli stati/posizioni (Accesa/Spenta, Sx/Dx). Prossimi lotti: Arredi/Piante, poi Muro/Scala/Display/Aperture. Test 98.

## Menu luci con una voce e tendine con icone (1.1.261–262)
Nel menu Componenti le luci hanno una sola voce «Luce» (ricorda l'ultimo tipo, `LASTL`); il tipo si sceglie nella tendina del pannello dello strumento (`setDevL`) o delle proprietà (`setDvT`). I select nativi non mostrano icone: `ddUI(items,cur,fn)` costruisce una tendina propria (`ddT/ddPick/ddClose`, lista `position:fixed`) con icona MDI + nome; da usare per tutte le prossime combo di tipo/variante. Test 98, 99.
Nota 1.1.263: il «Tipo» nelle proprietà compare solo dove esistono varianti (luci, telecamera/campanello); sensori e comandi restano voci a sé nel menu, senza combo.

## Selezione 3D a «gabbia» (1.1.265)
L'elemento selezionato in 3D è racchiuso da un riquadro (spigoli + facce al 6%) calcolato con `Box3.setFromObject(G)` con la rotazione di G azzerata e poi ripristinata, e aggiunto come figlio di G, così gli spigoli restano paralleli all'oggetto ruotato (1.1.266); se il calcolo fallisce resta la sfera (raggio 40–75 cm, v.264). Non testabile con il THREE finto: verificare a mano.

Nota 1.1.267: entrando in 3D da Edit la vista parte dall'alto (th 0, ph 1.52) puntata al piano del pavimento.

Nota 1.1.268: le luci nuove nascono con intensità 50% (g.li=50 al posizionamento); le esistenti senza li restano al 100%. Test 100.

Nota 1.1.269: selezione in 3D degli arredi cliccando sul corpo (G.userData.hit = mesh delle parti, raggio in pick3); il punto più vicino (lampada) ha la precedenza; non in Live. Non testabile con THREE finto.

Nota 1.1.270: Comodino è una voce di menu a sé (ARK.comodino, varianti Un cassetto/Due cassetti, sp:1); gli arredi già salvati come armadio variante 'n' sono letti come comodino (arK).

Nota 1.1.271: Cassettiera è una voce di menu a sé (ARK.cassettiera: 3 cassetti 90×45×90, 4 cassetti 80×45×115, sp:1); gli arredi salvati come armadio variante 'c' sono letti come cassettiera (arK). L'armadio ha solo 2 ante e 3 ante.

Nota 1.1.272: varianti di Arredi e Piante come tendina con icone (ddUI), strumento e proprietà. Test 101.

Nota 1.1.273: lotto 3 delle tendine con icone (ddUI): Muro/Recinzione/Ringhiera/Siepe e Stile, Scala (Forma), Display (Montaggio), Aperture (Tipo, Tipo porta, Pannello, Stile garage). ddPick accetta 'f|k' per setP con chiave fissa. Restano pulsanti Cerniera Sx/Dx e numero di ante (stati/posizioni). Test 102. Suite completa: i test 00–25 richiedono jsdom (non installato qui); 80 ha un THREE finto senza BoxGeometry; 70 è instabile se lanciato in parallelo.

Nota 1.1.274: il tetto (roof3) ha un foro per ogni lucernario (luHoles: apertura = cornice meno 3 cm per lato, solo se tutto l'ingombro è dentro la falda), con spessore ai bordi del foro; la luce del sole passa perché la falda non proietta ombra nel foro, e aprendo il lucernario si vede l'interno. Test 103 prova solo il calcolo dei fori; la geometria con three vero va verificata a mano.

Nota 1.1.275: stanza collegata a un sensore di presenza (r.pe entità, r.pv prova): roomPres(r), 2D con riempimento .46 e bordo pieno, 3D con materiale emissivo, firma in haSig, pannello «Sensore presenza» + Prova (non per piscina, porticato, area, balcone). Non ancora: demo. Test 104.

Nota 1.1.276: display e display immagine con «Nascondi in Live 2D» (flag nl, solo 2D Live; hit incluso); aree con «Prova» (r.ap = regola da mostrare senza entità, anche pulsazione); stanze con intestazione «Presenza da entità» come le aree. Test 105.

Nota 1.1.278: selezione 3D sul corpo anche per display, fotovoltaico, batteria, camino e lucernario (G.userData.hit = tutte le mesh del gruppo, raggio in pick3 come per gli arredi; non in Live). Non verificabile con THREE finto.

## v.1.1.279 - Cucina ed Elettrodomestici (lotto 1)
Nuove voci menu `ar:cucina` (Base, Pensile in quota 140, Colonna, Isola) e `ar:elettro` (Frigorifero, Lavastoviglie, Lavatrice, Cucina a gas, Lavello). Varianti con `y` (quota) e `ns` (non regge lampade). Test: 106_cucina_elettro.js (Chrome, THREE finto).

## v.1.1.280 - Bagno
Voce `ar:bagno`: WC, Bidet, Lavabo, Doccia, Vasca (ns: niente lampade). Test 107_bagno.js.

## v.1.1.281 - Ufficio
Voce `ar:ufficio` (Libreria, Scaffale, Schedario) + variante "Sedia ufficio" in Sedia. Test 108_ufficio.js.

## v.1.1.282 - PC desktop
Variante "PC desktop" in Ufficio con entita (ping): schermo acceso/spento in 3D (emissivo, o linee verdi in neon), pallino in 2D. Test 109_pc_desktop.js.

## v.1.1.283 - Caminetto
Voce `ar:camino` (Caminetto, Stufa) con entita opzionale: fuoco acceso/spento in 3D e pallino arancio in 2D. Test 110_caminetto.js.

## v.1.1.284
Menu Componenti: ordine Piani, Stanze, Struttura, Esterno, Arredi, Energia, Dispositivi. Test 111_ordine_menu.js.

## v.1.1.285
Caminetto/Stufa e PC: tasto Prova (pv) e piu domini entita (climate, water_heater, fan).

## v.1.1.286
Fuoco/schermo acceso pieni anche nello stile neon (prima solo bordo).

## v.1.1.288
Voci Vista 3D: il cubo (vg) con il suo menu vale anche in Edit; tolta la fisarmonica "Vista 3D" dalle Impostazioni (place3c sempre in #v3). Test 112_cubo_edit.js (parziale: vmenu nasce solo con THREE vero).

## v.1.1.289
Arredi: maniglia di orientamento davanti (lato frontale) e trascinamento coerente. Test 113.

## v.1.1.290
Fuoco rosso (3D e pallino 2D).

## v.1.1.291
Libreria: libri sui ripiani (blocchi di costole di altezze/spessori diversi, qualche vuoto) e costole in 2D. Test 114.

## v.1.1.292
PC desktop ridisegnato: case a sinistra, monitor su piedistallo a fianco (piu largo, 80x45), tastiera davanti; 2D coerente.

## v.1.1.293
PC desktop si appoggia su scrivania/tavolo/mobili con piano (arSup, come le lampade). Test 115.

## v.1.1.294
Mobile a cubi stile Kallax: voce ar:cubi (2x2, 1x4, 2x4, 4x2, 4x4), regge lampade/PC sopra. Test 116.

## v.1.1.295 - Menu arredi per stanza
Menu Arredi: 5 voci (Camera da letto, Soggiorno, Cucina, Bagno, Ufficio) con tendina Tipo + Variante; ARG/arGrp/setArK; tavolo e sedia stanno sia in Soggiorno sia in Ufficio, cubi in Ufficio; si ricorda l ultimo tipo per stanza. I test 106-108/116 cercano i vecchi pulsanti ar:<tipo> nel menu: ora esiste solo il primo di ogni stanza (letto, divano, cucina, bagno, ufficio). Test 117.

## v.1.1.296 - Moduli cucina
Cucina: nuove varianti Modulo lavello (100), Modulo frigo (sottopiano, 60), Modulo induzione (60, 4 zone). Gli elettrodomestici liberi (frigo, lavello, gas) restano in Elettrodomestici. Test 118.

## v.1.1.297
Cucina: Modulo lavastoviglie (60, sottopiano).

## v.1.1.298 - Elettrodomestici eliminati
Tolta la voce Elettrodomestici: Frigorifero e Modulo piano cottura a gas in Cucina (la lavastoviglie e il lavello sono i moduli), Lavatrice in Bagno. I vecchi oggetti ak=elettro vengono convertiti da arK (ELM). Test 119.

## v.1.1.300 - Funzionamento elettrodomestici
Modulo lavastoviglie, Lavatrice (Bagno) e Modulo induzione: entita (stato o potenza W, >5 W = in funzione), Prova, pallino 2D (azzurro/rosso/grigio), parti 3D luminose (comandi, oblo, 4 zone con intensita secondo watt; induzione 2000 W = massimo). arAct/arEntOK/pcUI. Test 120.

## v.1.1.302 - Frigorifero con temperatura
Frigorifero sottopiano e a colonna: entita (sensore temperatura), testo senza cornice e fondo trasparente: 2D sempre sopra il simbolo, 3D sprite visibile entro 4,5 m dalla camera (arrVis); rosso sopra la soglia (Allarme sopra, default 8). Prova mostra 4,0. frTxt/frTemp3/arFr. Test 121.

## v.1.1.303
Frigorifero: scritta stampata sulla porta (piano trasparente, 2D al centro al posto della X). Lavello: variante Modulo lavello doppio (120) e vasche in argento (tono 4: metallico, in neon grigio con bordo chiaro). Test 121 aggiornato, 122.

## v.1.1.304
Lavello singolo: rubinetto sopra la vasca (centro vasca, bordo posteriore), anche il simbolo 2D.

## v.1.1.305 - Tour in casa
Menu del cubo 3D: "Tour in casa" (reale) e "Tour in casa (demo)". Ingresso: porta tipo Portoncino su muro esterno (o casella "Ingresso del Tour in casa" nel pannello porta). Percorso: stesso piano dell ingresso, visita in profondita delle stanze collegate da porte (tourPlan), sosta al centro (punto piu lontano dai muri) con giro di 9 s, camera a 160 cm, velocita 110 cm/s, fov 72. Comandi: precedente, pausa, successiva, esci. Demo: valori simulati su arredi (frigo con temperatura, elettrodomestici, caminetto, PC) via tourSim. Il tour sospende drone, demo orbitale e eventi segui. Test 123 (THREE finto).

## v.1.1.306 - Tour in casa: affinamenti
1) Sguardi solo verso elementi (dispositivi, arredi, finestre della stanza), gruppi per direzione (max 6), sosta 1,6-3,2 s; stanze senza elementi: pausa breve. 2) Rotazioni lente: velocita angolare di picco ~39 gradi/s con curva dolce; se la direzione e molto diversa ci si gira prima sul posto. 3) Demo: porte e cancello si aprono quando ci si avvicina (260 cm) e si chiudono 2,2 s dopo il passaggio (tourDoorSet, usa demoPrep). 4) Partenza da fuori: cancello (se a >4 m dal portoncino) con attesa di 3 s per l apertura, altrimenti il punto esterno piu lontano davanti al portoncino (da 7 a 22 m). Test 123 aggiornato.

## v.1.1.307 - Tour in casa: percorso
1) Partenza da almeno 12 m (max 25 m) dal portoncino se non c e il cancello. 2) Percorso all aperto con A* su griglia (tourPath): muri ingrossati di 60 cm, cancelli come varchi, riduzione punti: gira attorno al perimetro e non attraversa i muri. 3) Si fermano a guardare solo le stanze con almeno un elemento (dispositivo, arredo, finestra); le altre solo se di passaggio (tourPlan: stop in preordine, cammino piu breve tra stanze). 4) Alla fine esce dalla porta esterna piu vicina (a parita quella d ingresso) e si ferma 2,6 m fuori. Test 123 aggiornato (muri attraversati = 0).

## v.1.1.308
Demo: tasti raccolti in una combo nella finestra Istruzioni (Avvia demo: Volo Drone / Tour in casa (demo); in corso: Ferma la demo). Nel cubo 3D resta solo "Tour in casa" reale. Test 124.

## v.1.1.309
Tour: partenza senza cancello a 20 m dal portoncino (impostabile da 5 a 60 m in Istruzioni, campo "Tour da N m", home3drone.tourms). Con il cancello resta la posizione del cancello.

## v.1.1.310
Cancello: casella "Partenza del Tour in casa" (o.ts): il tour parte da quel cancello anche se e a meno di 4 m dal portoncino. Senza flag resta la regola automatica (>=4 m). Test 125.

### v.1.1.311
Cancello: caselle «Partenza del Tour in casa» e «Partenza del Volo Drone» in fondo al pannello. Il volo demo parte da terra dal cancello con il flag drone.

### v.1.1.315
Demo e Tour: mouse/tocco sul 3D = guida manuale; dopo 3 s di inattività torna la guida autonoma. Distanza standard di partenza del Tour 10 m; dal cancello con flag parte a quella distanza dietro il cancello.

### v.1.1.318
Tour: a fine giro ritorno al punto di partenza (cancello incluso) con percorso attorno ai muri.

### v.1.1.321
Tour: percorso a griglia anche dentro le stanze quando il tratto diretto taglia un muro; l'uscita sceglie una porta realmente collegata all'esterno.

### v.1.1.322-323
Tour: collegamento automatico delle stanze tramite varchi senza porta.

### v.1.1.325
Tour: sguardo inclinato verso il basso sugli oggetti bassi.

### v.1.1.326
Tour demo: porte, cancello e finestre partono chiusi (niente animazione di chiusura iniziale).

### v.1.1.328
Tour: a fine giro, 2 s dopo l'ultimo varco, dissolvenza al nero e uscita. Il passaggio automatico al volo del drone (v.327) è stato rimosso.

### v.1.1.329
Solo nomi: «Volo Drone» (ex Giro attorno alla casa) e «Tour in casa» (ex Tour a piedi).

### v.1.1.330
Tetto a falda singola: la sporgenza continua anche sul lato del colmo (niente più bianco/marrone sovrapposti).

### v.1.1.331
Volo Drone dal cancello: parte fuori area (ingombro cancello + 3 m per lato), decollo verticale, poi orbita.

### v.1.1.332
Tour: distanza di partenza fissa a 10 m, campo nelle Istruzioni rimosso.

### v.1.1.333
Volo Drone: flag di partenza anche sul portoncino; con più punti flaggati scelta casuale a ogni avvio.


## v.1.1.334 (rinomina in Home3Drone)
- Nome interno `Home3Drone` sostituito da `home3drone` (indirizzi, cartella dati, impostazioni salvate nel browser, nome del file esportato). Titolo scheda: Home3Drone.
- I nomi di file immagine senza percorso si cercano in `/config/home3drone/immagini/` (servita come `/home3drone_img/`) quando l'editor e servito dall'integrazione (`/home3drone_app/`).

## v.1.1.335
- Live: un dispositivo collegato si comanda con **doppio tocco/click** (tocco singolo non fa nulla, compare il suggerimento la prima volta). Vale in 2D e in 3D. In Edit un tocco seleziona come prima. Cancelli e porte con comando mantengono la conferma.

## v.1.1.336
- Reticolo del terreno in 3D reso piu robusto sui dispositivi mobili: piano suddiviso in tanti pezzi (non piu due triangoli enormi), calcolo rispetto al centro della pianta, protezione contro divisioni per zero e valori non validi, linee che sfumano quando diventano piu strette di un pixel.
- In **Live** le linee fini (ogni 50 cm) non si disegnano piu: resta il reticolo grosso (ogni 2,5 m). In Edit tutto come prima. Meno lavoro per la scheda grafica.

## v.1.1.337
- Reticolo del terreno in 3D: lo spessore delle linee non si calcola piu con le "derivate" della scheda grafica (inaffidabili su certi telefoni e tablet, ipotesi per le macchie scure a scalini) ma dalla distanza dalla camera. Stesso aspetto, nessuna dipendenza da quella funzione.
- Diagnostica 3D da indirizzo: `?d3=nogrid` (senza reticolo), `oldgrid` (reticolo della v.335), `noshadow` (senza ombre), `pr1` (risoluzione 1x), `noaa` (senza antialias); separabili con virgola, es. `?d3=nogrid,noshadow`.

## v.1.1.338
- 3D, cielo: la sfera del cielo, il sole e la luna sono centrati sulla **camera** (non sul punto guardato). Con lo zoom al massimo non si vede piu la "calotta" blu tagliata e sole/luna non si ingrandiscono avvicinandosi. La direzione resta quella reale (da latitudine, longitudine, data e ora).
- Il terreno resta fermo (ha i fori per i piani interrati) ma ha raggio 550 m invece di 300 m: il bordo scuro si vede molto meno da lontano. Meteo e nuvole invariati.

## v.1.1.339
- 3D, cielo: **luna vera**. Posizione (altezza e direzione) calcolata da data, ora, latitudine e longitudine del sito con una formula astronomica ridotta (verificata: nuove lune, piene e quarti entro 0,02 gradi; eclissi dell'8/4/2024: luna sul sole entro 0,02 gradi). La luna e visibile quando e sopra l'orizzonte, di giorno e di notte.
- **Fase** visiva corretta: il lato illuminato e quello rivolto al sole (crescente, quarti, gibbosa, piena); di notte il lato in ombra si intravede appena (luce cinerea), di giorno e trasparente. Macchie lunari tenui, solo decorative.
- Etichetta dell'ora: aggiunge " · luna N%" (percentuale illuminata) quando il sito ha coordinate.
- Senza latitudine/longitudine resta come prima (luna opposta al sole, piena). Il disco resta piu grande del vero (circa 1,9 gradi) per vedere la fase.

## v.1.1.340
- **Correzione "＋ Piano sotto"**: il nuovo piano veniva inserito prima del piano in uso ma l'indice del piano corrente restava sulla stessa posizione: l'editor non ti portava sul nuovo piano e i dati del piano in uso restavano senza proprietario (errori e schermata vuota con "Tutti i piani"). Ora l'indice scala di uno (anche per Live, Edit e piani visibili in 3D).
- **Riparazione automatica**: una pianta gia rovinata da "Piano sotto" (salvata in Home Assistant o importata da file) viene riallineata al caricamento.

## v.1.1.341
- **Gestione piani in Edit 3D**: nuovo menu «Piani» (solo Edit 3D) con l'elenco dei piani dall'alto; tocca un piano per portarti li, ▲▼ per spostarlo, cestino per eliminarlo (con conferma, annullabile). Non c'e in 2D (resta il menu esistente) ne in Live. Prossimo lotto: aggiungi sopra/sotto e duplica.

## v.1.1.342
- Correzione: il menu «Piani» in Edit 3D si apriva vuoto; ora mostra sempre l'elenco.

## v.1.1.343
- **Sposta piano ▲▼**: i due piani si scambiano di posto; numeri e quote restano alle posizioni (prima il piano 0 seguiva il piano spostato e l'altro finiva interrato). Vale in 2D e in 3D.

## v.1.1.344
- **Piani in Edit 3D**: nel menu «Piani» anche «＋ Sopra», «＋ Sotto» e «Duplica» (sul piano evidenziato), come in 2D.
- **Nomi automatici dei piani**: «Piano terra», «Piano N», «Seminterrato», «Interrato N» seguono il numero del piano; i nomi scelti a mano non cambiano.

## v.1.1.345
- **Elimina piano**: i piani sopra scendono a ridosso di quello rimasto; se si elimina il piano terra, il piano sopra diventa il nuovo piano 0. Indici di Live/Edit/3D riallineati; la conferma lo spiega.

## v.1.1.346
- Diagnosi del «Blocco di terra» con seminterrato: l'errore ora viene catturato e mostrato col messaggio vero; il resto del 3D non si ferma.

## v.1.1.347
- **Correzione dell'errore «Script error.»** alternando «Terreno trasparente» e «Blocco di terra»: due funzioni usavano la stessa proprieta (v3.gt) e il flag del terreno finiva al posto della texture dell'alone delle luci. Ora sono separate.

## v.1.1.348
- **Edit 3D**: toccando un piano nel menu Piani il pannello mostra Nome, Numero, Quota e Altezza del piano; senza selezione mostra il piano evidenziato. Il codice dei campi e condiviso con lo strumento Piani del 2D.

## v.1.1.349
- **Edit 3D**: con il menu Piani aperto la vista mostra temporaneamente tutti i piani e il terreno trasparente (per vedere i seminterrati mentre li gestisci); alla chiusura tutto torna come prima e non viene salvato.

## Esempi di piante
- Cartella `esempi/`: `appartamento_esempio.json` (appartamento arredato di circa 80 m²), anteprima 2D e generatore `genera_case.py` con varianti casuali (seme). Si caricano da «Dati Grezzi Pianta». Nuovo: `villa_esempio.json`, villa su due piani con giardino (muri a mattoni e intonaco, scala a L, tetto a due falde con fotovoltaico, piscina, porticato, recinzione con cancello, serratura e altri dispositivi con entità di esempio), generata da `genera_villa.py`. Si carica come l'appartamento.

## v.1.1.350
- Il menu «Componenti» ora si chiama **«Disegna»** (solo il nome).

## v.1.1.351
- Icona del menu «Disegna»: matita al posto della chiave inglese.

## v.1.1.352
- **Piani interrati in Edit 3D**: il terreno diventa trasparente da solo quando lavori su un piano sotto quota 0 (prima, col pulsante «Terreno trasparente» spento, dei muri del seminterrato si vedeva solo il bordo alto). Sugli altri piani e in Live vale la scelta del pulsante.

### v.1.1.353
Arredi: «Cucina a legna (putagè)» come variante del Caminetto e nuovo arredo «Ripiano» (mensola / piano d'appoggio, con quota da terra regolabile).

### v.1.1.354
Arredi: «Termosifone» (alluminio, ghisa, piastra) con numero di elementi regolabile e collegamento a un'entità `climate` (valvole SONOFF): stato «sta scaldando» e temperatura.

### v.1.1.355
Mobile a cubi: numero di cubi in larghezza e altezza a scelta (1-10).

### v.1.1.356
Sedia: nuova variante «Sgabello alto con schienale e poggiapiedi».

### v.1.1.357
Menu Disegna: campo di ricerca per trovare al volo strumenti, arredi (con variante) e dispositivi.

### v.1.1.358
Tavolo: nuova variante «Penisola» (piano con estremita tonda, blocco e gamba); il Tavolo e ora anche nel gruppo Cucina.

### v.1.1.359
Cucina: nuova variante «Cappa aspirante» (a camino, collegabile a un'entita).

### v.1.1.360
Putagè: canna fumaria fino al soffitto oppure girata verso il muro piu vicino (scelta nel pannello).

### v.1.1.361
Putagè: cerchi rossi da acceso; canna fumaria con gomito tondo (sfera + tubi).

### v.1.1.362
Sgabelli: casella «Schienale» si/no.

### v.1.1.363
Lampadario: stile Moderno / Classico (due livelli con candele).

### v.1.1.364
Nome della stanza: seconda riga con la temperatura (sensore, termostato o termosifone).

### v.1.1.365
Temperatura della stanza: piu spazio tra nome e temperatura.

### v.1.1.366
Bagno: «Lavabo doppio»; doccia con vetri trasparenti e maniglia.

### v.1.1.367
Lavatrice: oblo rotondo (disco con anello in acciaio).

### v.1.1.368
Bagno: «Asciugatrice» (oblo grande, acceso = arancione).

### v.1.1.369
Elettrodomestici: entità «Potenza (W)» con scritta della potenza assorbita sopra l'apparecchio.

### v.1.1.370
Potenza degli elettrodomestici: la scritta compare solo se l'apparecchio e in funzione.

### v.1.1.371
Scritte su frigo/termosifone/elettrodomestici visibili fino a 9 m dalla camera (prima 4,5 m).

### v.1.1.372
Lavabo singolo e doppio: opzione «Mobile sottostante» (nessuno / ante / cassetti).

### v.1.1.373
Porte: nuovo colore predefinito (legno per le interne, marrone scuro per il portoncino), uguale in 2D, pannello e 3D.

### v.1.1.374
Portoncino: colore predefinito rossastro; sul lato esterno (muro con stanza solo da una parte) solo serratura con pomello, maniglia solo all'interno.

### v.1.1.375
Impostazioni > Sito: colore predefinito delle porte interne e del portoncino.

### v.1.1.376
Menu Impostazioni > Colori default (porta interna, portoncino); tolta la riga da Sito.

### v.1.1.377
Menu Impostazioni > Icone dispositivi: dimensione icone (tolta da Sito) e opzione «sensori solo quando rilevano» in Live 2D.

### v.1.1.378
Colori default: muri, pavimento stanze (3D), chioma alberi/cespugli e pini.

### v.1.1.379
Live 2D: nome e temperatura delle stanze con temperatura; tolto il colore pini dai Colori default.

### v.1.1.380
Colori default: finestre e tetti.

### v.1.1.381
Colori default: «Applica a tutti gli elementi…» con conferma e annulla.

### v.1.1.382
Muri: finitura 3D (mattoni, intonaco ruvido, pietra) per singolo muro e come default in Colori default.

### v.1.1.383
Mattoni a vista: malta bianco sporco.

### v.1.1.384
Finitura muri solo sul lato esterno; interno bianco (colore definibile in Colori default).

### v.1.1.385
Fix Live 3D: i muri con finitura non spariscono più (materiali per faccia mantenuti quando si tolgono le testate coperte).

### v.1.1.386
Selettori colore: codice #rrggbb, Copia, incolla codice; indicazione automatico/personalizzato.

### v.1.1.387
Strumenti > Mostra solo: filtro anche per arredi, piante, muri, aperture, stanze, scale, tetti.

### v.1.1.388
Filtro Mostra solo: sfumate anche le scritte delle stanze.

### v.1.1.389
Pannello muro: il colore Auto mostrato è quello vero (recinzione/ringhiera/siepe).

### v.1.1.390
Muro: il colore Auto mostrato è il default di Colori default; «Predefinito» per ogni colore in Colori default.

### v.1.1.391
Layout dei campi colore: nome sopra, controlli sotto (non si sovrappongono più).

### v.1.1.392
Muro con finitura: Colore interno per singolo muro.

### v.1.1.393
Pannello muro con finitura: avviso su quale lato è interno/esterno.

### v.1.1.394
Stanza: opzione «Senza pavimento» per vuoti/doppie altezze.

### v.1.1.395
Scale: struttura «A sbalzo» (gradini a lastra sospesi).

### v.1.1.396
Scala: campi Alzata e Pedata (pedate uguali su tutte le rampe).

### v.1.1.397
Scale a L/U: numero di gradini della 1ª rampa regolabile (la 2ª è il resto).

### v.1.1.398
Pannello scala ordinato in sezioni (Dimensioni, Gradini, Aspetto).

### v.1.1.399
Muri a colore pieno: Colore interno diverso dall'esterno.
- 1.1.400: dispositivo Serratura smart (entità lock.*: chiusa/aperta/bloccata).
- 1.1.401: il Tour in casa spegne gli effetti meteo (ritornano a fine tour).
- 1.1.402: il Tour in casa sale e scende dalle scale e visita anche il piano di sopra (esempi/villa_esempio.json aggiornata: ingresso più profondo).
- 1.1.403: cursore di velocità (×0,5–×2) nella barra del Tour in casa, ricordato sul dispositivo.
- 1.1.404: cursore velocità fino a ×5; demo Volo Drone con la stessa barra (cursore + «Tocca per uscire»).
- 1.1.405: velocità fino a ×10 (tour e demo drone); le barre si alzano sopra la barra del tempo.
- 1.1.406: il selettore «Simula» della demo drone è dentro la barra della demo (niente sovrapposizioni).
- 1.1.407: barre di tour e demo drone in basso a sinistra come la barra del tempo.
- 1.1.408: velocità del tour e del drone mostrate in m/s (tour esatta, drone stimata sull'orbita).
- 1.1.409: velocità 0,5–30 m/s (tour 1,2 e drone 2 m/s di default); in discesa dalle scale lo sguardo si abbassa e si rialza in fondo.
- 1.1.410: il menu demo nelle Informazioni non ripete «Avvia demo…» nell'elenco.
- 1.1.411: la demo drone usa la barra del tempo (parte a 5 min/s, comandabile); eliminato «Giorno in … min».
- 1.1.412: la barra della demo drone si vede anche in modalità kiosk.
- 1.1.413: nel tour a piedi la porta si apre quando la camera comincia a inquadrarla.
- 1.1.414: nel tour demo, al buio, entrando in una stanza si accendono (simulate) le sue luci.
- 1.1.415: nel tour demo, al buio, si accendono anche le luci esterne quando si è fuori casa.
- 1.1.416: voce «Tour in casa» nel menu demo (senza «(demo)»).
- 1.1.417: icone davanti alle voci di gruppo del menu Disegna (Stanze, Struttura, Esterno, Arredi, Energia, Luci, Sensori e telecamere, Comandi, Display).
- 1.1.418: icona a fulmine per il gruppo Energia del menu Disegna.
- 1.1.419: demo drone, eventi simulati dell'antifurto (inserimento, disinserimento, allarme) sul Display antifurto; voce «Antifurto» nel selettore Simula.
- 1.1.420: corretto il riconoscimento del Display antifurto nella demo drone (voce «Antifurto» nel selettore Simula).
- 1.1.421: nuovo arredo Banco da lavoro (gruppo Officina, 3 lunghezze, due cassetti).
- 1.1.422: nuovo arredo Paretina attrezzi (pannello forato con attrezzi appesi) nel gruppo Officina.
- 1.1.423: banco da lavoro con morsa e trapano da banco opzionali (sinistra/centro/destra).
- 1.1.424: maniglie di ridimensionamento (larghezza e profondità) per gli arredi in Edit 2D.
- 1.1.425: sensore di movimento in 3D con cupoletta Fresnel (a parete o da soffitto, automatico).
- 1.1.426: sensori porta/finestra (contatto magnetico) e temperatura (placchetta con display) in 3D.
- 1.1.427: sensore porta/finestra disegnato solo con il corpo (senza magnete).
- 1.1.428: «Sensore porta/finestra» rinominato «Sensore generico» (anche nei filtri; la ricerca lo trova ancora con porta/finestra/contatto).
- 1.1.429: opzione Serratura Smart sulle porte (al posto della maniglia, sul lato scelto).
- 1.1.430: Serratura Smart con entità serratura (colore dello stato), unità riconoscimento viso sul lato opposto, pannello porta riordinato con la sezione serratura in fondo.
- 1.1.431: pannello porta: titolo «Serratura Smart», lati «interno/esterno», riga di divisione tra le sezioni.
- 1.1.432: nuovo dispositivo Hub domotico (monolite/cubo in stile Tars) con scritta da entità e pulsazione da una seconda entità.
- 1.1.433: pulsante «Prova pulsazione» nel pannello dell'Hub.
- 1.1.434: l'Hub in 3D «cammina» (oscilla a passi alterni) quando è attivo e occupa almeno il 20% dello schermo, al posto della pulsazione; in 2D dondola l'icona.
- 1.1.435: andatura dell'Hub più fedele a Tars (busto unito che dondola, lastre esterne a pendolo alternato).
- 1.1.436: scritta dell'Hub trasparente (senza fondo nero del display), con contorno scuro per la leggibilità.
- 1.1.437: «Prova movimento» dell'Hub forza la camminata in 3D anche da lontano.
- 1.1.438: andatura dell'Hub con passi avanti/indietro delle lastre esterne (non più laterale).
- 1.1.439: andatura dell'Hub girata di 90°: gambe che si aprono di lato nel piano dello schermo, come in Tars.
- 1.1.440: andatura dell'Hub: corretto il segno dei passi avanti/indietro e aggiunto il sollevamento del piede in avanti.
- 1.1.441: andatura dell'Hub: coppia esterna avanti insieme mentre la coppia centrale va indietro, e viceversa.
- 1.1.442: la scritta e il led dell'Hub si staccano dal corpo durante la camminata per non essere coperti dalle lastre.
- 1.1.443: doppio clic sull'Hub in Live: avvia uno script di HA, con feedback (toast e led verde/rosso).
- 1.1.444: Hub a livelli: le 4 lastre mostrano 4 entità numeriche con barra e colore dal blu al rosso e etichetta verticale; allarme oltre il 90%.
- 1.1.445: «Prova livelli» con valori fissi; l'Hub cammina solo durante l'esecuzione dello script (tolta l'entità attività e l'allarme al 90%).
- 1.1.446: Hub: retro identico al fronte (scritta, led, livelli) e «Scritta sui lati» con una quarta entità sui fianchi.
- 1.1.447: «Scritta sui lati» dell'Hub: entità (es. indirizzo IP) o testo fisso; corretto lo scambio degli IP per numeri.
- 1.1.448: esito dello script dell'Hub letto con lo stato aggiornato di HA (prima: «nessuna risposta»); led giallo se l'esito non è leggibile.
- 1.1.449: Hub: la barra sotto la scritta si riempie progressivamente mentre lo script è in esecuzione e si chiude con il colore dell'esito.
- 1.1.450: Hub: barra dello script più visibile (bianca al comando, poi colore fluo progressivo).
- 1.1.451: Hub «Cubo»: la scritta sui lati è orizzontale e si rimpicciolisce per starci.
- 1.1.452: Hub in forma «Cubo»: icona a cubo (pianta, pannello, elenchi).
- 1.1.453: Hub: spia in alto da entità (verde/giallo/rosso lampeggiante, inversione) e punto di collegamento a Home Assistant.
- 1.1.454: Hub: firma «IK1ZYQ Roberto Bonetto» sulla faccia inferiore.
- 1.1.455: Hub: firma a tre righe (IK1ZYQ, Roberto Bonetto, motto fluo) lungo le lastre.
- 1.1.456: Hub: firma a quattro righe con i motti «Amate con Entusiasmo» e «Vivete con Curiosità» in fluo.
- 1.1.457: Hub: firma distribuita sotto le quattro lastre (IK1ZYQ, Roberto Bonetto (2026), motti in latino in fluo).
- 1.1.458: opzione «Gabbia di Faraday» sul display antifurto: con allarme inserito la casa è avvolta da una griglia luminosa fluo in 3D (rossa se scatta).
- 1.1.459: gabbia di Faraday a maglie molto più larghe e con i colori dello stato dell'antifurto (arancione in casa/notte, rosso fuori casa/scattato).
- 1.1.460: la gabbia di Faraday lampeggia in rosso quando l'allarme scatta.
- 1.1.461: gabbia di Faraday con maglie ancora più larghe (un terzo di linee in meno).
- 1.1.462: il Tour a piedi sale più piani di fila (terra, primo, mansarda), accetta scale a vista con arrivo fino a 1,5 m fuori da una stanza e avvisa quando ne salta una.
- 1.1.463: maniglie di ridimensionamento anche su Batteria, Lucernario, Display e Fotovoltaico
- 1.1.464: colore del soffitto per stanza (bianco di default), visibile in 3D da sotto il pavimento
- 1.1.465: durante demo e Tour in demo la barra in alto si riduce (via Live/Edit, 2D/3D, impostazioni)
- 1.1.466: durante demo e Tour in demo spariscono anche selettore piani, Inquadra e modalità vista piani
- 1.1.467: in demo e Tour in demo il pannello proprietà si nasconde (e ritorna a fine demo)
- 1.1.468: all avvio della demo si chiudono i menu aperti (Piani) 
- 1.1.469: opzione «Chiedi conferma prima di eseguire» sul doppio tocco dello script dell Hub
- 1.1.470: tasto di uscita da demo e Tour rosso, grande e pulsante
- 1.1.471: «Tour in casa» tolto dal menu 3D; in Informazioni «Avvia demo o tour…» con Volo Drone, Tour a piedi (demo) e Tour a piedi reale
- 1.1.472: «Nomi stanze» spento nasconde i nomi anche in Edit 3D
- 1.1.473: vista esplosa, schermi d ombra invisibili sopra i muri: il sole non entra dagli spazi tra i piani
- 1.1.474: soffitto d ombra invisibile sul piano visualizzato quando sopra ci sono piani non disegnati o tetto nascosto
- 1.1.475: «Ombre arredi» spento: gli arredi ricevono comunque le ombre di tetto, soffitto e muri (prima il sole li illuminava direttamente)
- 1.1.476: il tetto trasparente proietta ombra come quello visibile
- 1.1.477: l alone luminoso a terra delle lampade viene ritagliato sulla stanza e non esce dai muri
- 1.1.478: vista in Live salvata solo sul dispositivo (non piu nella pianta); in Edit resta il predefinito della pianta; ordine pianta < dispositivo < indirizzo; parametro «barra»; Luci on/off solo in Edit
- 1.1.479: vista lotto 2: Arredi/Ombre arredi/Nomi stanze/Meteo/Tetto/Barra nei tre livelli (pianta < dispositivo < indirizzo; nuovi parametri arredi, ombrearredi, meteo); pulsanti «Imposta come vista predefinita» (Edit) e «Ripristina vista predefinita» (Live); in Edit niente autosave della vista; migrazione chiavi vecchie.
- 1.1.480: «Demo Luci on/off»; colore Terreno spostato nei Colori default.
- 1.1.481: «Mostra solo» dinamico (una voce per tipo presente nel piano corrente, con conteggio e ricerca; luci in una voce sola; sezioni Dispositivi / Strutture e arredi).
- 1.1.482: demo/tour: barra in alto nascosta anche nel Tour a piedi reale; il volo drone avviato da Edit torna in Edit allo stop; fermando il tour la vista resta dov'è.
- 1.1.483: icona generica (onde) per il Sensore generico.
- 1.1.484: uscita dal tour con ■ Esci: l'occhio resta dov'era (perno di rotazione a 3 m, non più a 30 cm).
- 1.1.485: fine Tour demo in Live: niente finto evento di allarme e volo della camera.
- 1.1.486: campo Note (max 200 caratteri) su dispositivi e aperture con campo entità.
- 1.1.487: il campo Note compare su qualunque elemento con un campo entità (anche stanze, aree, piscine, arredi).
- 1.1.488: il tour parte sempre con tutti i piani visibili; all'uscita torna il filtro di prima.
- 1.1.489: blocco «Autore» (Roberto Bonetto, IK1ZYQ, vibe coding con Claude) nelle Istruzioni.
- 1.1.490/491: LICENSE (uso non commerciale, IT+EN), THIRD_PARTY_NOTICES.md, AUTORE_E_LICENZA.md; blocco «Licenza e crediti» nelle Istruzioni; tolti i nomi Lock Ultra/Reolink/articolata.
- 1.1.492: esclusione di responsabilità ampliata (sperimentazione per divertimento, nessuna garanzia né manutenzione, nessuna responsabilità per usi o danni).
- 1.1.493: accettazione obbligatoria delle condizioni d'uso al primo avvio (testo completo IT/EN, salvata per dispositivo).
- 1.1.494: barre Volo Drone e Tour a piedi con stile uguale, scritta del tipo di demo, pulsante Esci; «Vista dall'alto» nascosto durante demo/tour.
- 1.1.495: Edit 3D lotto 1 - trascinamento dei dispositivi selezionati direttamente nella vista 3D (backup della 1.1.494 in backup/).
- 1.1.496: Edit 3D lotto 1 - Alt = senza griglia; dispositivo rilasciato dentro un muro portato sulla faccia più vicina.
- 1.1.497: Edit 3D lotto 2 - maniglia di rotazione dei dispositivi nella vista 3D (stesse regole della maniglia 2D).
- 1.1.498: Edit 3D lotto 3 - maniglie di dimensione (larghezza/profondità, colonne/file FV) nella vista 3D.
- 1.1.499: maniglie di dimensione 3D arancioni e più grandi; log errori in console.
- 1.1.500: corretto conflitto di nome (v3.sg = cielo) che impediva le maniglie di dimensione 3D.
- 1.1.501: maniglie 3D (rotazione e dimensione) alla quota mediana della gabbia dell'oggetto selezionato.
- 1.1.502: fotovoltaico sul tetto con maniglie di dimensione (3D e 2D).
- 1.1.503: maniglie di dimensione per hub, camino, palo e piante (2D e 3D).
- 1.1.504: le maniglie 3D seguono la gabbia anche dopo cambi di quota/altezza.
- 1.1.505: Edit 3D lotto 4 - inserimento dei dispositivi dal 3D (menu Disegna visibile, tocco sul pavimento del piano in modifica).
- 1.1.506: luce da lavoro in Edit (mezzogiorno fisso), ora reale in Live/demo/tour.
- 1.1.507: area di presa delle maniglie 3D uguale all'area disegnata (più grandi su touch).
- 1.1.508: maniglie 3D stabili durante il trascinamento (ultima quota buona se l'oggetto è in ricostruzione).
- 1.1.509: Edit 3D lotto 5 - maniglia verde di quota (altezza da terra) per dispositivi, hub, display a parete, ripiani, FV a terra.
- 1.1.510: nome del piano accanto al titolo del pannello (solo con più piani, solo Edit).
- 1.1.511: Live, passando da 2D a 3D (e ritorno) si mantiene l'inquadratura, come in Edit.
- 1.1.512: in Istruzioni la «Diagnostica Segui in 3D» compare solo con eventi o errori.
- 1.1.513: demo/tour non salvano più le entità finte (light.demo_…); ripristino automatico dei dati già contaminati.
- 1.1.514: ✕ accanto ai campi entità del pannello per azzerarli.
- 1.1.515: Annulla/Ripeti non chiudono il pannello se l'elemento esiste ancora.
- 1.1.516: in Edit la luce è neutra da disegno (barra del tempo spenta); sostituisce il mezzogiorno fisso.
- 1.1.517: la demo del Volo Drone rispetta la vista (un piano / fino al piano / tutti): eventi e cancello solo dai piani visibili.
- 1.1.518: il simbolo del rilevamento delle telecamere sta davanti alla telecamera, non sulla figura (3D e 2D).
- 1.1.519: nuovo dispositivo Speaker (media_player): menu Audio, stato Live (riproduzione/pausa, titolo), modello 3D tipo Nest Mini.
- 1.1.520: Speaker: doppio tocco in Live apre la finestra comandi (play/pausa, precedente/successivo, volume, muto).
- 1.1.521: «Appoggia sul piano» per speaker e sensore di temperatura (si posano da soli sul piano dell'arredo sotto).
- 1.1.522: Speaker: onde pulsanti proporzionali al volume in Live 2D e 3D.
- 1.1.523: in Edit la luce da disegno è più morbida (ambiente 0,7 + direzionale 0,4).
- 1.1.524: speaker acceso = pallino verde.
- 1.1.525: opzione stanza «Mostra brano in riproduzione» (Live 2D/3D).
- 1.1.526: arredi «pieni» come livello di partenza (prima neon).
- 1.1.536: la lettura della rete Zigbee si ferma in silenzio se HA non offre callWS.

- 1.1.527–1.1.535: mappa della rete Zigbee (ZHA); note e decisioni in `claude/zigbee-mappa.md` nel progetto. Test 265_zigbee.
- 1.1.537: Zigbee, con utente non amministratore la lettura si ferma; README del repo riscritto per GitHub (quello dei test è in tests/README.md).
- 1.1.538: pannello Proprietà a gruppi colorati e a fisarmonica (blu proprietà, verde acqua Home Assistant, viola volo 3D, arancio aspetto, grigio note, rosa altri blocchi) per dispositivi, aperture, muri, stanze e scale; Note prima di Elimina.
- 1.1.539: pannello Proprietà: pulsante «Apri tutto / Chiudi tutto» (con due o più gruppi) e gruppo «Altro» per le voci senza gruppo (Trasforma in Area, Nascondi in Live 2D…).
- 1.1.540: porte: scelta «Impugnatura» Maniglia / Solo pomello (armadi a muro, ante a scatto).
- 1.1.541: pavimento (3D e 2D) esteso a metà soglia sotto le porte: stanze collegate da una porta senza «buco».
- 1.1.542: porta tipo «Passaggio» (apertura senza anta, con pavimento continuo).
- 1.1.543: pulsante Arredi acceso/spento con memoria dell'ultimo stile; nuovo pulsante «Stile arredi» (pieni/neon).
- 1.1.544: colore stanza «Auto» nel pannello = colore vero del pavimento 3D (prima blu fisso).
- 1.1.545: pannello Proprietà: niente più secondo gruppo «Collegamento Home Assistant» quando c'è la riga Zigbee.
- 1.1.546: pulsante «Incolla» accanto a «Copia»: applica l'ultimo colore scelto.
- 1.1.547: Invio non ripreme più l'ultimo pulsante cliccato (cestino compreso).
- 1.1.548: anche in Edit si ricorda l'ultima vista 3D sul dispositivo (memoria separata da Live); «Ripristina vista predefinita» anche in Edit.
- 1.1.549: «Copia» colore abilita «Incolla» sull'altro elemento.
- 1.1.550: pannello aperture: scelte di tipo prima, poi le misure insieme (Larghezza, Altezza, Davanzale).
- 1.1.551: colori pannello Proprietà: Home Assistant in azzurro del marchio (#03a9f4), proprietà in verde, «Altro» in rame.
- 1.1.552: rete Zigbee: finestra info a sinistra e selezione limitata (Edit).
- 1.1.553: scala «Su soletta».
- 1.1.554: colore esterno muro nel pannello coerente col 3D.
- 1.1.555: maniglie ridimensionamento scala (2D).
- 1.1.557: finitura interno muro.
- 1.1.558: default finitura interno muri.
- 1.1.559: maniglia 2ª rampa scale L/U.
- 1.1.560: Segui allarme: tempi nel menu Drone 3D, volo morbido.
- 1.1.561: camera-drone: inquadratura dall'alto di stanze e porte.
- 1.1.562: il menu Drone comanda sulla sosta.
- 1.1.563: correzione vista dall'alto (piani sopra nascosti) e ripristino robusto.
- 1.1.564: il menu Drone si chiude selezionando un elemento.
- 1.1.565: «Prova» temporanea.
- 1.1.566: «Scaffale» voce propria tra gli arredi, con numero di ripiani.
- 1.1.567: gli oggetti si appoggiano sullo scaffale (Sul piano).
- 1.1.568: gli oggetti si appoggiano anche sullo schedario.
- 1.1.569: anteprima 3D passando sulle voci del menu arredi.
- 1.1.570: anteprima arredi: messaggio se non disponibile, sopra a tutto.
- 1.1.571: anteprima 3D anche nei menu Disegna e Domotica.
- 1.1.572: anteprima anche per strutture (schema) e display con scritta versione.
- 1.1.573: logo del progetto sullo schermo dell'anteprima dei display.
- 1.1.574: Soggiorno: tavolino basso, pouf, scaffale e libreria nel gruppo.
- 1.1.575: anteprima display: rivolto verso chi guarda, ondeggia; antifurto con la sua icona.
- 1.1.576: modelli 3D per interruttore, presa e termostato; anteprima a linee, telecamera livellata, sensori a muro.
- 1.1.577: anteprima di nuovo a colori; display testo con scritta, immagine con logo.
- 1.1.578: Soggiorno: credenza/mobile TV/consolle e tappeto.
- 1.1.579: anteprima 3D anche nell'elenco della ricerca (mouse, frecce, touch).
- 1.1.580: Televisore (display con forma TV e montaggio Appoggiato su piedistallo).
- 1.1.581: WC e bidet ridisegnati (sagoma ovale, WC chiuso senza cassetta).
- 1.1.582: catino del bidet in ceramica (non nero).
- 1.1.583: Sensore presenza (radar a parete, stile Meross), variante del sensore di movimento.
- 1.1.584: sensore presenza ridisegnato sul Meross reale (placca rettangolare, cupola PIR, lente, scritta).
- 1.1.585: scrivendo in un campo del pannello (es. entità) un cambio di stato HA non lo ricostruisce più (perdeva focus e testo).
- 1.1.586: ricerca dei dispositivi/elementi con entità già in pianta (campo di ricerca del menu Disegna: ID entità, poi nome, poi tipo; cambia piano, centra, seleziona, alone lampeggiante).
- 1.1.587: nei pannelli, le sezioni successive della stessa famiglia di colore alternano due tinte (base e chiara); lo stesso nei titoli del pannello Drone.
- 1.1.588: icone «solo quando attivi» in Live 2D per gruppi (Sicurezza, Luci e prese, Audio e video) con tocco per mostrare (10 s, il primo tocco non comanda), tenuta 8 s dei sensori, contatore delle nascoste. Si può tornare indietro rimettendo «Sempre visibili» in Impostazioni › Icone dispositivi.
- 1.1.589: punto interrogativo rosso anche in 3D (Edit e Live) sui dispositivi con entità mancante o non disponibile.
- 1.1.590: icone a tocco anche per Riscaldamento (termostati visibili quando scaldano) e Temperature (sensori nascosti), solo se la temperatura si legge già sotto il nome di una stanza.
- 1.1.591: sensore presenza senza muro vicino ora sta in piedi (lente verso la stanza), non a soffitto con la lente in basso; direzione impostabile con la maniglia in 2D (rotazione).
- 1.1.592: sensori di movimento e di presenza senza muro vicino non sono più da soffitto: stanno in piedi, direzione con la maniglia in 2D.
- 1.1.593: i sensori (movimento/presenza) si possono appoggiare («Sul piano») su arredi e sul televisore, anche con superficie minima; la direzione si sceglie anche a muro (Auto = guarda la stanza); anche speaker e sensore di temperatura si posano sul televisore.
- 1.1.594: la maniglia di quota in 3D sta sopra l'oggetto vero (centro dell'ingombro) anche per i dispositivi a muro (termostato, temperatura, interruttori), non indietro sul punto della pianta.
- 1.1.595: «Appoggia › Sopra» per sensori, speaker e sensore di temperatura: si posano sul punto più alto di qualsiasi arredo sotto (cappa, pensile, colonna, lavatrice, libreria, caminetto…). «Sul piano» resta com'era (piani di lavoro e ripiani).

## 1.1.596 – Anomalie, lotto A: «?» più visibile e scheda dell'anomalia
- 2D (Edit e Live): il «?» diventa un badge rosso rotondo con «?» bianco, più grande e con una lenta pulsazione.
- 3D (Edit e Live): il «?» sta più in alto ed è unito al dispositivo da un filo rosso sottile, visibile anche attraverso i muri.
- Tocco sul «?» (2D o 3D): si apre una scheda chiudibile con nome/tipo, motivo (entità inesistente / non disponibile / sconosciuta), entità, piano e stanza.
- Pulsanti: «Vai al dispositivo» (cambia piano, centra, avvicina, anello) e «Apri proprietà» (solo in Edit).
- Prossimo: lotto B, batteria bassa con «!» e contatore «Segnalazioni».

## 1.1.597 – Forno sotto il piano a induzione
- Il «Modulo induzione» ora ha sotto il piano il forno in 3D: pannello in acciaio, finestra scura, maniglia a barra con due sostegni e tre manopole. Il piano a gas non cambia.

## 1.1.598 – Anomalie: «?» alto con filo, scheda più chiara, «Vai» nel contesto
- 3D: il «?» sta sopra tutta la casa (tutti i piani visibili), collegato al dispositivo da un filo rosso più spesso: si vede anche con la casa completa mentre ruota.
- Scheda anomalia: piano e stanza subito sotto il titolo; si chiude da sola dopo 10 secondi (o con la ×).
- «Vai al dispositivo» (anche dalla ricerca): in 2D inquadra tutta la stanza che lo contiene; in 3D la camera si pone davanti all'elemento dal lato interno della stanza; all'esterno inquadra circa 6 m intorno.

## 1.1.599 – «?» 3D sopra il tetto e «Vai» sul piano giusto
- 3D: il «?» è ora 3 metri sopra il punto più alto della casa (tetto compreso); il filo rosso sale dal dispositivo fino al «?».
- «Vai al dispositivo» in 3D: i piani sopra quello dell'elemento si nascondono (quelli sotto restano, vista esplosa compresa), così si vede il piano giusto. «Tutti» dal menu piani li riporta.

## 1.1.600 – Filo proporzionale e piani ripristinati
- 3D: lo spessore del filo rosso del «?» cresce con la distanza della camera (resta sempre ben visibile, da vicino e da lontano).
- «Vai al dispositivo» non chiude più la scheda (si chiude da sola dopo 10 s). I piani nascosti da «Vai» tornano com'erano alla chiusura della scheda (in Live anche il piano corrente).
- In Edit, con «Apri proprietà» i piani restano nascosti finché l'elemento è selezionato; quando lo deseleziono tornano.

## 1.1.601 – Display: maniglia per l'altezza dello schermo (3D, Edit)
- Il display ha una nuova maniglia arancione sul bordo alto, a sinistra del centro: trascinandola in su/giù cambia l'altezza dello schermo (scatti di 5 cm, Alt = 1 cm, da 10 a 1000). Il bordo basso resta fermo. Disponibile per display a parete, liberi e appoggiati; non a pavimento né sul tetto.
- Tecnico: i test delle maniglie 3D (243, 244, 250, 306) non vedevano più il canvas finto dalla 1.1.596 (`addEventListener`): aggiornati.

## 1.1.602 – Anomalie, lotto B: batteria bassa «!» e «Segnalazioni»
- Batteria bassa: triangolo «!» ambra sotto il 20 %, rosso sotto il 10 % (anche batterie «bassa» binarie). La batteria si trova da sola: è l'entità con classe «battery» dello stesso dispositivo di Home Assistant di una qualsiasi entità collegata all'elemento (registro entità, nessun campo manuale). Compare in 2D e 3D, Edit e Live, con scheda, filo e «Vai» come il «?». Se l'entità è anche non disponibile resta il «?».
- Contatore «⚠ N segnalazioni» (in basso a sinistra della vista, 2D e 3D, Edit e Live): conta tutte le anomalie di tutti i piani; toccandolo si apre l'elenco (nome, piano · stanza, motivo) con «Vai» per ciascuna.
- In pianta/3D al massimo 10 segnali, i più gravi per primi (batteria rossa, «?», ambra); gli altri restano nel contatore e nell'elenco.
- Le anomalie restano visibili anche con «icone solo se attive» in Live.
- Tecnico: aggiornato il test 299 (stub per `fill3`); i test non si fermano più in silenzio.

## 1.1.603 – Soglia batteria, diagnosi e dati del dispositivo Zigbee
- Impostazioni › Icone dispositivi: «Batteria bassa sotto» (predefinito 20 %): ambra sotto la soglia, rosso sotto la metà. Con 100 % si segnalano tutte le batterie, utile per provare.
- Sotto il campo, una diagnosi: quante batterie sono state trovate sui dispositivi con entità collegate, oppure perché non si leggono (Home Assistant non collegato, registro entità non disponibile con questo utente).
- Finestra del collegamento Zigbee: per ogni dispositivo ora anche batteria (colorata con la stessa soglia), ultimo contatto («5 min fa»), segnale proprio (LQI, RSSI), produttore, modello, indirizzo IEEE e nwk.

## 1.1.604 – Direzione del sensore di movimento: pianta 2D = 3D
- Sensore di movimento appoggiato a un muro senza direzione impostata («Auto»): in 3D guarda verso la stanza, ma la maniglia di direzione in pianta indicava sempre il nord. Ora indica la stessa direzione del 3D (normale del muro). Con direzione manuale o senza muro non cambia nulla.

## 1.1.605 – Porta: «Lato maniglie» (porta-finestra su balcone)
- Nel pannello della porta nuova voce «Lato maniglie»: Entrambi i lati (come prima), Solo interna (nessuna maniglia, pomello o placca sul lato esterno), Nessuna. Il lato esterno è quello senza stanza (balcone, area esterna): se non si riconosce, per prudenza non si toglie nulla. Solo 3D; la pianta 2D non cambia.

## 1.1.606 – «Solo interna» funziona su ogni porta
- Correzione: il lato esterno veniva riconosciuto solo per il portoncino, quindi «Solo interna» non toglieva nulla alle altre porte. Ora vale per tutte le porte e rispetta anche il «Lato interno» scelto a mano sul muro.

## 1.1.607 – Porte a due ante: maniglia solo sull'anta destra
- Nelle porte a due ante la maniglia (o il pomello) sta solo sull'anta destra vista da dentro; l'altra si sblocca con un meccanismo non visibile. Il lato «dentro» è l'opposto del lato esterno (balcone, fuori), se non riconosciuto si assume il lato predefinito. Nel pannello, con due ante, nuova voce «Maniglia a 2 ante»: Solo anta destra / Entrambe le ante. Vale anche per la serratura smart e per «Lato maniglie».
- Attenzione: le porte a due ante già disegnate cambiano aspetto (una sola maniglia); «Entrambe le ante» ripristina il vecchio.

## 1.1.608 – Soglia vera sotto le porte esterne
- Sulle porte con un lato fuori da ogni stanza (prato, area esterna, balcone) in 3D compare una soglia di 1,5 cm, larga come l'apertura e profonda come il muro + 2 cm, in marmo chiaro. Nel pannello della porta: «Soglia» (automatica / sì / no) e «Colore soglia» (marmo chiaro, pietra, grigio scuro, cotto, ardesia). Le porte «Passaggio» la hanno solo con «sì». Tra due stanze normali non compare (il pavimento è già unito). La pianta 2D non cambia.

## 1.1.609 – Soglia: ogni metà come la stanza
- La soglia sotto le porte è divisa a metà muro: il lato dove c'è una stanza prende il colore del suo pavimento (le piastrelle arrivano nella soglia), l'altro lato resta in marmo (o nel «Colore soglia» scelto). Tra due stanze, se la soglia è forzata su «sì», ogni metà ha il pavimento della sua stanza.

## 1.1.610 – Soglia semplificata: pavimenti 50/50
- Tolta la soglia dedicata (1.1.608/609) e il suo comando nel pannello: complicava senza bisogno.
- Al suo posto la toppa di pavimento a metà soglia (già usata tra stanze) vale anche verso balcone e aree esterne (erba, ghiaia, autobloccanti, asfalto): sotto la porta metà soglia prende l'aspetto del pavimento da un lato e metà dall'altro. In 2D la toppa c'è anche sul balcone; le aree in 2D non cambiano. Porticati e piscine esclusi.

### 1.1.611 — Soglia: niente sfarfallio in 3D
Le toppe di pavimento a metà soglia erano alla stessa quota del pavimento (e con 3 mm di sovrapposizione) e con le facce laterali complanari agli stipiti: la scheda grafica non sapeva quale disegnare (z-fighting) → riga «tagliata», sfarfallio e due linee sullo spessore del muro. Ora la toppa è 0,4 mm più alta, con polygonOffset e rientrata di 0,5 mm dagli stipiti.

### 1.1.612 — Soglia: tolti rialzo e rientro
Il rialzo di 0,4 mm e il rientro della 1.1.611 aggiungevano una terza riga (gradino sul bordo della toppa e fessure ai lati). Ora la toppa è alla stessa quota del pavimento, senza rientro; la precedenza sul pavimento sotto la dà solo polygonOffset.

### 1.1.613 — Soglia: righe scure d'ombra
Dallo screenshot le righe erano scure e sottili: ombre. Il pavimento proietta ombra e la toppa, alla stessa quota, la riceveva (shadow acne lungo i bordi). Ora la toppa non riceve ombre.

### 1.1.614 — Soglia: ripristinata la 1.1.610
I tentativi 611–613 (rialzo, rientro, niente ombre) non hanno risolto le righe sottili sulle soglie in 3D e le hanno peggiorate; per non complicare il codice per un difetto minimale si torna al codice della 1.1.610.

### 1.1.615 — Icone sottogruppi Domotica + pulizia test
Revisione dell'intera suite (317 test). Trovato un difetto reale: nel menu Domotica l'icona dei sottogruppi era assegnata per posizione; dopo l'aggiunta di «Audio» il gruppo Display non aveva icona (e Audio aveva quella del display). Ora Audio ha l'icona altoparlante e Display la sua. Aggiornati i test 198, 199, 224 (testo «Esci», barra più larga), 242 e 248 (funzioni Zigbee non estratte).

### 1.1.616 — Nome unificato «Home3Drone»
Tolti i residui del vecchio nome «casamia»: commento nel codice, README, DA_VERIFICARE e test (variabile `CASAMIA_HTML` → `H3D_HTML`). Le chiavi di salvataggio del browser erano già `home3drone.*`: nessun dato perso. Restano solo i riferimenti storici ai vecchi percorsi `/config/casamia/` nelle note.

### 1.1.617 — Colonna dei piani
Con più di un piano compare in alto a sinistra (sotto la barra, margine 10 px) una colonna di pulsanti rotondi da 44 px, semitrasparenti (opaci al tocco/passaggio): uno per piano (il più alto in cima), il piano attivo evidenziato; in 3D anche «Tutti», «Esp.» (vista esplosa) e «Sel» (piani scelti). Sostituisce il selettore a tendina della barra (nascosto solo quando i piani sono più di uno) e usa la stessa logica di prima, quindi vale in 2D e 3D, Edit e Live. Con un solo piano non compare. Nascosta nella demo. `flColBuild/flColPos`. Test: 319.

### 1.1.618 — Pulsanti solo icona e ordine dei menu
«Disegna» e «Piani» mostrano solo l'icona (la descrizione resta al passaggio del mouse; l'icona di «Disegna» continua a mostrare lo strumento attivo). Il menu Piani (Edit 3D) ora sta prima delle Impostazioni generali, che chiudono la riga. Test: 320.

### 1.1.619 — Il pannello «Piani» si chiude toccando il vuoto
Lo strumento Disegna › Piani teneva il pannello aperto finché non si cambiava strumento. Ora, in 2D, un tocco su un'area vuota della pianta torna a «Seleziona» e lo chiude, come già per Sito, Colori e Icone. Test: 321.

### 1.1.620 — Strumenti solo icona
Anche il pulsante «Strumenti» (Misura, Copia, Incolla, Duplica…) mostra solo l'icona; descrizione al passaggio del mouse. Test 320 esteso.

### 1.1.621 — Menu della barra: solo icona, senza freccina
Disegna, Strumenti, Piani e Zigbee non mostrano più né la freccina né il nome (Zigbee prima aveva «Zigbee»): come le Impostazioni generali, solo l'icona. Test 320 esteso.

### 1.1.622 — Finestra «Novità»
Toccando la versione (in alto a destra) si apre «Novità»: le ultime 10 modifiche, una riga ciascuna (elenco `NEWS` nel codice: una riga nuova a ogni lotto). Accanto alla versione compare un puntino arancione quando la versione è cambiata, solo in Edit (in Live è nascosto); si spegne aprendo la finestra. Con le novità già viste il tocco apre la guida come prima; «Istruzioni» in Novità e «Novità» nella guida collegano le due finestre. Ultima versione vista salvata in `home3drone.eula_news`; alla prima installazione nessun puntino. Test: 322.

### 1.1.623 — Posizioni dei pulsanti
Il pulsante Seleziona sta ora subito a destra di «Inquadra tutto» (solo Edit 2D, nascosto in Live e 3D come prima). Il menu Zigbee sta prima delle Impostazioni generali; per restare visibile anche in Live e in 3D le regole che nascondono la zona strumenti lo escludono. Test: 323.

### 1.1.624 — La versione riapre sempre «Novità»
Toccando la versione si apre sempre «Novità» (non solo la prima volta dopo un aggiornamento); le istruzioni si raggiungono dal pulsante «Istruzioni» nella finestra. Test 200 e 225 aggiornati (aprono la guida con openHelp()).

### 1.1.625 — Ripristinato il comportamento della 1.1.623
Il tocco sulla versione apre «Novità» solo se ci sono novità non viste, altrimenti la guida (con il pulsante «Novità» per rivedere l'elenco). Tolta la riga 1.1.624 dall'elenco.

### 1.1.626 — Avvio senza lampo di Edit 2D
Dentro Home Assistant la pianta arriva con un po' di ritardo (`haInit`) e fino ad allora si vedeva la vista Edit 2D prima di passare a Live/3D. Ora, se l'indirizzo non contiene `edit`, la pagina parte con la classe `boot` (barra, pianta e 3D nascosti, impostata da un piccolo script subito dopo `<body>`) e la toglie appena la vista scelta è pronta (o dopo 10 s al massimo). Con `?edit` nessun velo. Test: 324 (finge Home Assistant con un iframe e un ritardo di 2,5 s); 222 aggiornato (parte da Edit).

### 1.1.627 — «Caricamento…» e controlli 3D in demo
All'avvio la pagina coperta (classe `boot`) mostra «Caricamento…» al centro. In demo e Tour demo la barra 3D `#fbx` non è più nascosta: restano usabili Pavimenti, Muri trasparenti e Contorni (con i loro cursori); la scelta dei piani (`#fmb`, `#exw`) resta nascosta perché la demo li gestisce da sola. «Vista dall'alto» e il menu della barra alta restano nascosti in demo. Test: 325.

### 1.1.628 — Eventi per piano («Segnala»)
Sul pulsante di ogni piano (colonna a sinistra) compare un puntino rosso (con il numero se gli eventi sono più di uno) quando in quel piano c'è un evento: un dispositivo o un'apertura con «Segui» spuntato che passa ad attivo (movimento, presenza, porta aperta, rilevamento della telecamera…). Resta finché l'evento è attivo e 20 s dopo; sparisce scegliendo quel piano; non compare sul piano già mostrato. Solo in Live, in 2D e 3D; non in demo. Usa lo stesso rilevamento di «Segui eventi» (`followScan` → `evfMark`), quindi nessun nuovo controllo su Home Assistant. Nessun cambio di piano automatico (sarà il lotto «Segui»). Test: 326.

### 1.1.629 — Live 2D: la pianta si adatta alla finestra
In Live 2D, se la pianta è ancora quella adattata da «Inquadra» (non spostata né ingrandita) e la dimensione dell'area cambia (ridimensionamento, rotazione, barra che va a capo, pannello), si riadatta da sola. Se l'hai spostata o zoomata resta dov'è. All'avvio in Live senza parametri ora viene adattata (prima restava la vista salvata in Edit); con `live=1` e al primo assestamento del layout si riadatta (prima poteva restare calcolata sulla barra più alta). In Edit resta il comportamento di prima (si ricentra senza cambiare zoom). Implementato dentro il `ResizeObserver` esistente (`keep`) con `window.FITV`. Test: 327.

### 1.1.630 — immagini nella cartella dei dati
- Le immagini di sottofondo e dei Display ora stanno in `/config/home3drone/immagini/` (la crea l'integrazione), accanto a `pianta.json`; vengono servite come `/home3drone_img/`. Nessun ripiego sul vecchio `/local/home3drone/`: le immagini già usate vanno spostate. `pianta.json` non è esposto.
- Serve aggiornare l'integrazione e riavviare Home Assistant.

### 1.1.631 — più piante
- Ogni pianta è un file in `/config/home3drone/`: `pianta.json` è la «principale» (quella di sempre), le altre sono `pianta_<nome>.json`. L'endpoint dati accetta `?nome=` e c'è l'elenco `/api/home3drone/piante`.
- Nell'editor: Impostazioni generali → «Piante: elenco, nuova, rinomina». Elenco con la pianta aperta segnata ●; tocco su un nome per aprirla (salva prima quella corrente e ricarica); «Nuova»; «Rinomina questa»; ✕ con conferma per eliminare una pianta non aperta. La principale non si rinomina né si elimina.
- L'ultima aperta si ricorda per browser (`home3drone.pianta`). Da URL: `?pianta=nome` apre quella senza cambiare la ricordata; un nome inesistente apre una pianta vuota che NON viene creata finché non si salva qualcosa.
- Nomi: lettere, numeri, spazio, `-`, `_` (max 40); gli altri caratteri vengono tolti.
- Serve aggiornare l'integrazione (`__init__.py`) e riavviare Home Assistant.

### 1.1.632 — menu Drone
- Nel pannello «Drone (Live 3D)» le scritte Parte dopo, Altezza, Distanza, Tempo, Arco non si restringono più: prima «Distanza» veniva coperta dal campo perché la riga andava a capo.

### 1.1.633 — un solo piano
- Con un solo piano il selettore dei piani non compare più nella barra in alto (non serve); con più piani c'è la colonna a sinistra, come prima. Classe `fl1` sul body.

### 1.1.634 — cambio pianta resta in Edit
- Il cambio (e la rinomina) di pianta ricarica la pagina aggiungendo `edit=1` all'indirizzo, così si resta in Edit (senza, all'avvio si va in Live).
- La voce «Piante: elenco, nuova, rinomina» sta subito sotto «Dati» nelle Impostazioni generali.

### 1.1.635 — conferma eliminazione pianta
- Toccando ✕ la riga diventa «Eliminare «nome»?» con i pulsanti «Sì, elimina» (rosso) e «Annulla».

### 1.1.636 — Meteo 3D: errore wxUpdate
- `v3.wxm` serviva sia da modalità meteo (0/1/2) sia da materiale delle nuvole: cambiando modalità (clic su «Meteo») il materiale sovrascriveva il numero e `wxUpdate` dava «Cannot read properties of undefined (reading 'copy')». Il materiale ora è `v3.wxmat`; la modalità non si perde più (prima poteva tornare da sola a «Leggero»).

### 1.1.637 — elenco a scomparsa per le piante
- Al posto della finestra, in Impostazioni generali (sotto «Dati») c'è la voce «Piante» con il nome della pianta aperta e una freccia: tocco per aprire/chiudere l'elenco, che non chiude il menu.
- Riga = nome (tocco: apre la pianta, salvando prima la corrente e restando in Edit); ✎ rinomina nella riga stessa (Invio conferma, Esc annulla; vale anche per le piante non aperte); cestino → la riga diventa rossa «Eliminare «nome»?» con «Elimina» e «Annulla»; «Nuova pianta…» apre un campo nella riga. La principale non ha ✎ né cestino; la pianta aperta non ha il cestino.

### 1.1.638 — nome pianta in alto e file con il solo disegno
- Il nome della pianta aperta compare in alto al centro, sotto la barra, discreto (semitrasparente, non cliccabile). Si vede in Edit e Live, 2D e 3D, ma solo se esistono più piante o se è aperta una non principale; non compare in demo e in kiosk (`?live`) a meno di `comandi`.
- Piante a mano: un file `pianta_<nome>.json` messo in `/config/home3drone/` compare nell'elenco (senza riavvio) e viene letto. Va bene sia il formato di `pianta.json` (`{"ts":…,"s":{…}}`) sia il solo disegno salvato da «Dati»; al primo salvataggio viene riscritto nel formato completo. Nel nome niente punti o simboli (solo lettere, numeri, spazio, `-`, `_`), altrimenti il file viene ignorato.

### 1.1.639 — nome pianta più evidente
- Nel menu il nome della pianta aperta (accanto a «Piante» e nell'elenco) è nel colore di accento.
- Sulla pianta il nome sta in alto a sinistra sotto la barra, 15 px, stesso colore; la colonna dei piani scende sotto di lui quando è visibile.

### 1.1.640 — Duplica pianta e «Dati Grezzi Pianta»
- Nell'elenco Piante ogni riga ha anche «Duplica» (icona copia): la riga diventa un campo con il nome proposto («nome copia», «nome copia 2»…); Invio crea la copia, che resta nell'elenco senza aprirla. Duplicando la pianta aperta si copia lo stato attuale, comprese le modifiche non ancora salvate. Vale anche per la principale.
- La voce «Dati: copia, carica, svuota» ora si chiama «Dati Grezzi Pianta».

### 1.1.641 — Live 2D: inquadra solo il visibile
- `fit()` (Inquadra tutto, avvio e ridimensionamento in Live 2D) non conta più gli elementi con «Nascondi in Live 2D» quando in Live sono nascosti: prima una pianta decorativa o un porticato lontani allontanavano l'inquadratura. Con «Visualizza elementi nascosti per il 2D» = Sì contano come prima; in Edit conta tutto.

### 1.1.642 — Live 2D: cambio piano e inquadratura
- In Live 2D, quando cambia il piano mostrato (colonna dei piani, selettore, URL `piano`), `setLive` inquadra il visibile di quel piano con `fit()`. Se si riseleziona lo stesso piano la vista scelta a mano resta. In Edit il cambio piano non tocca la vista.

### 1.1.643 — scelta rapida dal nome sullo schermo
- Il nome della pianta in alto a sinistra si tocca: si apre un elenco semplice delle piante (la aperta in evidenza, ●) e un tocco apre quella scelta, restando in Edit o in Live come prima. Si chiude con un tocco fuori o con Esc. La gestione completa (rinomina, duplica, elimina, nuova) resta nel menu Impostazioni → Piante.

### 1.1.644 — scelta rapida più leggibile e «Dati Grezzi Pianta»
- Nell'elenco rapido la pianta aperta ha contorno e sfondo azzurro chiaro con il nome in blu (prima la regola generale `.on` dava una fascia blu piena che nascondeva il nome; ora la classe è `cur`).
- La voce del menu «Dati pianta» si chiama «Dati Grezzi Pianta».

### 1.1.645 — il cambio pianta mantiene 2D/3D
- `plReload` scrive in `sessionStorage` (`home3drone.again`) se si era in 3D; `kioskInit` (rami Edit e Live semplice, senza `?live`) lo legge, lo cancella e riapre il 3D con `toggle3D()`. Vale in Edit e in Live; restano invariati modalità (Edit/Live) e, per ora, il resto dello stato 3D (camera e piani visibili tornano al predefinito).

### 1.1.646 — elenco entità proprio (funziona nell'app Home Assistant)
- Il `<datalist>` nativo non si apre nel WebView dell'app companion (cellulare/tablet). Un blocco unico (delegazione degli eventi su `input[list]`) mostra un elenco `#sgl` sotto (o sopra, secondo lo spazio) il campo: si apre toccando il campo, filtra mentre si scrive su codice e nome (più parole = tutte), massimo 40 voci con «… altre N», un tocco imposta il valore e dà `input` e `change` come la tastiera; da PC anche frecce, Invio ed Esc. Si può sempre scrivere a mano. L'elenco nativo viene disattivato sul campo (`list` spostato in `data-dl`).
- Vale per tutti i campi con `<datalist>` (porte, serrature, comandi, batterie, meteo…).

### 1.1.647 — elimina pianta senza perdere il file
Eliminando una pianta il file non viene cancellato: viene salvata una copia `CANC_<nome>_<aammgg-oomm>` nella cartella `/config/home3drone/` (come `pianta_CANC_<nome>_….json`). Per recuperarla, rinomina il file togliendo `CANC_` e la data. Le copie CANC_ non compaiono nell'elenco piante, e un nome nuovo non può iniziare con `CANC_`. Nessuna modifica al server.

### 1.1.648 — elimina pianta: il server rinomina in `.delete`
Eliminando una pianta il server non cancella il file ma lo rinomina in `CANC_pianta_<nome>.json.delete` (se esiste già, con data e ora prima di `.delete`). Nessuno lo legge più: per recuperarlo togli `CANC_` e `.delete`. Il rinomina pianta invece cancella davvero il vecchio file (ha già scritto il nuovo). Con un server non aggiornato la pagina scrive ancora la copia `CANC_<nome>_<data>` del lotto 1.1.647. **Serve aggiornare `__init__.py` e riavviare Home Assistant.**

### 1.1.649 — Live 2D: segui gli eventi tra i piani
Nuova opzione in Impostazioni generali: «Live 2D: segui eventi tra i piani» (No/Sì, di default No, salvata su questo dispositivo). Se è su Sì, in Live 2D, quando un sensore o una porta con «Segui» scatta su un altro piano, la vista passa a quel piano e si inquadra il visibile di quel piano. Regole: se hai scelto tu un piano da meno di 60 s non cambia (resta il puntino rosso); a fine evento la vista resta dove è; non cambia in Edit, in 3D e in demo. Da indirizzo: `seguipiano=1` (o `0`) vale per quella pagina e prevale sull'impostazione salvata, utile per i tablet a muro. Usa lo stesso rilevamento del puntino rosso (nessun nuovo controllo su Home Assistant). Test: 335.

### 1.1.650 — elimina pianta: `CANC_pianta_nome.json`
Il file di una pianta eliminata si chiama `CANC_pianta_<nome>.json` (prima `….json.delete`); se esiste già, con data e ora prima di `.json`. Per recuperarlo togli `CANC_`. Il server non lo legge più. Serve ricopiare `__init__.py` e riavviare Home Assistant.

### 1.1.651 — Live 2D: il nome della stanza compare sempre
In Live 2D il nome della stanza si vedeva solo se la stanza aveva temperatura o brano in riproduzione; ora compare sempre. Si toglie per una stanza con la casella «Nome sul pavimento» nelle sue proprietà, oppure per tutte con l'interruttore «Nomi stanze» del menu 3D. Non compare per piscina, porticato, area e per le stanze nascoste in Live 2D. Test: 336.

### 1.1.652 — nome stanza in Live 2D indipendente dal 3D
Il nome della stanza in Live 2D non dipende più dall'interruttore «Nomi stanze» del menu 3D (con il 3D spento sparivano anche i nomi in 2D). Resta la casella «Nome sul pavimento» della stanza. Test: 336.

### 1.1.653 — pulsante «Vista 2D» con l'interruttore «Nomi stanze»
Nella vista 2D, in alto a destra, c'è un pulsante quadrato (come il pulsante cubo del 3D) che apre un piccolo riquadro con gli interruttori di visualizzazione 2D; per ora «Nomi stanze». Vale in Edit e in Live: spento, il nome della stanza non si vede (in Edit restano i m²). La scelta è salvata su questo dispositivo (`home3drone.nomi2d`); da indirizzo `nomi=0` (o `1`) vale per quella pagina e prevale sull'impostazione salvata. Il riquadro si chiude toccando fuori. Il pulsante non compare in 3D, in demo e nei tablet in modalità kiosk senza comandi. Resta separato l'interruttore «Nomi stanze» del 3D. Test: 337.

### 1.1.654 — Segui allarme: sosta corretta e tempi riordinati
- **Correzione:** quando una porta si richiudeva o un sensore tornava inattivo, `followScan` chiudeva subito l'allarme e la camera ripartiva, senza rispettare la sosta minima (15 s). Ora la camera resta almeno la sosta minima; poi `fwHoldEnd` decide se prolungare o tornare.
- **Sosta massima per porte e sensori** (campo `fp`, predefinito 120 s, indirizzo `permanenzadisp=`): a fine sosta minima, se il dispositivo è ancora aperto/attivo (con stato invertito per le aperture) la camera resta fino a questo limite. Le telecamere restano com'erano (campo `fm`, 600 s).
- **Menu Drone 3D, gruppo «Segui allarme»:** campi numerati 1 Volo, 2 Sosta minima, 3 Sosta massima porte e sensori / telecamere, 4 Ritorno, con i valori predefiniti già scritti; se si svuota un campo vale il predefinito, mostrato in chiaro.
- Test: 338 (nuovo, riproduce anche il difetto sulla versione precedente), 282 aggiornato.

### 1.1.655 — collegamento a Home Assistant a prova di errore
Nel campo «Collegamento a Home Assistant» l'indirizzo si corregge da solo: aggiunge `https://` se manca, toglie percorso, parametri e barre finali (`.../home3drone_app/index.html` diventa l'indirizzo base) e avvisa se è `http` su una pagina `https` o se è diverso da quello della pagina. Dopo **Collega** compare l'esito: verde (collegato, N dispositivi, pianta dal server Home3Drone), giallo (collegato ma la pianta arriva da una vecchia copia del profilo, con il motivo: bloccata dal browser, token non accettato, integrazione non trovata), rosso (token non valido, indirizzo non valido, token mancante). Si chiude con **Chiudi**. Test 339.

### 1.1.656 — icona della pagina
La pagina ha ora la propria icona (favicon, il logo di Home3Drone) incorporata nel file: compare nella scheda del browser e non c'è più la richiesta `favicon.ico` che dava 404 in console.

### 1.1.657 — una sola regola «Appoggiato»
Sensori, speaker, sensori di temperatura, lampade e display usano la stessa regola: si posano sul punto più alto che hanno sotto il centro (margine di 5 cm sul bordo, tappeti ignorati), qualunque arredo o televisore sia. «Quota libera» per ignorare gli arredi. I dispositivi già impostati «Sul piano» restano invariati e mostrano «Sul piano (vecchio)». Test 340 (nuovo), 262 e 307 aggiornati.

### 1.1.658 — niente «vecchio»
Tutti i dispositivi, anche quelli già impostati «Sul piano» o «Sopra», usano la regola «Appoggiato»; la scritta «Sul piano (vecchio)» è stata tolta. Nel pannello restano «Appoggiato» e «Quota libera». Test 340 e 307 aggiornati.

### 1.1.658–1.1.659
- 1.1.658: tolta la scritta «Sul piano (vecchio)»; tutti i dispositivi usano «Appoggiato».
- 1.1.659: in Edit l'elemento selezionato resta selezionato passando da 2D a 3D e viceversa (con più elementi la selezione si azzera; in Live si azzera come prima). Test 341.

### 1.1.660 — appoggiato non si incolla al muro
Il sensore di temperatura (e ogni dispositivo con «Appoggiato» che si posa su un arredo) in 3D resta dove lo hai messo e non si sposta più sulla faccia del muro vicino. Senza appoggio, o con «Quota libera», i sensori a meno di 40 cm da un muro restano a parete come prima. Test 342.

### 1.1.661 — direzione per i dispositivi non a muro
Sensore di temperatura, interruttore, presa e termostato non vincolati a un muro (appoggiati su un arredo, o senza muri a meno di 40 cm) hanno la maniglia di direzione in 2D e in 3D (la stessa del sensore di movimento) e, per la temperatura, il campo Direzione nel pannello. A muro restano come prima (guardano da soli la stanza). Test 343.

### 1.1.662
Passando da 2D a 3D con un elemento selezionato (Edit), la vista 3D si centra sull'elemento invece che sul centro dello schermo.

### 1.1.663
Lo speaker ha la maniglia di direzione (2D e 3D) e il campo Direzione.

### 1.1.664
«Appoggiato» segue i singoli pezzi dell'arredo: sul gradino della cappa il dispositivo si posa sul gradino, non in cima alla canna.

### 1.1.665
Anche la prima pianta («principale») si può rinominare dall'elenco delle piante. Il server tiene il nome in `predefinita.txt`; i dati restano in `pianta.json`. «principale» resta un alias del nome predefinito.

### 1.1.666
In una nuova installazione la prima pianta si chiama «Casa Mia» (prima «principale»); si può rinominare. «principale» resta un alias valido.

### 1.1.667
Tolto l'alias «principale»: la pianta predefinita (file `pianta.json`) ha solo il suo nome, di base «Casa Mia». Chi aveva indirizzi con `?pianta=principale` li aggiorna a mano.

### 1.1.668
Tutte le piante sono file `pianta_NOME.json`, anche la prima; `predefinita.txt` contiene il nome di quella da aprire quando non se ne chiede una precisa. Rinominare una pianta cambia il nome del file. Nessuna migrazione automatica: chi aveva già `pianta.json` lo rinomina a mano in `pianta_NOME.json` e scrive NOME in `predefinita.txt`.

### 1.1.669
Tolta la migrazione automatica di `pianta.json` (non serve prima del rilascio).

### 1.1.670
I ritocchi alla vista fatti da un dispositivo (meteo, arredi, tetto...) sono salvati per pianta e per modo (Live/Edit): cambiando pianta si ritrovano quelli di quella pianta oppure il predefinito. Rinominando una pianta si spostano con lei. I ritocchi salvati con la versione precedente non vengono riletti.

### 1.1.671
Telecamere: se il campo inclinazione è vuoto vale 25 gradi (prima automatica, 8 per il citofono). «Vista predefinita» si chiama ora «aspetto della pianta» (pulsanti, messaggi, manuale).

### 1.1.672
Il citofono senza inclinazione scritta resta a 8 gradi (ripresa da vicino); le altre telecamere 25.

### 1.1.673
Proprietà della stanza: il suggerimento sui vertici («cerchio vuoto su un lato = nuovo vertice») non sta più sotto il pulsante Prova; ora è in fondo, vicino a «Elimina vertice», e si vede solo in 2D.

### 1.1.674
Menu e proprietà rivisti uno per uno: tolto «Deseleziona» (per deselezionare si tocca Selezione); «Duplica» ed «Elimina» in fondo a tutti i pannelli (il tetto ha ora Elimina); «Altezza da terra» al posto di «Quota da terra» e «Altezza» per sensori, luci e telecamere; aiuto telecamera corretto (inclinazione vuota = 25°, citofono 8°); la maniglia in pianta dice «Rotazione» per batteria, hub e arredi e «Direzione» per gli altri; aiuto «Appoggia» anche per scrivania e lampada articolata; menu Impostazioni: «Dati grezzi della pianta», «Sito e bussola», «Mostra elementi nascosti in Live 2D»; aiuto del tetto più corto.

### 1.1.675
Sottofondo della pianta: accanto al nome del file c'è «Sfoglia». Sceglie l'immagine dal dispositivo (PNG, JPG, WEBP o GIF, massimo 8 MB) e la carica nella cartella `/config/home3drone/immagini/` tramite il nuovo indirizzo `POST /api/home3drone/immagine` (JSON con `nome`, `dati` in base64, `sovrascrivi`). Il server controlla estensione e contenuto, tiene solo il nome del file (niente cartelle) e se esiste già risponde 409: l'editor chiede se sostituirlo. Serve aggiornare `__init__.py` e riavviare Home Assistant.

### 1.1.676
Menu Impostazioni: «Dati grezzi della pianta» è ora un sottomenu di «Piante» (in fondo all'elenco). Le voci sono divise in gruppi con intestazione colorata, con le stesse famiglie di colore delle sezioni delle proprietà: Pianta (verde), Aspetto (arancio), Live e volo (viola), Home Assistant (azzurro), Aiuto (grigio).

### 1.1.677
Sensore di movimento con effetto «Cono»: prima in pianta comparivano due maniglie di direzione (quella del sensore, corta, e quella del cono, lunga) che non si muovevano insieme. Ora per il sensore di movimento c'è una sola direzione: il cono guarda dove guarda il sensore, la maniglia lunga cambia direzione e portata e si vedono solo quella e le due arancioni dell'apertura. Porta e interruttore hanno ancora la direzione del cono a parte.

### 1.1.678
Pannello «Icone dispositivi»: il nome «Batteria bassa sotto» si sovrapponeva al campo (colonna del nome troppo stretta per colpa dell'unità lunga). Le spiegazioni ora sono in una riga a parte sotto il campo, e in tutti i pannelli la colonna del nome non scende sotto il 40% della riga.

### 1.1.679
Sottofondo della pianta: con il solo nome del file l'immagine non compariva (icona di immagine rotta) anche se il controllo diceva «Immagine trovata». Il controllo cercava il file in `/home3drone_img/`, il disegno invece accanto alla pagina. Ora usano lo stesso indirizzo.

### Prova: Trova muri (pagina separata)
`www/trova_muri.html` (aperta da `/home3drone_app/trova_muri.html` o direttamente dal computer) legge una planimetria (foto o scansione), cerca i tratti con una trasformata di Hough, abbina le coppie di linee parallele dei muri a doppia linea e disegna l'asse del muro. Si regolano sensibilità, lunghezza minima e spessori, si calibra la scala con due punti noti, si cancellano o aggiungono muri e si esporta una pianta JSON da caricare in «Dati grezzi della pianta». Per ora non crea porte, finestre e stanze, e non è nell'editor: serve a mettere a punto le soglie prima di integrare.

Pulizia (lotto 2): dopo il riconoscimento, i muri paralleli vengono allineati, i tratti sulla stessa retta vengono uniti anche attraverso le porte («Salto massimo da unire») e gli estremi vengono portati all'incrocio con i muri vicini, così gli angoli sono chiusi. Si disattiva con la casella «Pulizia».

Porte e finestre (lotto 3): lungo l'asse di ogni muro la pagina cerca i tratti senza muro più lunghi di «Apertura minima». Se dentro il tratto ci sono righe del telaio è una finestra (blu), altrimenti una porta (verde). Con «Porta/finestra» tocchi un'apertura per scambiarne il tipo, con «Cancella» la elimini. L'esportazione le scrive in `openings` (posizione e larghezza; altezze standard).

Porte, secondo passo: se un muro finisce, dopo uno spazio libero (fino a «Porta massima») ne riprende un altro e accanto al vuoto c'è il disegno dell'anta, il muro viene prolungato e il vuoto diventa una porta.

Stato: la funzione «Trova muri» è archiviata. Non è collegata all'editor e `trova_muri.html` resta solo come pagina di prova, perché senza un'intelligenza artificiale il risultato richiede troppe correzioni a mano.

### 1.1.680 — Cambio piano automatico in Live 2D più rapido e regolabile
- L'attesa prima del cambio automatico di piano passa da 60 a 10 secondi e conta dall'ultimo tocco, spostamento o zoom sulla pianta (oltre che dalla scelta del piano). Ogni tocco fa ripartire l'attesa.
- Nuova sezione «Comportamento 2D» in Impostazioni, con «Live 2D: segui eventi tra i piani» e «Cambio piano automatico: secondi senza toccare» (0 = cambia subito; salvato su questo dispositivo).
- Il puntino rosso sul pulsante del piano è più grande e lampeggia (sempre, senza tener conto della riduzione animazioni del dispositivo).
- Test 358 (nuovo) e 335 (aggiornato).

### 1.1.682 — Menu Impostazioni: «Comportamento 2D» e «Comportamento 3D»
Il gruppo «Live e volo» si chiama ora «Comportamento 3D», in coppia con «Comportamento 2D». Il contatore «Segnalazioni» (batteria bassa, entità non disponibili) resta sempre visibile finché le anomalie ci sono: sono guasti da sistemare, non avvisi da archiviare.

### 1.1.683 — Riquadro della telecamera su evento: doppio tocco e chiusura automatica
- In Live 3D, il riquadro con l'immagine della telecamera che scatta si ingrandisce alla massima dimensione (16:9) con un doppio tocco o doppio clic, e torna com'era con un altro doppio tocco. Con uno ingrandito, gli altri riquadri restano nascosti.
- Se lo tocchi resta visibile N secondi dall'ultimo tocco (di base 30; Impostazioni, Comportamento 3D, «Telecamera su evento: chiudi dopo», 0 = sparisce a fine evento), anche a evento finito. Se l'evento continua e non tocchi, dopo N secondi si chiude e resta chiuso fino al prossimo evento nuovo.
- Ingrandito, l'immagine si aggiorna ogni secondo invece che ogni 2,5.
- Test 360.

### 1.1.685 — Riquadro della telecamera: zoom con due dita
- Zoom dell'immagine con due dita (da 1 a 6 volte) o con la rotella del mouse; con un dito si sposta l'immagine ingrandita; un doppio tocco per ridurre il riquadro riporta lo zoom a 1.
- Il tocco sul riquadro è gestito prima di ogni altro comando della pagina, così non può chiuderlo per effetto di altri gestori.
- Torna la regola della 1.1.683: se lo tocchi resta visibile N secondi dall'ultimo tocco anche a evento finito; se non lo tocchi sparisce a fine evento (o dopo N secondi se l'evento continua).

### 1.1.686
Menu Impostazioni: dentro Home Assistant la voce «Collegamento a Home Assistant» resta ma non è modificabile e dice «già collegato» (prima spariva lasciando l'intestazione vuota). Fuori da Home Assistant è come prima. Test 361.

### 1.1.688
Selezione multipla: tolto il colore a gruppo (i muri hanno anche finiture e trame, e in 3D l'effetto era diverso dal 2D). Con più elementi selezionati restano il conteggio, lo spostamento trascinando, Duplica ed Elimina. Il colore si cambia sul singolo elemento. Test 362.

### 1.1.935 — Telecamere: faretto solo da campo
Nel pannello del tocco lungo il faretto compare solo se è indicato nel campo «Faretto» della telecamera; la sirena si trova dal dispositivo.

### 1.1.934 — Intensità colore stanze: slider
L'intensità del colore delle stanze in 2D si regola con uno slider da 0 a 100 a passi di 5, con anteprima mentre si trascina.

### 1.1.933 — Telecamere: icone nel pannello azioni
Nel pannello del tocco lungo sulla telecamera i pulsanti sono icone: lampadina gialla o grigia per il faretto, campanello per la sirena (spunta rossa per confermare, stop per fermarla), cursori per regolare.

### 1.1.932 — Telecamere: tolti gli infrarossi
Il pannello del tocco lungo sulla telecamera elenca solo faretto e sirena. I led infrarossi non vengono più proposti, per non spegnerli per errore.

### 1.1.931 — Telecamere: X di chiusura
Il riquadro con l'immagine della telecamera ha una X in alto a destra per chiuderlo (2D e 3D).

### 1.1.930 — Telecamere: solo faretto, infrarossi, sirena
Il pannello del tocco lungo sulla telecamera elenca solo faretto, led infrarossi e sirena (quando il dispositivo li ha). Sirena con conferma; faretto e infrarossi con un tocco.

### 1.1.929 — Telecamere in Live: immagine e azioni
Doppio tocco sulla telecamera = apre o chiude il riquadro con l'immagine (anche in 2D). Tocco lungo = pannello con le azioni del dispositivo (faretto, sirena, interruttori, pulsanti), con conferma per ciò che non è una luce. Il doppio tocco non accende più il faretto.

### 1.1.928 — Intensità colore stanze 2D
Nei Colori default c'è «Intensità colore stanze (2D)», in %, subito sotto «Pavimento stanze (3D)». Regola quanto si vede il colore delle stanze in 2D (di partenza 20%, prima era 14%); in 3D il pavimento resta a colore pieno.

### 1.1.927 — Aiuto terreno corretto
Scheda di aiuto «Terreno (3D)» corretta: il terreno si scurisce con il buio solo con «Luce reale» accesa in Live.

### 1.1.926 — Aiuto corretto: tour, demo, colori
Corrette le schede di aiuto del tour a piedi e della demo (cursore velocità e «■ Esci» nella barra in basso) e aggiunto «Ripristina predefiniti» nella scheda dei colori.

### 1.1.925 — Scheda Zigbee e cursore in 3D
In 3D, se il mouse si ferma subito dopo un movimento veloce, la scheda del nodo Zigbee e il cursore a manina compaiono comunque. Test del fotovoltaico aggiornato.

### 1.1.924 — Pulizia interna
Tolta la vecchia funzione che travasava le regolazioni di vista delle prime versioni: non veniva più usata. Non cambia nulla per l'utente.

### 1.1.923 — Pulsanti automatici in Live
In Live (2D e 3D) i pulsanti dei piani, i Comandi e il nome della pianta partono nascosti, compaiono al tocco o al movimento del mouse e dopo 10 secondi senza toccare si nascondono di nuovo; in 3D anche la barra parte nascosta. Si spegne in Impostazioni o con controlliauto=0 nell'indirizzo.

### 1.1.922 — Avvio senza suggerimenti
All'avvio con l'indirizzo Live, durante «Caricamento…» non compare più per qualche secondo «Tocca un elemento per modificarlo…».

### 1.1.921 — Scritta icone nascoste
In Live 2D la scritta «N nascoste · tocca» non copre più i pulsanti Comandi e le Segnalazioni: se si sovrapporrebbe, sta subito sopra.

### 1.1.920 — Segnalazioni accanto ai comandi
Con i pulsanti di comando in basso l'etichetta delle segnalazioni sta alla stessa altezza e di fianco (a destra con «Sotto a sinistra», a sinistra con «Sotto a destra» o «Sotto»), senza sovrapporsi; se di fianco non c'è posto va sopra. La colonna dei piani lascia lo spazio ai comandi.

### 1.1.919 — Posizione dei pulsanti di comando
Nuove posizioni «Sotto a destra» e «Sotto a sinistra» e parametro nell'indirizzo posizionecomandi=auto, sinistra, destra, sotto, sottodestra, sottosinistra, che vince su quello salvato nella pianta.

### 1.1.918 — Colonna dei piani in modo a parete
In modo a parete (indirizzo con live) la colonna dei piani non riserva più 36 px per il nome della pianta, che in quel modo non si vede: ha più spazio e mostra tutti i piani.

### 1.1.917 — Finestre piccole (scheda iframe)
In una finestra bassa i pulsanti dei piani si riducono (da 44 a 30 px) o scorrono se sono troppi, e salgono quando la barra automatica sparisce. L'etichetta delle segnalazioni diventa «⚠ N» e si sposta accanto alla colonna dei piani invece di coprirla.

### 1.1.916 — Barra automatica in Live 3D
In Live 3D la barra in alto si dissolve dopo 10 secondi senza toccare lo schermo e riappare al tocco o al mouse, così la vista 3D è più grande. Interruttore «Barra automatica» nel menu 3D (acceso di partenza, si ricorda); nell'indirizzo barraauto=0 la spegne.

### 1.1.915 — Interruttore «Luce reale»
Nel menu 3D c'è l'interruttore «Luce reale», spento di partenza e memorizzato come gli altri comandi: spento, anche in Live la vista 3D ha la luce neutra e chiara dell'Edit, senza buio la sera; acceso, segue il sole e l'ora vera. Compare solo con latitudine e longitudine nel Sito. Parametro nell'indirizzo: lucereale=1.

### 1.1.914 — Cursore dopo il clic
Dopo un clic su un elemento cliccabile in Live il cursore resta la mano col dito, senza dover muovere il mouse.

### 1.1.913 — Cursore del mouse
Sul PC il puntatore cambia secondo ciò che stai facendo: mano chiusa mentre sposti o ruoti la vista, croce a frecce mentre trascini un elemento, mano col dito in Live sopra un dispositivo o un cancello che risponde al clic. Col tocco non cambia nulla.

### 1.1.912 — Aiuto in linea: campi dei dispositivi
Aggiunte schede per fotovoltaico, batteria, stazione meteo, tenda da sole, display e telecamera.

### 1.1.911 — Aiuto in linea: porte, stanze e aree verificate
Verificate le schede di porte, stanze, aree: aggiunte pannello, impugnatura, cerniera, passaggio, balcone e porticato (pali, tende).

### 1.1.910 — Aiuto in linea: muri, scale, tetti verificati
Verificate le schede di muri, scale e tetti: aggiunte sgancio, larghezza, gradini 1ª rampa, spessori, palo e ringhiera della chiocciola.

### 1.1.909 — Aiuto in linea: luci verificate
Verificate le schede delle luci: «Appoggia» solo per lampade da scrivania, «Sito e bussola», nuova scheda inclinazione del faretto esterno.

### 1.1.908 — Aiuto in linea: sensori verificati
Verificate le schede dei sensori nell'aiuto in linea; aggiunta «Entità umidità» e il display del sensore di temperatura.

### 1.1.907 — Manuale cap. 13 verificato
Verificato il capitolo 13: corrette le date della cronologia del manuale (molte risultavano 8 dicembre) e la data in copertina.

### 1.1.906 — Manuale cap. 1 verificato
Verificato il capitolo 1: aggiunti i doppi tocchi di Inquadra tutto (3D) e sul vuoto (Live).

### 1.1.905 — Manuale cap. 3 verificato
Verificato il capitolo 3: schema delle cartelle completo e caricamento immagini con Sfoglia.

### 1.1.904 — Licenze a posto
Aggiunto il testo ufficiale della licenza Apache 2.0 (richiesto per le icone MDI) in LICENSES/ e nello zip di installazione.

### 1.1.903 — Manuale cap. 12 verificato
Verificato il capitolo 12: condizioni della licenza, file dei componenti di terzi; LICENSE e THIRD_PARTY_NOTICES ora anche nello zip di installazione.

### 1.1.902 — Manuale cap. 11 verificato
Verificato il capitolo 11: viste con login, file pubblici, token nell'indirizzo, https.

### 1.1.901 — Manuale cap. 10 verificato
Verificato il capitolo 10: corretto il nome della finestra per importare le piante, file CANC_ con data e ora, aggiornamenti.

### 1.1.900 — Manuale cap. 9 verificato
Verificato il capitolo 9: Sito e bussola (luce proiettata, riquadri telecamere, durata prove), Sottofondo, Colori default, Icone dispositivi (cinque gruppi, soglia batteria), tempi di Telecamera su evento e Cambio piano automatico; ordine dei gruppi corretto.

### 1.1.899 — Manuale cap. 8 verificato
Verificato il capitolo 8: menu opzioni 3D completato (vista dall'alto, tetto, piani, arredi, meteo), sezione drone con missione e POI, Zigbee (Solo Zigbee, ricerca, elenco nodi, scurisci), nome «Diagnostica sviluppatore».

### 1.1.898 — Manuale cap. 7 verificato
Verificato il capitolo 7 (piante multiple e dati): menu Piante, stella predefinita, file CANC_, Dati grezzi. Aggiunte le regole del nome (40 caratteri) e il fatto che l'elenco funziona solo dentro Home Assistant.

### 1.1.897 — Manuale: Appoggiare i dispositivi
Verificata la sezione «Appoggiare i dispositivi»: regola del punto più alto, direzione e quota libera coincidono con il codice. Corretto l'elenco dei dispositivi (sensore di movimento, telecomando a 4 tasti) e aggiunte le scelte di lampade e display.

### 1.1.896 — Manuale cap. 4 verificato
Verificato il capitolo 4: scorciatoie, Forma libera, Vista 2D e gruppi del menu Disegna coincidono con il codice. Corrette le voci: Albero (non Pianta), Faretto esterno, Telecomando 4 tasti, gruppo Computer.

### 1.1.895 — Guida indirizzi allineata
Verificato il capitolo 6 (uso con indirizzo): tutti i parametri del manuale esistono nel codice con gli effetti descritti. La guida che si apre toccando la versione ora elenca anche pianta, arredi, ombrearredi, meteo e tetto.

### 1.1.894 — Manuale e aiuto allineati (cap. 5)
Verificato il capitolo 5: i comandi di luci, prese e interruttori in Live sono con il doppio tocco (manuale e aiuto dicevano un tocco); il collegamento aggiunge http:// o https://.

### 1.1.893 — Manuale corretto
Manuale: il pacchetto contiene la cartella home3drone (non custom_components); la vista 3D nera non dipende più da internet (three.js ha il file locale); paragrafo per spostare le piante su un nuovo Home Assistant.

### 1.1.892 — Piante: dove sono salvate
Nel manuale (capitolo 10) c'è il paragrafo su dove sono salvate le piante (config/home3drone, accanto a configuration.yaml), backup, file CANC_ e passaggio a un nuovo Home Assistant.

### 1.1.891 — Display del sensore di temperatura
In 3D Live, con la vista molto vicina al sensore di temperatura, il suo display mostra il valore (es. 21,5°). Con l'entità umidità facoltativa, nel pannello del sensore, alterna la temperatura (4 s) e l'umidità (2 s). Da lontano e in Edit il display resta spento.

### 1.1.890 — Doppio clic nel vuoto (Live)
In Live, un doppio clic (o doppio tocco) in un punto completamente vuoto della vista 2D o 3D inquadra la pianta, come il pulsante di centratura. In Edit e su qualsiasi elemento non fa nulla.

### 1.1.889 — Tasto destro in 3D su Linux
Su Linux il tasto destro trascinato ora sposta la vista anche in 3D: prima il menu del browser, che su Linux parte alla pressione, interrompeva il trascinamento.

### 1.1.888 — Selezione che non copre la presenza
In 3D, una stanza selezionata con presenza (vera o «Prova») mantiene il pavimento acceso e mostra la selezione come contorno azzurro. Corretto il testo di aiuto sulla «Prova» (è temporanea).

### 1.1.887 — Bordo luminoso della presenza
Nelle proprietà della stanza la scelta «Mostra presenza con» (colore, bordo luminoso ambra, colore e bordo) rende visibile la presenza anche su telefono, in 2D e in 3D.

### 1.1.886 — Finestra di ricerca Zigbee stabile
La finestra «Cerca» della rete Zigbee non sparisce più quando si apre la scheda di un collegamento (conflitto di nome tra le due finestre).

### 1.1.885 — Solo Zigbee senza effetti
In «Solo Zigbee» spariscono onde, pulsazioni, aree di presenza, coni delle telecamere e onde degli speaker, in 2D e 3D.

### 1.1.884 — Solo Zigbee 3D senza nomi
In «Solo Zigbee» in 3D i nomi delle stanze e le altre scritte non ricompaiono più muovendo la camera.

### 1.1.883 — Ricerca Zigbee in finestra
La ricerca nella rete Zigbee sta ora in una finestra mobile a destra (riducibile), visibile con la rete accesa; gli anelli sono magenta per non confonderli con l'animazione.

### 1.1.882 — Ricerca nella rete Zigbee
Nel menu della rete Zigbee il campo «Cerca» cerchia in giallo i nodi il cui nome, modello o entità contengono le parole scritte (2D e 3D); elenco con il piano e tocco per andarci.

### 1.1.881 — Pannello si riapre con lo stesso strumento
In Edit, premendo di nuovo lo stesso strumento con il pannello Proprietà chiuso, il pannello si riapre («Seleziona» no).

### 1.1.880 — Avviso «Solo Zigbee» corretto
L'avviso sotto «Solo Zigbee» ora dice la verità: restano sospesi l'inseguimento eventi della camera-drone e i pallini di evento sui piani; le segnalazioni sono attive.

### 1.1.879 — Zigbee: velo al 55%
Il velo di «Scurisci il resto della rete» passa a 55% (prima 40%, poi 75%).

### 1.1.878 — Icona sul titolo Proprietà
Il titolo «Proprietà» del pannello ha davanti la stessa icona a cursori del pulsante in alto.

### 1.1.877 — Zigbee: velo più scuro
Il velo dell'opzione «Scurisci il resto della rete» è ora più scuro (75% invece di 40%) e con linee un po' più larghe.

### 1.1.876 — Cursori del menu 3D
I cursori del menu 3D (Pavimenti, Muri trasparenti, Distanza piani…) hanno binario e pallino disegnati dall'app, uguali in ogni browser e tema.

### 1.1.875 — Zigbee: scurisci il resto durante l'animazione
Nuova opzione nel menu Zigbee (spenta di partenza): durante l'animazione di un nodo, collegamenti e nodi non coinvolti si scuriscono un poco con dissolvenza, in 2D e 3D.

### 1.1.874 — Telecomando coricato
Il telecomando a 4 tasti ha la proprietà «Appoggia»: Appoggiato lo posa coricato sul mobile che ha sotto (scrivania), con Quota libera o senza mobile sotto resta in piedi a parete.

### 1.1.873 — Telecomando 4 tasti ridisegnato
Il telecomando a 4 tasti è ora una placchetta quadrata di 5 cm con un tasto per lato e un cerchietto al centro, in 3D e nell'icona 2D.

### 1.1.872 — Entità event (telecomandi)
Un'entità event «sconosciuta» (finché non premi un tasto) non genera più «!», e l'orario dell'ultima pressione non compare più accanto al simbolo. Scheda d'aiuto del telecomando con il consiglio sull'entità.

### 1.1.871 — Telecomando 4 tasti
Nuovo dispositivo «Telecomando 4 tasti» nel menu Domotica › Comandi (variante dell'interruttore, per esempio il telecomando Zigbee IKEA): entità event, sensor, binary_sensor o button; modello 3D con quattro tasti; se è un nodo ZHA compare nella rete Zigbee.

### 1.1.870 — Solo Zigbee spegne gli arredi
Entrando in «Solo Zigbee» gli arredi 3D si spengono se erano accesi; uscendo (o spegnendo la rete) tornano com'erano.

### 1.1.869 — Prestazioni → Diagnostica sviluppatore
In Informazioni il pulsante «Prestazioni» e il titolo della sua finestra si chiamano ora «Diagnostica sviluppatore»; resta al suo posto.

### 1.1.868 — Aiuto Rete Zigbee: sintesi
La scheda principale «Rete Zigbee» ora riassume cosa aspettarsi (non tempo reale, percorso probabile, LQI, offline, utente amministratore).

### 1.1.867 — Aiuto Zigbee più completo
Nei dettagli lunghi dell'aiuto Zigbee: la mappa non è in tempo reale (ZHA rilegge ogni minuto, tabelle dei vicini come fotografia), percorso dell'animazione probabile, LQI asimmetrico, dati scartati, dispositivi a batteria che dormono, serve utente amministratore.

### 1.1.866 — Drone riapre il pannello; Solo Zigbee senza nomi stanze
«Drone: orbita automatica» apre il pannello anche se era chiuso. In 2D con «Solo Zigbee» spariscono anche nomi, temperature e m² delle stanze.

### 1.1.865 — Segnali raggruppati anche in 3D
In 3D i segnali che si sovrappongono sullo schermo diventano un solo segno col numero, ricalcolato a ogni movimento della camera. Toccandolo la camera si avvicina. Tolto il limite di 10 segni.

### 1.1.864 — «Solo Zigbee» 3D: aperture a linee
In 3D con «Solo Zigbee» le porte e le finestre che sono nodi si vedono solo come linee (spigoli), non piene.

### 1.1.863 — Segnalazioni anche in «Solo Zigbee»
Con «Solo Zigbee» le segnalazioni (batteria bassa, non disponibile) restano visibili sui nodi; si sospende solo l'inseguimento della camera-drone.

### 1.1.862 — Titolo «Proprietà» sul pannello
Il pannello delle proprietà ha ora il titolo «Proprietà» in testa, per capire subito cos'è.

### 1.1.861 — Segnali raggruppati secondo lo zoom (2D)
In pianta 2D i segnali (batteria scarica, «!», «?») vicini tra loro diventano un solo segno col numero; con lo zoom si separano e toccando il gruppo si ingrandisce sui suoi segnali. Il vecchio limite di 10 segni vale ora solo in 3D.

### 1.1.860 — Aiuto: demo/tour e Prestazioni
Schede d'aiuto per «Avvia demo o tour…» e per la finestra Prestazioni (Misura in uso, Dove va il tempo, Copia); il riquadro dell'aiuto sta sopra le finestre.

### 1.1.859 — Aiuto: speaker e Prova
Schede d'aiuto per l'entità dello speaker (onde in Live) e per il pulsante Prova, che mostra stati d'esempio.

### 1.1.858 — Aiuto dei display
Schede d'aiuto per Montaggio, Sporgenza e Aggiorna ogni dei display.

### 1.1.857 — Aiuto: Nascondi in Live 2D, palo, pino
Schede d'aiuto per «Nascondi in Live 2D», per il palo (montaggio di telecamere e stazioni meteo) e per gli addobbi del pino.

### 1.1.856 — Aiuto fotovoltaico e auto
Schede d'aiuto per fotovoltaico (potenza, kWp) e auto (entità di carica, in carica, collegata; tipo).

### 1.1.855 — Aiuto della stazione meteo
Scheda d'aiuto per le entità della stazione meteo: facoltative, elenco proposto per tipo, conversione automatica delle unità.

### 1.1.854 — Aiuto dei dispositivi
Schede d'aiuto per sensori, interruttore, presa, serratura, termostato e telecamera: entità giuste, cosa compare in Live, rilevamenti, effetto 2D, volo.

### 1.1.853 — Apri/Chiudi tutto, Scala e Stazione meteo
Il menu Disegna ha «Apri tutto» e «Chiudi tutto»; Scala e Stazione meteo si aprono sulle loro varianti, con anteprima.

### 1.1.852 — Arredi: elenco delle varianti
Nel menu Arredi ogni arredo con varianti (Letto, Tavolo, Sedia, Cucina…) apre un elenco con le sue varianti, ciascuna con la sua anteprima.

### 1.1.851 — Arredi con varianti nel menu
Letto, divano, armadio, cassettiera, comodino, termosifone, scaffale e ripiano hanno una voce per ogni variante nei sottomenu Arredi, ciascuna con la sua anteprima a destra.

### 1.1.850 — Anteprima arredi centrata
L'anteprima di un arredo singolo (pouf, sedia…) torna centrata sulla base.

### 1.1.849 — Aiuto delle luci
Il pannello delle luci ha le sue schede d'aiuto: stato, entità, intensità, raggio, appoggio, striscia LED, segui in 3D.

### 1.1.848 — Luce generica e anteprima varianti
La prima luce del menu si chiama «Luce generica»; l'anteprima degli arredi con varianti le mostra tutte affiancate e ferme, con i nomi.

### 1.1.847 — Aiuto arredi con entità
Schede di aiuto per gli arredi collegabili a un'entità.

### 1.1.846 — Aiuto chiocciola, balcone, porticato, area
Schede di aiuto per chiocciola, balcone, porticato e area.

### 1.1.845 — Aiuto tetto
Schede di aiuto per il pannello Tetto.

### 1.1.844 — Aiuto scala e piscina
Schede di aiuto per i pannelli scala e piscina.

### 1.1.843 — Aiuto pannello Stanza
Schede di aiuto per il pannello Stanza.

### 1.1.842 — Aiuto: titoli di gruppo
Rimesse le schede dei titoli di gruppo Struttura, Esterno ed Energia.

### 1.1.841 — Aiuto: altre voci tolte
Tolte altre 20 schede ovvie del menu Disegna (in tolte.txt).

### 1.1.840 — Aiuto più snello
Tolte le schede ripetitive o ovvie; i testi generici stanno sui titoli dei gruppi del menu Disegna. Le voci tolte sono in manuale/aiuto/tolte.txt.

### 1.1.839 — Aiuto cancello e serratura
Schede di aiuto per cancello, portone garage, caselle dei tour e serratura smart.

### 1.1.838 — Aiuto porte e finestre
Schede di aiuto per i pannelli di porte, passaggi e finestre.

### 1.1.837 — Aiuto pannello Muro
Schede di aiuto per il pannello Muro (e recinzione, ringhiera, siepe).

### 1.1.836 — Aiuto piani 3D
Schede di aiuto per i comandi dei piani in 3D.

### 1.1.835 — Aiuto menu vista 3D
Schede di aiuto per i 18 comandi del menu della vista 3D.

### 1.1.834 — Aiuto Piani
Scheda di aiuto per il pannello Piani.

### 1.1.833 — Aiuto Colori e Icone
Schede di aiuto per i pannelli Colori default e Icone dispositivi.

### 1.1.832 — Simboli delle segnalazioni
Batteria bassa = simbolo batteria (ambra/rossa); non disponibile = «!» rosso.

### 1.1.831 — Aiuto: Zigbee
Le voci del menu Zigbee (rete, struttura, solo Zigbee, animazioni, legenda, elenco nodi) e la riga «Zigbee:» del nodo collegato hanno la scheda di aiuto. Aggiornare anche aiuto.json.

### 1.1.830 — Segnalazioni per le aperture
Porte, finestre, cancelli e portoni con un'entità collegata (per esempio i contatti Zigbee) segnalano «?» se l'entità non è disponibile e «!» con la batteria bassa, in 2D, 3D e nell'elenco Segnalazioni (prima lo facevano solo i dispositivi). Il tetto del limite di 10 segnali in pianta resta.

### 1.1.829 — Faretto esterno
Nuova luce «Faretto esterno», nel menu Disegna dopo Applique esterno: si appoggia al muro più vicino e illumina verso l'esterno, in avanti e in basso (inclinazione regolabile, raggio predefinito 12 m). Aggiornare anche aiuto.json.

### 1.1.828 — Aiuto: pannello Sito
Le voci del pannello Sito (latitudine, longitudine, nord, luce proiettata, riquadro telecamere, durata prove, bussola) hanno la scheda di aiuto; il riquadro e il pulsante «?» sono viola. Aggiornare anche aiuto.json.

### 1.1.827 — Aiuto: posizione del riquadro
Il riquadro di aiuto si posiziona a sinistra del pannello Proprietà, di lato al menu aperto (dove c'è più posto) e sotto la barra per i pulsanti in alto; si chiude al clic su altro. Aggiornare anche aiuto.json.

### 1.1.826 — Aiuto automatico, F1 interruttore
Con «?» acceso (o F1) la spiegazione compare da sola passando il mouse su una voce e cambia con essa; resta ferma se il puntatore è sul riquadro; l'icona del pulsante sta prima del titolo. F1 accende e spegne gli aiuti. Aggiornare anche aiuto.json.

### 1.1.825 — Drone: tetti ostacolo; aiuto con icona
Il drone non attraversa più i tetti: li aggira o ci passa sopra, con la stessa distanza di sicurezza di muri e pavimenti (non vale se il tetto è nascosto nella vista 3D). Nella scheda di aiuto compare l'icona del pulsante accanto al titolo. Aggiornare anche aiuto.json.

### 1.1.824 — Aiuto: schede del drone
Le schede di aiuto del drone (orbita, missione, POI, percorso, segui allarme) sono state riscritte per esteso, con paragrafi ed elenchi; il riquadro scorre se il testo è lungo. Aggiornare anche aiuto.json.

### 1.1.823 — Aiuto: barra, Disegna, impostazioni
Le voci della barra in alto, del menu Disegna (strutture, esterni, arredi, energia, dispositivi), degli strumenti e delle impostazioni generali hanno ora il suggerimento breve (con «?» acceso) e la spiegazione completa (F1). Aggiornare anche aiuto.json.

### 1.1.823 — Aiuto: barra, Disegna, impostazioni
Le voci della barra in alto, del menu Disegna (strutture, esterni, arredi, energia, dispositivi), degli strumenti e delle impostazioni generali hanno ora il suggerimento breve (con «?» acceso) e la spiegazione completa (F1). Aggiornare anche aiuto.json.

### 1.1.822 — Suggerimenti su ogni voce
Il pulsante «?» in barra accende o spegne i suggerimenti su ogni voce: mouse sopra (o tocco prolungato sul tablet) e compare una riga di spiegazione con «F1: dettagli». F1 apre la spiegazione completa. Lo stato e' ricordato. Testi nel file aiuto.json (da copiare accanto a index.html).

### 1.1.821 — Aiuto con F1
Sul PC porta il mouse su un campo, flag, pulsante o voce di menu e premi F1: compare la spiegazione, senza attivare nessuna modalita' e senza eseguire nulla. Si chiude con Esc, ✕ o un clic fuori. Il pulsante «?» resta per il tablet.

### 1.1.820 — Aiuto: i menu restano aperti
Con un menu aperto (impostazioni, livelli…) toccando «?» il menu non si chiude piu': in modalita' aiuto ne puoi toccare le voci per leggerle senza eseguirle.

### 1.1.819 — Aiuto con il pulsante ?
Nuovo pulsante «?» nella barra in alto. Attivalo e tocca un campo, un flag o un pulsante: compare la spiegazione e la voce NON viene eseguita. Si esce con ✕, con ? o con Esc. I testi sono nel nuovo file aiuto.json (caricato solo al primo uso, pochi KB); in questo primo lotto sono spiegate le voci del drone. Le voci senza testo mostrano la descrizione breve che hanno gia'.

### 1.1.818 — Drone: velocita', POI in corso, altezza
Campo «Velocita'» (m/s) per la missione: la durata di ogni tratto diventa lunghezza/velocita'; vuoto = secondi per tratta come prima. Nel pannello dei POI la riga del POI in corso e' evidenziata in giallo. In Edit 3D l'altezza della camera e' sempre visibile sotto il pulsante 3D.

### 1.1.817 — Icona drone
Il pulsante del drone nel menu 3D ha ora l'icona di un drone (quadricottero) al posto dell'aereo.

### 1.1.816 — Drone: sosta per POI e altezza camera
Ogni POI ha il suo campo «sosta» (vuoto = la sosta predefinita). Il pannello spiega che i tempi dell'orbita valgono solo con meno di 2 POI. In Edit 3D, accanto a 2D/3D, compare «Alt. x,x m»: altezza della camera dal suolo.

### 1.1.815 — Drone: Prova missione e POI numerati
Nel pannello dei POI c'e' «Prova missione»: parte subito dal POI 1 anche in Edit, senza Live e senza attesa, e un tocco la ferma. Mentre il pannello drone e' aperto (o durante la prova) i POI compaiono numerati in 3D e quello verso cui il drone sta andando e' evidenziato in giallo.

### 1.1.814 — Drone: passaggio dritto dalle aperture
Prima di attraversare una porta o finestra il drone si allinea sull'asse dell'apertura (fino a 2,6 m dentro la stanza), gira lo sguardo verso di essa e la attraversa dritto, al centro.

### 1.1.813 — Drone: POI in alto sopra la casa
Trovato con la tua pianta reale: il POI 3 (camera a ~37 m sopra la casa) veniva considerato dentro una stanza del primo piano, quindi il drone cercava la porta e scendeva attraverso tetto e solai. Ora una camera sopra il tetto non usa le porte.

### 1.1.812 — Drone a 2 m dalla struttura
Quando gira intorno alla struttura il drone tiene almeno 2 m da muri e pavimenti; controllata anche la traiettoria diretta tra due POI (prima poteva scendere dall'alto attraverso i pavimenti).

### 1.1.811 — Il drone evita anche i pavimenti
Tra due POI a piani diversi il drone non attraversa piu' le solette: cerca un punto libero fuori dagli ingombri dove salire o scendere e mostra «Evito ostacolo..ricalcolo rotta». Tolta la voce «Duplica pianta corrente» (c'era gia' l'icona per riga).

### 1.1.809 — Il drone evita i muri
Nel volo tra i POI, se la retta tra due punti di vista attraversa un muro, il drone calcola un giro intorno (distanza di sicurezza dai muri, porte come prima) e mostra «Evito ostacolo..ricalcolo rotta». Con un allarme il volo resta diretto.

### 1.1.808 — Menu 3D e pulsanti di comando
Il menu 3D (cubo) aveva livello 12 contro 25 della colonna dei pulsanti di comando, che lo copriva: ora sta sopra. Le etichette «Arredi» e «Stile arredi» venivano scritte solo al primo tocco: ora subito.

### 1.1.807 — Pannello Sito: riga a due campi
Nel pannello Sito la riga con due campi (Riquadro telecamere e nel volo) usciva dal pannello o andava a capo con la griglia a tre colonne: ora sono due righe normali.

### 1.1.806 — Registro eventi lenti
Il rapporto Prestazioni inizia con la versione e contiene «Eventi lenti» (ultimi 2 minuti, oltre 120 ms): disegno con variazione di shader e luci (ricompilazione), ricostruzione scena, aggiornamento Live.

### 1.1.805 — Ombre: rinfresco adattivo
L'intervallo del rinfresco periodico delle ombre è 8 volte il costo misurato (da 0,9 a 6 s): sul tablet, con luci puntiformi con ombre (6 disegni ciascuna), niente scatto ogni secondo.

### 1.1.804 — Unione: materiali condivisi
I pezzi il cui materiale è citato da animazioni non sono più esclusi: si uniscono solo con pezzi che hanno la stessa istanza di materiale, che il blocco continua a usare.

### 1.1.803 — Unione: pezzi dei clic inclusi
Le liste hit (solo raggio dei clic) non frenano più l'unione e vengono riscritte sul blocco unito; il rapporto aggiunge «pezzi semplici ancora citati da».

### 1.1.802 — Motivi dei pezzi non uniti
Il rapporto Prestazioni elenca, per la riga «unione pezzi fermi», i motivi per cui i pezzi restano separati (struttura, animazioni, trasparenti, materiali diversi).

### 1.1.801 — Unione dei pezzi fermi e pulizia di Prestazioni
Dopo ogni ricostruzione della scena i pezzi fermi, opachi e senza identità di dispositivi e arredi si fondono in blocchi (stesso gruppo, stesso materiale): stessi pixel (test), meno chiamate di disegno. Con ?d3=nomerge si disattiva. Il rapporto Prestazioni mostra pezzi→blocchi. Rimossi «Prova riduzioni» e «Misura a mano».

### 1.1.799 — Live aspetta mentre muovi la vista
Gli aggiornamenti Live non ricostruiscono la scena mentre ruoti o fai zoom in 3D; si applicano appena ti fermi (al massimo dopo 5 s).

### 1.1.798 — Ombre solo quando servono
La shadow map non è più ridisegnata a ogni fotogramma: rotazione e zoom più leggeri su tablet. Con ?d3=shauto si torna al comportamento precedente.

### 1.1.797 — Avviso al primo ingresso in 3D
Al primo ingresso in 3D compare subito un avviso mentre l'app compila shader e carica texture; il rapporto Prestazioni mostra quanti shader sono stati compilati.

### 1.1.796 — Diagnosi del ritardo 2D→3D
Il rapporto Prestazioni elenca le attività lunghe dell'ultimo minuto e il tempo dal tocco su 3D al disegno sullo schermo.

### 1.1.795 — Fasi del passaggio 2D→3D nel rapporto
Il rapporto Prestazioni elenca quanto dura ogni fase dell'ingresso in 3D.

### 1.1.794 — Live più leggero su tablet
Dopo un aggiornamento costoso il timer Live aspetta 6 volte il suo costo prima del successivo (max 5 s); le scritte 3D usano un intervallo proporzionale al loro costo.

### 1.1.793 — Scritte ricalcolate ogni 120 ms
occLabelsT chiama occLabels (raggi contro le strutture) al massimo ogni 120 ms e programma un ultimo ricalcolo a 130 ms dalla fine del gesto. Misura automatica e profilo ora passano da draw3 (coalescitore) come l'app vera. Dati reali del PC dopo la 1.1.792: da 6 a 25-27 fps. Test 424.

### 1.1.792 — Un solo disegno 3D per fotogramma
draw3 ora aggiorna subito la camera (posizione e matrici) e rimanda il disegno pesante (draw3Core: etichette, cielo, render) al fotogramma successivo, una volta sola comunque quante volte sia richiesto. Su un PC reale il disegno veniva richiesto ~6,5 volte per fotogramma (150 ms invece di 22). size3 disegna subito. Test 423; tutti i test con il 3D reale ripassati.

### 1.1.791 — Prestazioni: profilo in movimento
«Dove va il tempo» ora ha due parti: le funzioni chiamate da draw3 (12 disegni fermi) e il profilo di tutta l'app durante 3 s di rotazione automatica (ogni funzione globale avvolta, tempo delle chiamate più esterne), con il confronto codice/fotogramma e il giudizio «dentro o fuori dal codice». Tutto ripristinato a fine misura. Test 422.

### 1.1.790 — Prestazioni: dove va il tempo
«Dove va il tempo» avvolge per 12 disegni le funzioni chiamate da draw3 (qMarkScale, meteoSpVis, arrVis, wxMove, skyP, occLabels, camMon, rd.render e quelle aggiunte da altri moduli) e mostra le 8 più costose; poi ripristina tutto. Nato dal primo dato reale (PC con GTX 1080 Ti: disegno puro 16 ms, fotogramma completo 90 ms). Test 422.

### 1.1.789 — Prestazioni: misura automatica e guidata
Prestazioni: «Misura in uso (automatica)» (la camera la muove l'app: rotazione, zoom, spostamento, 4 s ciascuno, camera poi ripristinata; ripetibile, non include il costo del tocco) e «Misura a mano» (guidata in tre passi, timeout 20 s, Salta/Fine). Statistiche per gesto. La finestrella è in basso. Test 422.

### 1.1.788 — Prestazioni: prova senza finestra
«Prova riduzioni» nasconde la finestra Prestazioni mentre gira (contatore in alto con la prova in corso) e la riapre con i risultati; non serve chiuderla a mano. Test 422 esteso.

### 1.1.787 — Pannello senza cache vecchia
Il pannello «Home3Drone» nel menu laterale di HA carica index.html?v=VERSIONE (letta da manifest.json): dopo un aggiornamento il browser non riusa la pagina vecchia. Solo per la voce di menu; chi apre un indirizzo salvato a mano senza ?v= può ancora vedere la copia in cache (Ctrl+F5).

### 1.1.786 — Prestazioni: misura in uso senza finestra
«Misura in uso» nasconde la finestra Prestazioni per 6 secondi (contatore in alto) per poter muovere la vista, poi la riapre con i risultati. Test 422 esteso.

### 1.1.785 — Prestazioni: autodiagnosi
Pulsante «Prestazioni» nella guida (tocca la versione): dati di dispositivo e scena, «Prova riduzioni» (risoluzione 1×, senza ombre, senza lampade, senza scritte e aloni, senza rete Zigbee, tutto insieme; ripristina tutto) e «Misura in uso» (6 s di fotogrammi veri), con «Copia». Serve a decidere dalle misure dove ottimizzare per i dispositivi lenti. Test 422.

### 1.1.784 — Manuale: camera-drone
Il manuale (sezione Rete Zigbee) dice «camera-drone» come l'avviso del menu.

### 1.1.783 — Avviso Solo Zigbee: camera-drone
L'avviso sotto «Solo Zigbee» ora dice «inseguimento eventi della camera-drone».

### 1.1.782 — Avviso sotto Solo Zigbee
Nel menu Zigbee, sotto «Solo Zigbee», un avviso giallo ricorda che sospende inseguimento eventi, «?» e pallini dei piani. Test 419 esteso.

### 1.1.781 — Pulsante Zigbee on/off
Il pulsante Zigbee: un tocco accende/spegne la rete (colorato se accesa), doppio tocco apre il menu opzioni anche a rete spenta (il singolo tocco parte dopo 0,26 s). Il manuale ha ora la sezione «Rete Zigbee» con la distinzione tra dati in tempo reale (stati), fotografia (collegamenti e LQI, ogni 60 s) e stima (percorso). Test 421.

### 1.1.780 — Luci nascoste in modalità Zigbee
Con «Struttura + Zigbee» e «Solo Zigbee» le luci accese non si vedono più: niente luce proiettata in 2D, niente luci e aloni in 3D. Test 419 esteso.

### 1.1.779 — Niente sagoma piscina in modalità Zigbee
In 3D con «Struttura + Zigbee» o «Solo Zigbee» il terreno del Cielo non ha più il foro della piscina: la vasca nascosta non lascia più la sua sagoma. Test 419 esteso.

### 1.1.778 — Arredi nascosti in Struttura + Zigbee
In «Struttura + Zigbee» 2D gli arredi non restano più sfumati ma spariscono del tutto (già così in 3D). Test 419 esteso.

### 1.1.777 — Solo Zigbee senza pezzi di muro
In «Solo Zigbee» 3D le porte e finestre che sono nodi non mostrano più i pezzi di muro sopra e sotto: resta solo l'infisso. Test 419 esteso.

### 1.1.776 — Animazione live Zigbee
Nel menu Zigbee, sezione «Animazione live»: due caselle (cambi di stato, già accesa; aggiornamenti di valore, spenta). Il nodo che si aggiorna si illumina per 3 secondi con anello pulsante e puntino che corre lungo il percorso probabile fino al coordinator (padre del sensore e minor numero di salti: ZHA non dice la strada reale). Con «Solo Zigbee» sono sospesi inseguimento eventi del drone, «?» e pallini rossi dei piani. Test 420.

### 1.1.775 — Solo Zigbee
Nel menu Zigbee «Solo struttura + Zigbee» diventa «Struttura + Zigbee» e si aggiunge «Solo Zigbee»: struttura, stanze, arredi e dispositivi non Zigbee nascosti del tutto in 2D e 3D; restano nodi, porte/finestre che sono nodi e rete. Le due voci sono esclusive e ricordate. Test 419.

### 1.1.774 — Zigbee: nodo evidenziato al passaggio
Il nodo sotto il mouse ha un anello giallo (2D e 3D, segue zoom e vista), utile con due nodi vicini. Test 418.

### 1.1.773 — Zigbee 3D: etichette e passaggio sui cerchi
Etichette a due righe senza tagli; il passaggio del mouse cerca il cerchio che si vede (prima finestre e porte spesso non rispondevano con la vista inclinata). Test 417.

### 1.1.772 — Zigbee 3D: collegamenti verso piani nascosti
Se l'altro nodo è su un piano nascosto, tratto con freccia su/giù e etichetta «nome · piano». Test 416.

### 1.1.771 — Scheda del «?» vicino al «?»
La scheda delle segnalazioni compare vicino al «?» (sopra o sotto, con freccia) e lo segue; fuori vista resta in basso. Test 415.

### 1.1.770 — Palo: Nascondi in Live 2D
Il palo ha la casella «Nascondi in Live 2D» come camino, alberi e stazione meteo. Test 414.

### 1.1.769 — «Segui eventi» ricordato
Il pulsante del volo del drone si ricorda per dispositivo (browser); `segui=0/1` nell'indirizzo vince, ora anche senza `live`. Test 413.

### 1.1.768 — Stazione sul tetto e tetto nascosto
Con il tetto nascosto la stazione meteo poggiata sul tetto sparisce in 3D come il camino. Test 412.

### 1.1.767 — Campi entità larghi
Col pannello proprietà allargato anche i campi ID/entità si allungano (solo CSS, nessun cambio al pannello standard). Test 411.

### 1.1.766 — «Albero»
L'elemento esterno «Pianta» (albero, cespuglio, pino) si chiama ora «Albero»: menu, filtro, elenchi e pannello. Test 410.

### 1.1.765 — Pannello proprietà allargabile
Maniglia sul bordo del pannello (da 900 px, in Edit): 260-720 px, ricordata su questo dispositivo, doppio clic per 300. Test 409.

### 1.1.764 — Valori meteo da lontano (correzione)
Il controllo dell'occlusione delle etichette 3D riaccendeva la finestrella dei valori anche da lontano; ora la rispetta. Test 408 esteso al flusso 3D reale.

### 1.1.763 — Valori meteo solo da vicino (3D)
La finestrella coi valori della stazione in 3D compare entro 4,5 m dalla camera o con la stazione selezionata. Test 408.

### 1.1.762 — Incolla segnalato
Dopo l'incolla la pianta inquadra l'elemento con anello giallo pulsante; da un'altra pianta va in zona vuota a destra, da un altro piano resta nello stesso punto. Test 407.

### 1.1.761 — Stazione meteo: montaggio
Su palo (come le telecamere, pulsante «Alla cima del palo») o sul tetto (come il camino, altezza dal tetto); altrimenti da terra. Test 406.

### 1.1.760 — Correzione scritte stanze con stazione meteo
Con una stazione WS69 in pianta le scritte delle stanze diventavano enormi zoomando (SVG sbilanciato); corretto. Test 405.

### 1.1.759 — Stazione meteo WS90
Secondo modello nel menu *Domotica › Sensori e telecamere*: **Stazione meteo WS90** (Ecowitt con anemometro a ultrasuoni, senza coppe: schermo a 4 lamelle, anello, sezione con i trasduttori, calotta con rete in cima e freccia arancione della direzione del vento). L'altra voce si chiama ora **Stazione meteo WS69** (pluviometro, braccio e coppe). Le entità sono le stesse; in 2D il WS90 è un simbolo rotondo con la rete e la freccia del vento. Test 404.

### 1.1.758 — Stazione meteo: flag 2D e valori da vicino
Aggiunto «Nascondi in Live 2D» (come gli altri elementi) e i valori sotto il simbolo compaiono solo con zoom abbastanza vicino o a stazione selezionata; il simbolo resta sempre visibile.

### 1.1.757 — Stazione meteo più leggibile in 2D
Simbolo più grande e contrastato: pluviometro con anello nero dell'imbuto, braccio grigio spesso, anemometro con tre bracci e tre coppe nere, freccia arancione del vento più evidente, valori sotto.

### 1.1.756 — Stazione meteo in Domotica
La Stazione meteo è nel menu **Domotica › Sensori e telecamere** (non più in Esterno). Corretto l'errore «Anteprima 3D non disponibile» al passaggio del mouse sulla voce (il modello usava la scena 3D principale, che nell'anteprima non esiste). Test 403 aggiornato con la prova dell'anteprima.

### 1.1.755 — Stazione meteo
Nuovo elemento **Stazione meteo** nel menu *Domotica* (tipo Ecowitt WS69: pluviometro con imbuto nero, schermo a lamelle, braccio con sensori UV/luce, anemometro a tre coppe e banderuola, su palo).
- **Entità** (tutte facoltative): temperatura, umidità, pressione, vento, raffica, direzione vento, pioggia oggi, intensità pioggia, indice UV, luminosità. Conversioni automatiche in °C, km/h, hPa e mm (m/s, mph, nodi, °F, inHg, Pa…).
- **Pianta (2D)**: simbolo dall'alto con la freccia arancione che indica da dove viene il vento (tiene conto del nord impostato in Sito) e i valori sotto.
- **3D**: modello completo a quota regolabile, etichetta con i valori, banderuola orientata e coppette che girano più veloci col vento.
- **Prova**: sequenza sereno → vento → temporale → pioggia → notte.
- Senza entità mostra valori d'esempio in Edit. Test 403.

### 1.1.754 — Pannello display: spiegazioni a riga intera
Nel pannello dei display (testo e immagine) le spiegazioni di «Struttura» (Visibile/Trasparente), «Bifacciale», «Adattamento» e «Scritta stato» erano nella stessa riga dei pulsanti e restavano schiacciate in una colonna stretta, tagliate con la barra di scorrimento orizzontale. Ora ognuna va su una riga a parte. Test 402.

### 1.1.753 — Tappeto eliminato
Il tappeto (rettangolare, rotondo, passatoia) è stato tolto del tutto: menu, ricerca, disegno 2D/3D e tipo.

### 1.1.752 — Luci a voci, lavelli, tappeti
- **Domotica › Luci**: ogni tipo di luce è una voce del menu con anteprima 3D (Luce, Piantana, Lampada da scrivania, Soffitto, Plafoniera, Lampadario, Faretto incassato, Luce a parete, Applique esterno, Lampione, Striscia LED). Resta come «Variante» solo scrivania/articolata, anche sulle luci già in pianta.
- **Arredi › Cucina**: il lavello è una sola voce («Modulo lavello») con variante singolo/doppio.
- **Arredi**: i tappeti (anche la passatoia) sono stati tolti dal menu; quelli già in pianta restano visibili.
- Test 401 (sostituisce il 99).

### 1.1.751 — Menu Arredi a voci
In *Arredi*, ogni stanza (Camera da letto, Soggiorno, Cucina, Bagno, Ufficio, Officina) è un sottomenu con i suoi elementi, come in Domotica. Le varianti «grandi» sono ora voci a parte, con anteprima 3D al passaggio del mouse (tenendo premuto su touch): tavoli e tavolini, sedie/sgabelli/poltrona/pouf, sanitari, moduli cucina (base, pensile, colonna, isola, lavello, lavastoviglie, frigoriferi, cappa), caminetto/stufa/cucina a legna, credenze (mobile TV, madia, consolle), tappeti, libreria/schedario. Restano nelle proprietà, come «Variante», solo le piccole varianti: letto (misura), divano, armadio, cassettiera, comodino, mobile a cubi, banco, paretina, termosifone e **Piano cottura** (induzione/gas). In Cucina sono state aggiunte le sedie. Test 400 (sostituisce il 117).

### 1.1.750 — Menu Energia
La batteria passa dopo il fotovoltaico (ordine: Auto elettrica, Fotovoltaico, Batteria). Test 399.

### 1.1.749 — Notebook
Nuovo dispositivo **Notebook**, secondo del gruppo *Computer* nel menu Domotica (dopo il PC desktop). Come il PC: entità di stato (acceso/spento via ping), entità potenza, pulsante Prova, una sola sezione «Collegamento Home Assistant». Disegno in 2D (base, tastiera, schermo, spia) e in 3D (base, tastiera, touchpad, schermo inclinato); poggia sulle scrivanie. Test 398.

### 1.1.748 — Il PC desktop passa in Domotica
- Il **PC desktop** non è più una variante dell'arredo «Libreria e PC»: si inserisce dal menu **Dispositivi domotici › Computer › PC desktop** (ha l'entità di stato e la potenza). L'arredo Ufficio si chiama ora **Libreria e schedario**. Dati e disegno restano gli stessi, quindi i PC già in pianta continuano a funzionare e il pannello li mostra come «PC desktop»; la ricerca li trova scrivendo «pc» o «computer». Cliccando poi «Ufficio» dagli arredi si torna a inserire la libreria (la scelta PC non resta attaccata). Test 397.

### 1.1.747 — Una sola sezione «Collegamento Home Assistant»
- Nel pannello di «Libreria e PC» (PC desktop) la sezione «Collegamento Home Assistant» compariva due volte: il raggruppamento a sezioni spezzava il blocco perché l'entità, la potenza, la casella Prova e il faretto della telecamera non venivano riconosciuti come parte del collegamento. Ora i campi «Entità…», «Potenza», «Faretto» stanno nello stesso blocco; la casella Prova è dopo la potenza e «Allarme sopra» del frigo dopo la Prova. Stesso difetto corretto su elettrodomestici, bagno, termostato e telecamera con faretto. Verificato su tutti i dispositivi, arredi e aperture. Test 396.

### 1.1.746 — «Nome» per primo e «Prova» su tutto ciò che si può provare
- **Nome**: nel pannello di cancello, portone, porte, finestre e passaggi il campo **Nome** è ora il primo, subito dopo il titolo (come per dispositivi, stanze e arredi); prima stava a metà pannello e nei passaggi mancava.
- **Prova**: pulsante anche su cancello, portone, porte, finestre, passaggi (apre e chiude, un ciclo), tenda da sole, lucernario, batteria e auto (livelli, in carica/collegata), fotovoltaico (potenza), serratura smart (bloccata, sbloccata, aperta), speaker (onde, volume, muto), display antifurto (stati e gabbia), piscina (misure, luci, copertura) e faretto della telecamera. Un solo ciclo che si ferma da solo o toccando altrove; contorni di selezione nascosti, pannello aperto, indicatore «Prova in corso», nessuna chiamata a Home Assistant e nessun dato salvato. I pulsanti già presenti (hub, sensori, telecamera, volo, camino, stanza, arredi, area) restano. Test 393, 394, 395.

### 1.1.743 — Auto: scritta di carica ruotata di 90°
- La carica stampata sul tetto ora è ruotata di 90°: corre da lato a lato (testa verso il muso), non più lungo l'auto. Test 392.

### 1.1.742 — Torna il pulsante «Prova»
- Provati e **tolti** il doppio click (1.1.739) e il tasto destro > Test (1.1.741) per avviare le prove: tornano i pulsanti e i campi **Prova** nel pannello delle proprietà, come nella 1.1.738 (hub, sensori, telecamera, volo, camino, stanza, arredi, tenda «Apertura di prova», area, «Durata delle prove»). Resta la **carica dell'auto stampata sul tetto** (1.1.740). Test 390/391 rimossi.

### 1.1.740 — Auto: carica stampata sul tetto
- In 3D il valore di carica dell'auto non è più un'etichetta sospesa sopra: è **stampato sul tetto**, come sul frigorifero e sul fotovoltaico (stesso colore della batteria, alone luminoso). Si vede da sopra e dai lati alti. Verificato con un rendering reale. Test 392.

### 1.1.738 — Auto: fari e stop visibili in 3D
- In 3D i **fari davanti** e gli **stop dietro** dell'auto non si vedevano: la scocca ha la smussatura e si allarga di 5 cm, quindi i vecchi blocchetti da 3 cm restavano dentro la carrozzeria. Ora sono più grandi (fari gialli, stop rossi) e sporgono dalla scocca, su berlina e SUV. Solo disegno, nessuna entità e nessun fascio di luce. In 2D c'erano già.
- Verificato con un rendering reale di three.js r128 (prima/dopo) e test 389 sulla geometria.

### 1.1.737 — Scritte 3D nascoste dietro cancelli e porte
- La **carica dell'auto** (e ogni scritta 3D: batteria, kW del fotovoltaico, simboli delle telecamere) si vedeva attraverso il **cancello**: l'occlusione considerava solo muri, stanze, tetti e scale. Ora contano anche le **aperture**: cancello, portone e porte opache nascondono la scritta; i **vetri** delle finestre la sbiadiscono come già facevano i muri trasparenti.
- Il cancello è a sbarre sottili e il raggio passava tra una sbarra e l'altra: ora ha un **pannello pieno invisibile** (non si disegna) usato solo per questo controllo.
- Test 388 (con il vero three.js r128: raycast reale).

### 1.1.736 — Copia e incolla tra piante, con entità e «(copia)»
- Gli appunti di **Copia** restano anche **cambiando pianta** (che ricarica la pagina): si copia da una pianta e si incolla in un'altra. Sono salvati nel browser, quindi valgono sullo stesso dispositivo, non da un dispositivo all'altro. Il riepilogo di Incolla dice da quale pianta e piano vengono.
- Si copia anche l'**entità collegata** (dispositivi, porte e finestre con il loro comando, collegamento Zigbee): prima veniva svuotata. Nelle piante dove l'entità non esiste comparirà il solito avviso di entità non trovata.
- Il **nome** prende « (copia)» (stanze, dispositivi, aperture, scale); incollando una copia non si accumula.
- Test 387.

### 1.1.735 — Tenda da sole motorizzata
- Nuovo elemento **Tenda da sole** (Disegna › Struttura): tocca vicino al muro del balcone o del terrazzo e si **appoggia al muro** aprendosi verso il lato toccato (300 × 200 cm, fissata a 250 cm). Le maniglie in pianta cambiano **sporgenza** (il lato sul muro resta fermo) e **larghezza**; la maniglia tonda la ruota; il pannello ha anche altezza di fissaggio, inclinazione, nome e colore del telo.
- **Motore**: campo «Motore (entità cover)». La lunghezza del telo segue `current_position` (0–100) oppure lo stato (open = aperta, closed = ritratta); «Inverti» per i motori al contrario. In **Live, doppio tocco** = `cover.toggle`. Senza entità c'è «Apertura di prova» in %.
- In 2D: ingombro tratteggiato a tenda aperta, telo a strisce che si allunga con lo stato, percentuale quando è a metà. In 3D: cassonetto, telo a strisce inclinato, barra frontale, volant e due bracci; chiusa resta solo il cassonetto. Test 386.

### 1.1.734 — Tetto a riquadro, due falde di default
- Il tetto si disegna **trascinando un riquadro**, come la piscina, e nasce **a due falde** con il colmo in mezzo (anche «Rettangolo dai muri»). Poi le maniglie lo modellano: i **puntini sui lati aggiungono un vertice**, i cerchi bianchi spostano (o tolgono) i vertici, i rombi spostano il colmo. «Una falda» resta nel pannello.
- Si può ancora disegnare **punto per punto**: tocca i vertici e chiudi sul primo (nasce a due falde anche così). Test 385.

### 1.1.733 — Scala a chiocciola
- Nuova forma **«Chiocciola»** nello strumento Scala (accanto a Dritta, A L, A U): si trascina **dal centro al bordo** (la distanza è il raggio) e poi dal pannello si regolano diametro, altezza, giri (anche 1,5 o 0,25), numero di gradini, alzata, direzione dell'ingresso, **senso di salita** (orario/antiorario), diametro del palo, spessore dei gradini, ringhiera sì/no e colore.
- In 2D: cerchio con gradini a spicchio, palo centrale e freccia di salita. Le maniglie sul bordo cambiano il diametro. Nel piano di sopra si apre un **vuoto circolare** (tratteggiato rosso in modifica).
- In 3D: gradini a spicchio, palo, balaustre e corrimano elicoidale; il vuoto circolare è tagliato anche nel pavimento del piano di sopra. Test 384.

### 1.1.732 — Telecamera: «Colore cono»
- Sulla telecamera il campo si chiama ora **«Colore cono»** e colora solo il cono del campo visivo (blu, arancione quando rileva). Prima si chiamava «Colore corpo e cono» e in 3D colorava anche una fascia del corpo: ora la fascia è sempre blu. Test 383.

### 1.1.731 — Colore dei dispositivi solo dove serve
- Tolto il campo **«Colore corpo»** da sensori (movimento, presenza, temperatura, generico), interruttore, presa, termostato, speaker e serratura: cambiava solo il corpo nella vista 3D, non l'icona in 2D, e il selettore partiva da un blu che non era il colore reale. Il corpo in 3D resta quello di prima senza colore impostato (bianco/grigio chiaro). I colori già salvati nelle piante restano nel file ma non vengono più usati.
- Il campo colore **resta per le luci** (colore della luce, ora con il valore di partenza giallo corretto invece del blu) **e per le telecamere** (cono). Il **colore degli effetti** (onde e pulsazione) ha un campo proprio e non cambia.
- Test 383.

### 1.1.730 — Scheda Zigbee al mouse: su tutto il cerchio
- Correzione della 1.1.729: la scheda compariva solo sull'icona dell'elemento, e se sopra c'era un altro elemento senza nodo (per esempio una luce nello stesso punto di una presa router) vinceva quello e non appariva nulla.
- **2D:** il nodo si cerca sul **cerchio disegnato, anello compreso**; poi sull'icona e sull'apertura.
- **3D:** tra gli elementi sotto il puntatore si considerano solo quelli che sono nodi Zigbee.
- Test 382 esteso (luce sopra un router, anello, oltre l'anello).

### 1.1.729 — Mappa Zigbee: scheda al passaggio del mouse
- Con **«Mostra la rete Zigbee»** acceso, passando il mouse su un dispositivo o su un'apertura (finestra, porta…) compare accanto al puntatore la **scheda del suo nodo**: nome, ruolo, stanza, piano, batteria, ultimo contatto, segnale, modello. Sono gli stessi dati che si vedono toccando una linea, riferiti al solo elemento sotto il mouse.
- Per i **dispositivi finali** la scheda ha anche la riga **«Padre»**: nome del router e LQI, con l'indicazione «sulla pianta» o «non sulla pianta» (se il router padre non è collegato a nessun elemento la linea non si può disegnare), oppure «non trovato» se nessun router lo elenca come figlio. Serve a capire perché una linea non compare.
- Funziona in 2D e in 3D, in Edit e in Live. Solo con il mouse (sul telefono non c'è il passaggio): si continua a toccare la linea. Test 382.

### 1.1.728 — Mappa Zigbee: elenco dei nodi
- Nel menu della rete Zigbee, sotto la legenda, nuova sezione **«Nodi Zigbee (N)»**: elenco dei nodi ZHA con nome, tipo (coordinator, router, dispositivo finale), modello, stato offline ed entità di Home Assistant. Un menu sceglie **«Solo da inserire sulla pianta»** (predefinito) oppure **«Tutti i nodi»** (quelli già sulla pianta sono segnati).
- Sezione **«Clima non in ZHA (N)»**: le entità `climate.` di Home Assistant che non appartengono a nessun nodo ZHA. Serve a capire perché un termostato non si collega: se compare qui, non è un dispositivo ZHA (altra integrazione, per esempio Zigbee2MQTT o Tuya, oppure un gruppo) e la mappa, che legge solo ZHA, non lo vede.
- Test 381.

### 1.1.727 — three.js incluso nel pacchetto
- Il file `three.min.js` (three.js r128, licenza MIT) è ora **nel pacchetto**, accanto a `index.html`: il 3D funziona anche senza internet, con il CDN bloccato o in una rete locale. Il CDN (cdnjs) resta la prima scelta e il file incluso è la riserva (nessuna modifica di comportamento quando internet c'è).
- Dopo l'installazione l'integrazione serve il file da `/home3drone_app/three.min.js`. Provato con il CDN bloccato: THREE r128 caricato, 3D aperto, nessun errore.

### 1.1.726 — Faretto telecamera: intensità secondo l'apertura
- L'intensità del faretto cresce con l'apertura del cono: invariata fino a 90°, **doppia a 180°** (una telecamera con due faretti), proporzionale in mezzo.
- **3D:** il raddoppio è reale (intensità della luce e del settore a terra).
- **2D:** l'alone ha un massimo di opacità, quindi il raddoppio è visivo: il fascio largo diventa più denso e si mantiene forte più a lungo prima di sfumare. Test 380 aggiornato.

### 1.1.725 — Faretto telecamera: palo, alone dorato, sfera 3D
- **Telecamera su un palo:** in Live il palo non intercetta più il tocco, quindi doppio tocco e tocco lungo funzionano anche sulla telecamera montata su un palo (prima prendeva il tocco il palo, che sta nello stesso punto).
- **2D:** con il faretto acceso la telecamera ha l'alone dorato dietro l'icona e l'icona un po' più grande, come le lampade accese.
- **3D:** la sfera luminosa sull'obiettivo è molto più grande e forte (segue la luminosità del faretto). Test 379 aggiornato.

### 1.1.724 — Faretto telecamera direzionale
- Il faretto della telecamera non è più un alone tondo ma un **fascio direzionale**: stessa direzione e stessa apertura del cono della telecamera, lunghezza uguale alla sua portata. In 2D è un settore che si ferma ai muri; in 3D è un vero faretto (SpotLight) inclinato come la telecamera, con un settore luminoso a terra e una sfera sull'obiettivo.
- Se l'entità del faretto non esiste in Home Assistant, il doppio tocco lo dice («entità non trovata») invece di non fare niente. Test 379 e 380.

### 1.1.723 — Faretto telecamera: ordine dei campi, alone più forte, 3D
- Il campo **Faretto** sta ora subito dopo «ID/entità» nelle proprietà della telecamera (non più tra i rilevamenti).
- Alone 2D del faretto più forte e più ampio (raggio 4,5 m invece di 3).
- **3D (Live):** con il faretto acceso, davanti alla telecamera compare una luce come per una lampada da soffitto (luce, alone a terra ritagliato sulla stanza e sfera luminosa), con la luminosità dell'entità light. Test 379 e 380.

### 1.1.722 — Telecamere con faretto
- Nuovo campo **Faretto** nelle proprietà della telecamera: l'entità `light` del faretto bianco (non gli IR), per esempio `light.nome_camera_floodlight` di Reolink. Il menu propone solo le entità light.
- In Live: con il faretto **acceso** l'icona della telecamera diventa dorata e **davanti alla telecamera** (nella direzione del cono) compare un alone di luce, che segue la luminosità del faretto e si ferma ai muri come quello delle lampade. Spento = niente alone.
- **Doppio tocco** sulla telecamera accende/spegne il faretto; **tocco lungo** apre il pannello con l'intensità (e il colore se il faretto lo supporta). Senza «Faretto» la telecamera si comporta come prima. In Edit non cambia nulla.
- Solo 2D: in 3D il faretto si comanda ma non c'è ancora l'alone. Test 379.

### 1.1.721 — Live: tocco lungo sulle luci
- In Live, tenendo premuto mezzo secondo (500 ms) su una luce di Home Assistant si apre un pannello con **intensità**, **temperatura colore** e **colore** (8 colori rapidi più selettore), secondo ciò che la luce supporta (`supported_color_modes`): solo acceso/spento = nessun pannello e un avviso; solo intensità = un cursore; temperatura colore e/o colore = anche i relativi controlli. Pulsante Accendi/Spegni nel pannello; il pannello segue lo stato reale della luce. Si chiude con ✕, Esc o toccando fuori.
- Funziona in 2D e in 3D, con qualsiasi collegamento a HA (dentro HA o da URL con token: usa lo stesso collegamento dei comandi). I comandi partono al massimo 5-6 volte al secondo mentre trascini un cursore, e sempre al rilascio. Il tocco lungo si annulla se il dito si sposta di più di 8 px (si sta trascinando la pianta); il controllo di cosa c'è sotto il dito si fa solo allo scadere del timer, quindi nessun peso sui gesti. Il doppio tocco accende e spegne come prima; il suggerimento della prima volta lo dice. In Edit non cambia nulla. Test 378 (2D).

### 1.1.720 — Scritte delle stanze adattive (2D)
- In 2D le scritte delle stanze (nome, temperatura, brano, m²) si rimpiccioliscono per stare dentro la stanza, in base a larghezza e altezza che ha sullo schermo: con zoom grande restano a 13 px, su smartphone o con la pianta rimpicciolita scendono fino a 7 px. Se anche così non entrano si tolgono prima le righe secondarie (m², temperatura, brano) e poi il nome, così non resta un testo illeggibile che copre la mappa. Vale in Edit e in Live. In 3D invariato. Test 377.

### 1.1.719 — Tolta la «Vista 3D dall'alto» in Live
- La voce «Vista 3D dall'alto» del menu «Vista 2D» (1.1.718) è stata tolta: la resa visiva non convinceva. Resta il doppio tocco su «Inquadra tutto» in 3D (1.1.717). Test 376 eliminato.

### 1.1.717 — 3D: vista dall'alto inquadrata
- Doppio tocco su «Inquadra tutto» in 3D: la pianta si mette vista dall'alto, inquadrata e con il nord in alto; se la casa riempie meglio lo schermo girata di 90° (guadagno di almeno il 12%, per esempio una casa lunga su telefono o tablet in verticale), altrimenti resta com'è. Un solo tocco continua a inquadrare senza cambiare l'angolo.
- Il pulsante «Vista dall'alto» usa la stessa funzione (prima guardava dall'alto senza inquadrare). Riusa il calcolo di inquadratura già esistente; la prospettiva resta quella normale (nessun cambio di campo visivo). Test 375.

### 1.1.716 — Pulsanti Comandi sopra il pannello; ricerca per gruppo
- I pulsanti di comando in Edit potevano finire sopra il pannello proprietà: su schermo stretto il pannello in basso non veniva considerato e la posizione non si ricalcolava quando il pannello cambiava (selezione o nulla selezionato). Ora il pannello conta anche in quel caso e i pulsanti si spostano al cambio.
- Ricerca del menu Disegna: trova anche per titolo del gruppo, con i singolari («area» trova Rettangolare e Libera del gruppo Aree; «stanza», «energia» ecc.). Test 374.

### 1.1.715 — Auto: parabrezza, lunotto e maniglia di rotazione
- In 3D l'auto aveva i vetri solo sui lati: aggiunti parabrezza e lunotto che seguono la curva del profilo (berlina e SUV, con la loro pendenza).
- La maniglia di rotazione sta davanti al veicolo (non di lato), in 2D e in 3D; trascinandola l'auto ruota con il muso verso la maniglia. Test 373 esteso.

### 1.1.714 — Auto più realistica
- La sagoma dell'auto non è più un blocco: in 2D ha muso e coda arrotondati, ruote che sporgono, parabrezza e lunotto, tetto; il SUV ha l'abitacolo più lungo e i longheroni sul tetto. In 3D il profilo laterale è curvo (berlina: cofano, abitacolo spiovente e baule; SUV: abitacolo lungo e coda alta), con bordi smussati, vetri scuri, ruote e fari. Test 373 esteso.

### 1.1.713 — Nuovo dispositivo «Auto»
- Nel menu Disegna > Energia (accanto a Batteria e Fotovoltaico) c'è «Auto»: dal pannello scegli il tipo (berlina 460×180 o SUV 480×190, cambiano le misure), il colore, il nome e tre entità di Home Assistant: **carica** in % (come la Batteria), **in carica** e **collegata** (binary_sensor, sensori o interruttori con stato on/charging/connected/plugged). Misure, altezza e rotazione si cambiano dal pannello o con le maniglie in 2D.
- 2D: sagoma vista dall'alto nel colore scelto, percentuale al centro (⚡ in carica, 🔌 collegata) e barra di carica verde/arancione/rossa; contorno verde in carica, blu se collegata. 3D: carrozzeria, abitacolo, ruote e fari; in carica o collegata compare una base luminosa verde o blu. Visibile in Edit e Live, 2D e 3D; senza entità in Edit mostra 70% di anteprima. Entra in «Mostra solo». Test 373.

### 1.1.712 — Menu Disegna: gruppo «Aree»
- Le aree hanno un gruppo tutto loro, «Aree», subito dopo «Stanze», con «Rettangolare» e «Libera» e le stesse icone delle stanze (stesso schema del gruppo Stanze: il nome del gruppo dà il contesto). Escono dal gruppo «Esterno». Nessun cambio di comportamento. Test 372 aggiornato.

### 1.1.711 — «Forma libera» per aree e stanze rettangolari
- Un'area o una stanza disegnata a rettangolo ha gli angoli che si muovono insieme e non permette di aggiungere punti. Come per la piscina, nel pannello (solo 2D) compare «Forma libera»: poi ogni vertice si sposta da solo e si aggiungono punti trascinando il cerchio vuoto sul lato. Non per balcone e porticato (la loro struttura dipende dal rettangolo). Test 372 esteso.

### 1.1.710 — Area libera
- Nuovo strumento «Area libera» nel menu Disegna > Esterno: contorno a vertici qualsiasi (giardini e vialetti irregolari), si chiude toccando il primo punto o con «Chiudi»; il risultato è un'area (erba, poi ghiaia/autobloccanti/asfalto dal pannello) con nome «Area n». Prima l'area si disegnava solo a rettangolo (o si trasformava una stanza libera con «Trasforma in area», che resta). Stanza libera e area rettangolare invariate. Le maniglie sui vertici in 3D non ci sono (nemmeno per le stanze): si modifica in 2D, dove due aree sovrapposte si scelgono con i tocchi ripetuti o l'elenco «Qui sotto ci sono». Test 372 (nuovo).

### 1.1.709 — Istruzioni: pulsanti a capo sullo smartphone
- Nella finestra Istruzioni i pulsanti in alto (demo, Manuale PDF, Novità, Cerca aggiornamenti, chiudi) stavano su una riga e su schermo stretto si sovrapponevano. Ora vanno a capo e restano dentro la finestra. Test 371 (nuovo, 360/390/900 px).

### 1.1.708 — Manuale PDF: sempre scaricato
- Aprendo il PDF in Chrome e Opera (anche dalla copia in memoria della 1.1.707) restava `ERR_BLOCKED_BY_CLIENT`: il visualizzatore PDF di quei browser è bloccato in sé, mentre Firefox lo apre. Ora il pulsante «Manuale PDF» scarica sempre il file (nome `Home3Drone_Manuale_d_uso.pdf`) e si apre dai file scaricati; l'avviso lo dice. Test 370 aggiornato.

### 1.1.707 — Manuale PDF: apertura da memoria
- Chrome e Opera davano `ERR_BLOCKED_BY_CLIENT` aprendo il PDF servito direttamente da Home Assistant (ipotesi: intestazioni di sicurezza dei file statici che il visualizzatore PDF di Chromium non accetta). Ora nel browser il file si legge in memoria (fetch → blob) e la scheda si apre da lì; se qualcosa fallisce si torna all'indirizzo diretto o al download. L'app Home Assistant scarica come prima. Test 370 aggiornato.

### 1.1.706 — Manuale PDF nell'app Home Assistant
- Nell'app companion (Android) `window.open` non apriva nulla: lì il pulsante «Manuale PDF» ora scarica il file con un normale collegamento; nel browser resta l'apertura in una nuova scheda. Se un browser blocca la nuova scheda, scarica comunque. Test 370 esteso. Su PC un'estensione (ad-blocker) può dare `ERR_BLOCKED_BY_CLIENT`: in incognito si apre.

### 1.1.705 — Manuale PDF dentro l'integrazione
- Il manuale `Home3Drone_Manuale_d_uso.pdf` ora sta anche in `custom_components/home3drone/www/` e viaggia con l'installazione (+0,3 MB). Nelle Istruzioni c'è il pulsante «Manuale PDF» che lo apre in una nuova scheda; compare solo se il file risponde (non compare fuori da Home Assistant o con installazioni vecchie). Per ogni rilascio: rigenerare il PDF e copiarlo anche in `www/` (stesso nome, senza versione nel nome). Test 370 (nuovo).

### 1.1.704 — Tolto il blocco angolo con Shift
- Provato nella 1.1.703 (Shift = angolo a passi di 45° per il muro nuovo, angolo fermo per l'estremo) e tolto: afferrando l'estremo con un muro selezionato si selezionava anche l'altro muro e non funzionava bene. Il disegno dei muri è identico alla 1.1.702. Se servirà ancora, meglio ripartire da zero.

### 1.1.702 — Pulsanti script: restano nell'area libera
- Con il pannello laterale (proprietà dell'elemento) aperto, i pulsanti non finiscono più sotto di esso: si dispongono nell'area libera, a sinistra del pannello se sta a destra, sopra se sta sotto. Il calcolo si aggiorna da solo quando il pannello si apre o chiude. Test 369 esteso.

### 1.1.701 — Pulsanti script: pulsante singolo diretto
- Con un solo pulsante attivo compare quello, che avvia lo script (niente «Comandi»). Con più pulsanti l'etichetta è «Comandi (5)». Test 369 aggiornato.

### 1.1.700 — Pulsanti script: cestino, «Aggiungi» bloccato, esito rosso/ambra
- Eliminare un pulsante: icona cestino (come per i piani) al posto della X.
- «Aggiungi pulsante» resta spento finché testo e script di tutti i pulsanti non sono compilati.
- Esito sul tasto: verde ✓ ok; rosso ✗ se il servizio dà errore o lo script non parte; ambra ? se l'esito non si legge (script ancora in corso o comando inviato). Un errore *dentro* lo script, dopo che è partito, HA non lo espone: non è rilevabile. Test 369 esteso.

### 1.1.699 — Pulsanti script: a pannello aperto sparisce «Comandi»
- Quando il pannello è aperto il pulsante con il numero non si vede più (non serve): si chiude toccando fuori o dopo l'avvio di uno script. Test 369 esteso.

### 1.1.698 — Pulsanti script: pannello e posizione impostabili
- Un solo pulsante «Comandi» (col numero) che apre il pannello con tutti i pulsanti a griglia, oppure «Sempre visibili». Si chiude toccando fuori o dopo l'avvio (opzionale).
- Posizione automatica secondo lo schermo (largo: fascia destra, alto: fascia sotto) o forzata: sinistra, destra, sotto. Impostazioni in cima all'elenco «Pulsanti di comando script».
- Esito sul tasto stesso: mentre lo script gira il tasto pulsa e mostra «…»; a fine corsa bordo verde con ✓ (o rosso con ✗) per 2,5 s. Con «Chiudi dopo l'avvio» il pannello aspetta la fine dell'esito prima di chiudersi.
- La rotella funziona anche sul PC (lo zoom della pianta non la prende più). Tolte le frecce ▲▼ (non servono più). Test 369 riscritto.

### 1.1.697 — Pulsanti script: frecce per scorrere
- Oltre 3 pulsanti compaiono sotto la colonna le frecce ▲▼ (ognuna solo se c'è altro da vedere); il trascinamento col dito è gestito dal programma e la rotella non viene più presa dalla pianta. Test 369 esteso.

### 1.1.696 — Pulsanti script: «Attivo» e «Doppio tocco»
- Ogni pulsante ha due caselle in più: «Attivo» (se tolta, il pulsante resta nell'elenco ma non compare in barra) e «Doppio tocco» (il primo tocco avvisa, il secondo entro mezzo secondo avvia). Test 369 esteso.

### 1.1.695 — Pulsanti di comando script
- Nuova voce in Impostazioni (gruppo Home Assistant): «Pulsanti di comando script». Per ogni pulsante: testo, colore, script (suggerimenti dagli script di HA, anche scrivendo solo il nome), «Chiedi conferma», sposta su/giù, elimina. L'elenco si salva con la pianta.
- I pulsanti stanno sotto la colonna dei piani, in 2D e in 3D (senza piani, sotto la barra in alto). Oltre 3 la colonna scorre con dito o rotella e il bordo sfuma. Nascosti nella demo.
- Live: un tocco avvia lo script (stesso esito dell'hub: avviso, bordo verde/rosso). Edit: un tocco apre l'elenco. Test 369 (nuovo).

### 1.1.694 — Speaker 3D: tessuto e anello luminoso
- Tolti i 4 puntini colorati (non significavano nulla). Il corpo e la cupola hanno ora una trama a puntini, come il tessuto del Mini vero, nel colore scelto (texture in cache per colore; senza supporto texture resta il colore pieno).
- Anello luminoso sottile alla base: acceso solo quando suona in Live, spento in Edit e quando è fermo. Test 260 aggiornato, 368 (nuovo).

### 1.1.693 — Pannello: il campo colore dice cosa colora
- Il campo «Colore» dei dispositivi ora si chiama «Colore luce» (lampade), «Colore corpo» (interruttore, presa, termostato, sensori di temperatura, movimento, presenza e generico, speaker) e «Colore corpo e cono» (telecamera). L'hub resta «Colore scritta e led».
- Il colore si vede solo in 3D (in 2D le icone mantengono i colori fissi), tranne il cono della telecamera. La serratura smart ha il campo ma non lo usa ancora: etichetta invariata. Test 367 (nuovo).

### 1.1.692 — Speaker: icona, montaggio a muro, niente maniglia
- Icona 2D nuova: altoparlante con onde (al posto della cassa rettangolare).
- 3D: stessa regola dei sensori a muro (`wallFace`): a meno di ~40 cm da un muro e non appoggiato su un arredo il Mini si attacca al muro, disco in verticale e parte alta verso la stanza, all'altezza impostata in «Altezza da terra»; altrimenti resta steso.
- Tolta la maniglia di direzione e il campo «Direzione» dello speaker (disco rotondo, la direzione la decide il muro). Test 366 (nuovo); 260 aggiornato.

### 1.1.691 — Speaker: Radio con ricerca e preferite
- Nella finestra dello speaker (doppio tocco in Live) il pulsante **Radio** apre una ricerca per nome sull'archivio pubblico Radio Browser (prova `de1`, poi `nl1` e `at1`). Toccando una radio parte sullo speaker con `media_player.play_media` (tipo `music`, flusso `url_resolved`). Se dopo 8 s lo speaker non suona compare l'avviso.
- Stella = preferita: elenco unico per tutti gli speaker, salvato nella pianta (`site.rad`, massimo 50). Riaprendo il pannello compaiono in cima.
- La finestra ora scorre su schermi piccoli. Test 365 (nuovo).

### 1.1.690 — Speaker sul telefono: la finestra non si chiude da sola
- Dopo il doppio tocco sullo speaker il telefono manda un ultimo «click» nel punto del dito: cadeva sullo sfondo appena comparso e chiudeva la finestra dei comandi (sul PC non succedeva). Per 600 ms lo sfondo e i tasti ignorano i click; poi funziona tutto come prima.
- Stessa cautela sui tasti Esegui / Annulla dell'hub con «Chiedi conferma». Test 364 (nuovo); 223 aggiornato.

### 1.1.689 — Piante: scegliere la predefinita con la stella
- Nell'elenco delle piante ogni riga ha una stella: piena sulla predefinita, vuota sulle altre. Toccando la stella vuota quella pianta diventa la predefinita.
- Server (`__init__.py`): nuovo campo `scegli` nel POST di `/api/home3drone/piante`; cambia solo `predefinita.txt` (non rinomina file) e rifiuta nomi inesistenti, vuoti o `CANC_`. Il campo `predefinita` continua a rinominare come prima.
- La pianta aperta non cambia. La vecchia predefinita diventa una pianta normale ed è eliminabile (non lo sono solo l'aperta e la predefinita attuale).
- Serve aggiornare l'integrazione e **riavviare Home Assistant**. Test 363 (pagina) e 347 (server, esteso).
