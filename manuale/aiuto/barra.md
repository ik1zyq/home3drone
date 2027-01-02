## Live e Edit
@m: #lvb
@s: Live: usi la casa. Edit: modifichi la pianta.
In Live la pianta mostra lo stato reale della casa e si comanda (luci, porte, comandi). In Edit la modifichi: disegni muri, stanze, dispositivi e imposti tutto. I dati non cambiano passando da uno all'altro.

## 2D e 3D
@m: #b3
@s: Pianta 2D dall'alto oppure vista 3D.
Cambia la vista tra la pianta dall'alto (2D) e la casa in 3D. In 3D un dito ruota la vista, due dita la spostano e fanno zoom; con il mouse la rotella è lo zoom, il tasto destro (o Maiusc e trascina) sposta. La selezione resta quando passi da 2D a 3D in Edit.

## Piano
@m: #fls
@s: Sceglie il piano da mostrare.
Sceglie quale piano della casa vedere e modificare. In 3D il menu della vista permette di mostrare tutti i piani insieme.

## Inquadra tutto
@m: #fit
Centra e adatta la vista in modo che si veda tutta la pianta. In 3D, con un doppio tocco, la vista va dall'alto, orientata al meglio.

## Seleziona e sposta
@m: ~seleziona e sposta
È lo strumento di base: tocchi un elemento per selezionarlo e vederne le proprietà a destra, lo trascini per spostarlo. Con Ctrl o Maiusc più clic selezioni più elementi; trascinando sullo sfondo selezioni con un riquadro (da sinistra a destra solo ciò che è dentro, da destra a sinistra anche ciò che tocca).

## Disegna
@m: #tmb
@s: Menu di tutto ciò che si può inserire.
Raccoglie tutto ciò che puoi inserire nella pianta: piani, stanze, aree, strutture, esterni, arredi, energia e dispositivi domotici. Dopo aver inserito un elemento si torna a Seleziona; tieni premuto Maiusc per restare sullo strumento e inserirne altri.

## Strumenti
@m: #amb
@s: Misura, copia, incolla, duplica.
Raccoglie gli strumenti di lavoro: Misura, Copia, Incolla, Duplica e Annulla selezione. Scorciatoie: Ctrl+C, Ctrl+V, Ctrl+D.

## Piani (spostare ed eliminare)
@m: ~piani: sposta
@v: 1.1.0
In Edit 3D permette di spostare ed eliminare un intero piano della casa.

## Impostazioni generali
@m: ~impostazioni generali
@s: Menu delle impostazioni generali.
Il menu a ingranaggio raccoglie le impostazioni che valgono per tutta la pianta: piante, dati grezzi, sito e bussola, sottofondo, griglia, colori, icone, comportamento 2D e 3D, collegamento a Home Assistant, comandi e istruzioni.

## Annulla
@m: #un
Annulla l'ultima modifica alla pianta. Si può annullare più volte.

## Ripeti
@m: #re
Rifà l'ultima modifica annullata.

## Elimina
@m: #del
Elimina l'elemento o gli elementi selezionati. Si può annullare con Annulla.

## Aiuti
@m: #hlp
@s: Accende o spegne le spiegazioni su ogni voce (anche con F1).
Quando è acceso, passando con il mouse su una voce (o tenendo premuto con il dito) compare da solo il riquadro con la spiegazione, che cambia mentre ti sposti da una voce all'altra.

Per leggere con calma un testo lungo porta il puntatore sul riquadro: resta fermo e puoi scorrerlo. Si chiude con ✕ o con Esc.

Il tasto F1 fa lo stesso di questo pulsante: accende e spegne gli aiuti. Lo stato resta salvato.

Le voci senza spiegazione mostrano il solito suggerimento breve, se c'è.

## Proprietà
@m: #pnt
@s: Mostra o nasconde il pannello delle proprietà.
Il pannello a destra mostra le proprietà dell'elemento selezionato (o le impostazioni dello strumento). Questo pulsante lo mostra o lo nasconde per dare più spazio alla pianta.

## Versione
@m: #ver | #ver2
@v: 1.1.939
@s: Numero di versione; tocca per aggiornamenti e istruzioni.
Mostra la versione in uso. Toccandola si apre la guida: in alto il titolo con la ✕ per chiuderla, sotto i pulsanti (Manuale PDF, Novità, GitHub, Cerca aggiornamenti, Avvia una demo o un tour, Diagnostica sviluppatore), poi gli indirizzi pronti, le istruzioni, la sezione «Progetto e aggiornamenti» e le tue note. «GitHub» apre la pagina del progetto (nell'app di Home Assistant ne copia l'indirizzo). «Cerca aggiornamenti» non guarda GitHub: controlla se il file della pagina su questo Home Assistant ha una versione diversa da quella aperta e, se sì, ricarica; serve per provare subito un file sostituito a mano. Con il Marketplace gli aggiornamenti arrivano da Home Assistant.

## Vista 2D
@m: #vg2
@s: Opzioni di visualizzazione della pianta 2D.
Apre le opzioni di visualizzazione della pianta 2D. Contiene tre interruttori: Nomi stanze, Temperature e Brano in riproduzione. La scelta resta su quel dispositivo.

## Nomi stanze
@m: nomi stanze
Mostra o nasconde il nome delle stanze scritto sul pavimento. Una singola stanza può nascondere il proprio nome con la casella «Nome sul pavimento» nelle sue proprietà.

## Temperature e Brano in riproduzione
@m: temperature|brano in riproduzione
Mostrano o nascondono, sotto il nome di ogni stanza nella pianta 2D, la temperatura (se in stanza c'è un sensore di temperatura) e il brano in riproduzione (se in stanza c'è uno speaker che sta suonando e la stanza ha la casella attiva). Il brano si vede in Live e in Edit. Sono indipendenti: puoi tenere la temperatura e togliere il brano, o il contrario. Se i Nomi stanze sono spenti, non si vede nulla di tutto questo. Lo stesso vale nel menu della vista 3D, con interruttori propri e indipendenti da quelli del 2D. La scelta resta su quel dispositivo.

## Larghezza del pannello
@m: #pnrs
Trascina per allargare o restringere il pannello delle proprietà. Doppio clic: torna alla larghezza di partenza. Allargandolo si allargano anche i campi di testo lunghi (Nome, ID/entità, testo fisso, immagine, file del sottofondo); i campi numerici restano della loro misura.
