# Componenti di terzi e crediti

Home3Drone usa i componenti qui sotto. Ognuno resta sotto la propria licenza (che permette anche l'uso commerciale), mentre il codice di Home3Drone è sotto la propria licenza per uso non commerciale (file `LICENSE`).
Questo elenco corrisponde alla versione 1.1.491; va aggiornato se si aggiungono librerie, immagini o icone di altri.

## three.js (r128): licenza MIT
- Uso: motore della vista 3D. Viene caricato da `cdnjs.cloudflare.com`; una copia identica (`three.min.js`, r128) è inclusa nel pacchetto come riserva per l'uso senza internet.
- Sito: https://threejs.org · Codice: https://github.com/mrdoob/three.js
- Copyright © 2010-2021 three.js authors.

```
The MIT License

Copyright © 2010-2021 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Material Design Icons (Pictogrammers): licenza Apache 2.0
- Uso: i tracciati vettoriali di molte icone dei dispositivi (luce, presa, sensore, telecamera, ecc.) sono ripresi dalla libreria MDI, in alcuni casi adattati per dimensione e colore.
- Sito: https://pictogrammers.com/library/mdi/ · Licenza: https://www.apache.org/licenses/LICENSE-2.0
- Copyright © Pictogrammers e collaboratori.
- Per la distribuzione in forma di codice, la licenza Apache 2.0 chiede di accompagnare il lavoro con una copia del testo della licenza: il testo è nel file `LICENSES/Apache-2.0.txt` (incluso anche nel pacchetto di installazione).

## Home Assistant
- Uso: l'app si collega a Home Assistant (WebSocket e interfaccia pubblica) per leggere gli stati. Non contiene codice di Home Assistant.
- «Home Assistant» è un marchio dei rispettivi titolari (Open Home Foundation). Home3Drone è un progetto indipendente, **non ufficiale e non affiliato**, né approvato da loro.

## Marchi e nomi di prodotti
I nomi di prodotti e aziende citati (per esempio Home Assistant) appartengono ai rispettivi titolari e sono usati solo per indicare la compatibilità. Nessun nome o logo di terzi è usato come marchio di questo progetto. Le forme degli arredi e dei dispositivi sono disegni generici originali, non riproduzioni di prodotti o di design specifici.

## Strumenti di prova (non distribuiti con l'app)
- jsdom (MIT) e three (MIT) per i test: sono dipendenze di sviluppo del kit di test.

## Immagini del progetto
Le immagini in `custom_components/home3drone/brand/` (icona e logo) sono opera dell'autore: se non è così, indicare qui l'origine e la licenza prima di pubblicare.
