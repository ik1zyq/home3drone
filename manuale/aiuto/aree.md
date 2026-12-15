## Ringhiera del balcone
@s: Ringhiera del balcone, sì o no.
@m: Ringhiera
@p: balcone
Mette o toglie la ringhiera intorno al balcone. Sui lati appoggiati a un muro manca da sola, quindi non devi toglierla a mano.

## Lato dei pali (porticato)
@s: Da che lato del porticato stanno i pali.
@m: Lato dei pali
@p: porticato
Il porticato (o tettoia) si appoggia alla casa dal lato opposto ai pali. Scegli il lato dei pali (Alto, Destra, Basso, Sinistra) in modo che il lato libero guardi il muro della casa.

## Altezza lato opposto
@s: Altezza dal lato appoggiato al muro (vuoto = uguale).
@m: Altezza lato opposto
@p: porticato
Vuoto = stessa altezza dei pali: la tettoia è piana. Con un valore diverso la tettoia è inclinata.

## Pali anche sul lato opposto
@s: Mette i pali anche dal lato del muro.
@m: Pali anche sul lato opposto
@p: porticato
Di norma il lato opposto ai pali si appoggia al muro della casa. Con la casella accesa ci sono pali anche lì, utile per un porticato staccato dalla casa.

## Struttura del porticato
@s: Trave e traverse che reggono la tettoia.
@m: Altezza trave|Numero traverse
@p: porticato
La tettoia è fatta di pali, una trave sul lato dei pali (e sul lato opposto se ci sono pali) e traverse che le scavalcano. Qui regoli altezza della trave (da 5 a 60 cm), numero (da 2 a 40), larghezza e spessore (da 3 a 40 cm) delle traverse e quanto sporgono (da 0 a 150 cm). Sono tutti dettagli estetici: non cambiano il comportamento.

## Superficie dell'area
@s: Erba, ghiaia, autobloccanti o asfalto.
@m: Erba|Ghiaia|Autobloccanti|Asfalto
@p: area
Una Area è una superficie esterna (giardino, vialetto, parcheggio) senza pavimento interno né nome sul pavimento. Scegli il materiale: cambia il colore di partenza.

## Colore da entità
@s: L'area cambia colore secondo lo stato di un'entità.
@m: ID/entità
@p: area
Collega l'area a un'entità di Home Assistant (interruttore, sensore, allarme, porta, persona…). Per ogni regola scrivi uno stato (per esempio «on», «armed_away», «unavailable») e un colore: quando l'entità ha quello stato l'area si colora; se la casella «Pulsa» è accesa il colore pulsa. Se nessuna regola corrisponde l'area resta del colore del materiale.

Si possono usare fino a 3 regole. Serve, per esempio, per un vialetto che si accende di blu quando si accende il corrispondente interruttore, o un prato rosso con l'allarme inserito.

## Prova (area)
@s: Mostra il colore di una regola anche senza entità.
@m: Prova
@p: area
Per vedere come si colora l'area con una regola, anche senza che l'entità abbia quello stato. Ricordati di rimetterla su «Nessuna» a fine prova: resta salvata nella pianta.

## Torna stanza
@s: Riporta l'area a una stanza normale.
@m: Torna stanza
@p: area
Toglie la superficie esterna e il colore da entità: l'area torna una stanza normale, con pavimento e nome.

## Altezza ringhiera e spessore soletta (balcone)
@s: Altezza della ringhiera e spessore della soletta del balcone.
@m: Altezza ringhiera|Spessore soletta
@p: balcone
@v: 1.1.911
«Altezza ringhiera» (da 60 a 200 cm, di partenza 100) compare solo con la ringhiera accesa. «Spessore soletta» (da 5 a 60 cm, di partenza 20) è lo spessore del pavimento del balcone.

## Pali del porticato
@s: Altezza, numero e sezione dei pali del porticato.
@m: Altezza lato pali|Numero pali|Sezione palo
@p: porticato
@v: 1.1.911
«Altezza lato pali» da 100 a 800 cm; «Numero pali» da 2 a 16; «Sezione palo» da 5 a 60 cm. Con «Altezza lato opposto» vuota la tettoia è piana.

## Tende del porticato
@s: Aggiunge tende sotto il porticato, divise in teli.
@m: Tende|Numero teli|Teli presenti
@p: porticato
@v: 1.1.911
Con «Sì» compaiono le tende. «Numero teli» (da 1 a 24) le divide in teli; con «Teli presenti» spegni quelli che non vuoi, gli altri restano dove sono. Il telo 1 è il più vicino al lato dei pali; in Edit 2D i numeri compaiono sulla pianta.

## Colore legno (porticato)
@s: Colore del legno del porticato (Auto = predefinito).
@m: Colore legno
@p: porticato
@v: 1.1.911
Colore di pali, trave e traverse. «Auto» usa il colore di partenza.
