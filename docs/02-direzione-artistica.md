# Fase 2 — Direzione artistica

## Concept: «Tavola tecnica»

Ogni componente di Minuteria Facchini nasce su un foglio: un'esigenza del
cliente che diventa disegno, poi pezzo. Il sito è impaginato come una tavola
di disegno tecnico: carta bianca, inchiostro, linee di quota, il cartiglio
nell'angolo. Sopra questo foglio appoggiamo la materia — fotografie grandi,
dettagli di metallo — e la voce delle persone che lo lavorano.

Tre registri convivono e hanno ciascuno un ruolo preciso:

| Registro | Che cosa racconta | Come si vede |
| --- | --- | --- |
| **Il progetto** | precisione, metodo, ascolto tecnico | quote, griglie, numerazione delle tavole, etichette monospaziate |
| **La materia** | il metallo, la lavorazione, il pezzo finito | fotografia grande, ritagli netti, rivelazioni "a sipario" |
| **Le persone** | la famiglia, l'ingegno, il rapporto diretto | citazioni, parole chiave in rame, fotografie d'archivio trattate come documenti |

L'idea guida, ripetuta in forme diverse in tutto il sito: **il pezzo che ancora
non esiste**. Il cliente arriva con una domanda; l'azienda risponde con un
componente. Il sito non mostra un catalogo, mostra un modo di lavorare.

## Posizionamento visivo

- **Non** il sito industriale con il blu aziendale di serie, **non** il template AI con
  gradienti e card tutte uguali.
- Solidità da grande gruppo (impaginazione ampia, titoli grandi, ritmo
  lento, fotografia protagonista) con la sensibilità di uno studio di design
  (spazi generosi, tipografia curata, dettagli grafici ispirati al disegno
  tecnico).
- Calore di un'azienda di famiglia affidato alle immagini d'archivio
  presentate con didascalia e al tono dei testi, non al colore del fondo.

## Palette — "petrolio e rame"

Fondo bianco puro: la prima versione su carta avorio risultava troppo «da
template» (revisioni del 28/11 e dell'1/12/2026). Le superfici
scure sono color petrolio; il rame resta l'accento.

| Token | Hex | Uso | Contrasto |
| --- | --- | --- | --- |
| `--paper` Carta | `#FFFFFF` | fondo principale | — |
| `--paper-deep` Carta scura | `#F1F3F3` | superfici secondarie, campi | — |
| `--ink` Inchiostro | `#151A1C` | testo, linee | 15,9:1 su carta |
| `--ink-soft` Grafite | `#53595B` | testo secondario | 6,5:1 su carta, 5,7:1 su carta scura |
| `--oxide` Petrolio | `#0F4B57` | sezioni scure (storia, CTA finale, piè di pagina) | carta su petrolio 8,8:1 |
| `--oxide-deep` Petrolio scuro | `#0A353E` | riservato a fondi più scuri | — |
| `--copper` Rame | `#9C4322` | link e accenti su carta | 5,9:1 su carta |
| `--copper-strong` Rame pieno | `#9C4322` | fondo pulsanti principali | carta su rame 5,9:1 |
| `--copper-glow` Rame chiaro | `#F0A983` | accenti su fondo petrolio | 5,0:1 su petrolio |
| `--sand` Grigio azzurro | `#B4C7CA` | testo secondario su petrolio | 5,5:1 su petrolio |

Regola d'uso: carta e inchiostro occupano quasi tutta la superficie; il
petrolio scandisce i capitoli; il rame è un accento (CTA, quote, parole chiave)
e non supera mai una piccola percentuale della pagina. Tutte le coppie usate
per il testo superano WCAG AA.

## Tipografia — una famiglia che cambia forma

| Ruolo | Carattere | Perché |
| --- | --- | --- |
| Titoli e testo | **Archivo** (variabile, asse larghezza 62–125) | Un grottesco di tradizione ottocentesca, robusto e leggibile. L'asse della larghezza permette di passare da titoli espansi e leggeri (precisione, respiro) a etichette condensate e piene (forza, segnaletica d'officina): **lo stesso materiale lavorato in forme diverse**, come fa l'azienda. |
| Annotazioni | **IBM Plex Mono** | Le etichette delle tavole, le quote, i dati del cartiglio. È il registro del disegno tecnico. |

Nessun corsivo nel sito (revisione dell'1/12/2026): le parole in evidenza
nei titoli cambiano solo colore. Evitati di proposito: Inter, Roboto,
Poppins e gli abbinamenti serif corsivo + grottesco, ormai riconoscibili
come "estetica AI". I font sono scaricati
in fase di build e serviti dal dominio del sito (nessuna richiesta a Google
dal browser del visitatore: meglio per prestazioni e privacy).

Scala: titoli fluidi con `clamp()` da 3,1 rem a 9,5 rem; testo 16–18 px;
interlinea 1,6; misura del testo 60–68 caratteri.

## Stile fotografico

1. **Immagini aziendali autentiche** (dall'archivio del vecchio sito):
   presentate come documenti, con didascalia «Archivio Facchini», mai
   ingrandite oltre la loro risoluzione reale.
2. **Immagini illustrative** (Unsplash/Pexels, licenza verificata): solo
   dettagli di materiale, lavorazioni generiche e contesti dei settori.
   Scelte calde, desaturate, con luce naturale. Mai presentate come lo
   stabilimento o i prodotti dell'azienda: ogni immagine è registrata come
   "illustrativa" in `assets-source/selection.json` e la pagina *Crediti
   immagini* le elenca tutte.
3. Leggero viraggio caldo e desaturazione per rendere coerenti fonti diverse.

## Struttura del sito

| Pagina | URL | Ruolo |
| --- | --- | --- |
| Home | `/` | posizionamento e percorso completo in sintesi |
| Azienda | `/azienda/` | la storia: famiglia, ingegno, subacquea, Miami |
| Competenze | `/competenze/` | che cosa sappiamo fare, senza diventare un catalogo |
| Settori | `/settori/` | la versatilità: sei ambiti applicativi |
| Approccio | `/approccio/` | le quattro fasi: ascoltare, progettare, realizzare, perfezionare |
| Contatti | `/contatti/` | modulo con allegato, recapiti, come arrivare |
| Privacy | `/privacy/` | informativa (da completare con i dati del titolare) |
| Crediti immagini | `/crediti-immagini/` | provenienza e licenza di ogni immagine |

## Gerarchia dell'homepage

Versione minimal (revisione dell'1/12/2026, riferimenti: Fincantieri,
Technoprobe, The Boring Company):

1. **Panorama** — si apre sul lago a tutto schermo con la promessa «Il pezzo
   che ancora non esiste». Scorrendo la visuale si allontana e il lago diventa
   il centro di un mosaico 3×3 con i settori (sci, vigili del fuoco,
   subacquea, difesa, cererie, soccorso, industria). Lo scroll resta nativo:
   la sezione è alta 3,3 schermi e il mosaico resta fermo mentre la si
   attraversa. Con il movimento ridotto o senza JavaScript il mosaico è statico.
   Il mosaico finale occupa circa il 96% della larghezza (margini 12–36 px,
   spazi tra le foto 6–14 px, angoli arrotondati 8–13 px, costanti durante
   tutto lo zoom); le proporzioni delle foto si adattano allo schermo
   (revisione del 4/12/2026, riferimento: HII).
2. **Il nostro mestiere** — due righe e due link (storia, competenze).
3. **Metodo** — il righello con le quattro fasi.
4. **CTA finale** — «Hai un componente da realizzare?»

Storia, competenze e settori completi sono nelle rispettive pagine.

## Sistema di componenti

- `SiteHeader` — fisso, si compatta e si nasconde allo scroll; menu mobile a schermo intero con focus trap.
- `SiteFooter` — il **cartiglio**: ragione sociale, indirizzo, recapiti impaginati come il riquadro dati di una tavola.
- `SectionHead` — numero di tavola + etichetta + titolo.
- `Dimension` — linea di quota animata (decorativa, `aria-hidden`).
- `Lines` — titoli rivelati riga per riga da una maschera.
- `Picture` — `<picture>` AVIF/WebP responsive, lazy, colore medio come segnaposto.
- `Button` — pieno (rame), contorno, testuale; riempimento che sale come un livello.
- `ContactForm` — validazione accessibile, allegati con trascinamento.

## Movimento

- Ingresso dei contenuti allo scroll: righe dei titoli da maschera, immagini
  rivelate a sipario, quote che si tracciano.
- Microinterazioni: frecce che avanzano, sottolineature che partono dal
  centro come una quota, simbolo del centro foro che ruota sul logo.
- Nessuno scroll hijacking, nessun 3D, nessuna animazione continua.
- Un solo `IntersectionObserver` per tutto il sito; animazioni solo su
  `transform`, `opacity`, `clip-path`.
- `prefers-reduced-motion: reduce` → tutto visibile e fermo. Senza JS → tutto
  visibile.

### Ritmo dello scroll (revisione del 4/12/2026)

Un solo momento narrativo dominante alla volta, senza mai bloccare lo scroll.
Quattro famiglie di transizione, nient'altro:

| Famiglia | Dove | Come |
| --- | --- | --- |
| **Ingresso editoriale** | titoli, testi, etichette, quote | `data-reveal` up / lines / draw: salita di 24 px, 700 ms (righe 850 ms, 80 ms tra una riga e l'altra), easing morbido |
| **Ingresso fotografico** | foto e ritratti | `data-reveal="wipe"`: sipario di 1000 ms; la didascalia (e la cornice del ritratto) arriva con la foto, non prima |
| **Capitolo narrativo** | capitoli di Azienda, fasi di Approccio, Intro e Metodo in home | `data-chapter` (`ChapterFocus`): il capitolo è pieno quando il suo contenuto attraversa la linea di lettura (42% dello schermo); quello in arrivo e quello superato si attenuano fino a 0,3 (0,6 sul telefono). Solo opacità legata alla posizione: reversibile, identica avanti e indietro |
| **Hero e mosaico** | panorama della home | animazione dedicata, invariata |

- `data-reveal-group`: su schermi ≥ 901 px foto e testo affiancati entrano
  insieme (90 ms l'uno dall'altro), così il titolo non anticipa la sua
  foto. Sul telefono, dove sono impilati, ognuno entra quando lo si raggiunge.
- Reti di sicurezza: un elemento già superato (scroll veloce, salto a
  un'ancora) viene mostrato subito; in fondo alla pagina si mostra tutto; un
  capitolo con il focus da tastiera torna sempre pieno.
- Spazio verticale: `--section` = `clamp(80px, 10vw, 168px)`; ridotti i
  vuoti fra Intro e Metodo in home, fra i settori e intorno alle quote di
  Approccio. Nessun `min-height` aggiunto per separare le sezioni.

### Pagina Competenze (revisione del 4/12/2026)

- **Indice numerato**: pulsanti alti 44 px con testo leggibile; lo stato
  attivo (`aria-current`) segue la sezione che si sta leggendo (`TocSpy`).
  Da 1200 px in su l'indice resta agganciato sotto l'header (o in cima quando
  l'header si nasconde, tramite `html[data-header-hidden]`); sotto i 1200 px
  resta nel flusso, impilato. Salti e link diretti (`/competenze/#colorazione`)
  portano il titolo sotto header e indice, mai coperto.
- **Foto d'archivio**: miniatura più grande (170–240 px) su un fondo carta
  scura, con etichetta «Archivio Facchini» e lente. Al click si apre un
  `<dialog>` nativo con la foto alla sua risoluzione reale, mai oltre (Esc,
  clic sullo sfondo o «Chiudi» chiudono; il focus torna alla miniatura). Le
  foto illustrative restano marcate «Foto illustrativa» e non sono ingrandibili.
- **Gerarchia del testo**: il valore per il cliente più grande del testo
  tecnico, le voci di dettaglio da 0,74 a 0,8 rem; spazio fra le sezioni
  ridotto a `clamp(88px, 10.5vw, 168px)`.
- **Sipario fotografico**: l'etichetta della foto compare con la foto, non prima.
