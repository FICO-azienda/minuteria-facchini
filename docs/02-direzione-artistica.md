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
| **Le persone** | la famiglia, l'ingegno, il rapporto diretto | citazioni, parole chiave in blu minerale, fotografie d'archivio trattate come documenti |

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
- Il colore costruisce l'identità ma non chiede attenzione: un solo accento,
  il blu minerale.

## Palette — «Obsidian & Mineral Blue»

Revisione del 4/12/2026: sostituisce «petrolio e rame». Obiettivo: eleganza
industriale di fascia alta, colore usato poco e con rigore; tipografia e
fotografie restano protagoniste. Le versioni precedenti (carta avorio, poi
bianco con petrolio e rame) sono superate.

| Token | Hex | Ruolo |
| --- | --- | --- |
| `--obsidian` Obsidian Black | `#151A1C` | testo, pulsanti primari, superfici scure (CTA, capitoli) |
| `--porcelain` Warm Porcelain | `#F6F5F1` | fondo principale |
| `--mineral` Mineral Blue | `#315366` | unico accento: parole evidenziate nei titoli, link, numerazioni, hover dei pulsanti |
| `--titanium` Brushed Titanium | `#ADB8BA` | testo secondario su fondo scuro |
| `--ice` Ice Titanium | `#C7D5DC` | accento su fondo scuro, contorno del focus su scuro |
| `--white` Pure White | `#FFFFFF` | testo su scuro, elementi che devono staccare dal fondo |
| `--porcelain-deep` (derivato) | `#ECEBE6` | superfici secondarie, campi |
| `--graphite` (derivato) | `#53595B` | testo secondario su chiaro |
| `--night` (derivato) | `#14222B` | blu notte/grafite del piè di pagina |
| `--danger` (funzionale) | `#A3261B` | solo errori dei moduli |

I componenti non usano mai i valori esadecimali: usano i **ruoli** definiti in
`globals.css` (`--paper`, `--ink`, `--ink-soft`, `--accent`, `--action`,
`--action-hover`, `--on-dark`, `--accent-on-dark`, `--ink-soft-on-dark`,
`--surface-dark`, `--surface-night`, `--line*`). Dentro `.on-dark` i ruoli si
scambiano da soli (accento → ghiaccio, testo secondario → titanio).

Contrasti (WCAG 2.x), tutti ≥ AA:

| Coppia | Rapporto |
| --- | --- |
| ossidiana su porcellana | 16,1:1 |
| grafite su porcellana / su porcellana scura | 6,5:1 / 6,0:1 |
| minerale su porcellana / su porcellana scura | 7,5:1 / 6,9:1 |
| bianco su minerale (hover, etichetta «Archivio Facchini») | 8,2:1 |
| bianco su ossidiana | 17,5:1 |
| ghiaccio su ossidiana / su blu notte | 11,7:1 / 10,8:1 |
| titanio su ossidiana / su blu notte | 8,6:1 / 8,0:1 |
| rosso errore su porcellana | 6,8:1 |

Regole d'uso:

- Il minerale non si usa mai come testo su ossidiana (2,1:1): su scuro
  l'accento è il ghiaccio.
- Pulsante primario: ossidiana con testo bianco, all'hover sale il minerale.
  Su fondo scuro si inverte (bianco con testo ossidiana, hover ghiaccio).
  Secondario: bordo sottile ossidiana, all'hover si riempie.
- Le fotografie non ricevono filtri o viraggi di palette.

## Tipografia — una famiglia che cambia forma

| Ruolo | Carattere | Perché |
| --- | --- | --- |
| Titoli e testo | **Archivo** (variabile, asse larghezza 62–125) | Un grottesco di tradizione ottocentesca, robusto e leggibile. L'asse della larghezza permette di passare da titoli espansi e leggeri (precisione, respiro) a etichette condensate e piene (forza, segnaletica d'officina): **lo stesso materiale lavorato in forme diverse**, come fa l'azienda. |
| Annotazioni | **IBM Plex Mono** | Le etichette delle tavole, le quote, i dati del cartiglio. È il registro del disegno tecnico. |

Nessun corsivo nel sito (revisione dell'1/12/2026): le parole in evidenza
nei titoli cambiano solo colore (blu minerale, ghiaccio su fondo scuro). Evitati di proposito: Inter, Roboto,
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
- `Dimension` — separatore annotato, due varianti: `technical` (quota) ed `editorial` (filetto e didascalia); decorativo, `aria-hidden`.
- `Lines` — titoli rivelati riga per riga da una maschera.
- `Picture` — `<picture>` AVIF/WebP responsive, lazy, colore medio come segnaposto.
- `Button` — pieno (ossidiana, hover minerale), contorno, testuale; riempimento che sale come un livello.
- `ContactForm` — validazione accessibile, allegati con trascinamento.

## Sistema grafico tecnico (revisione del 4/12/2026)

Principio: **sottrarre, non aggiungere**. Gli elementi tecnici sono pochi,
ognuno con un compito preciso; lo spazio bianco non va riempito.

**Linee.** Un solo spessore per tutto: `--stroke` (1 px). Il solo segno a
2 px (`--stroke-mark`) è il segno di fase del righello. Colori: `--ink` per le
linee principali, `--line-strong` per le secondarie (tacche minori), `--line`
per i filetti di separazione. Nessuna linea tratteggiata, nessun bagliore.

**Micro-testi.** Due sole taglie in IBM Plex Mono maiuscolo, spaziatura 0,1 em:
`--fs-label` 12 px (etichette, numeri di tavola, indici) e `--fs-micro` 11 px
(etichette sulle foto, voci del cartiglio, didascalie d'archivio). Mai sotto
gli 11 px. Il logo resta com'è.

**Numerazione.** Un solo sistema, sempre a due cifre:
- pagina → «Tav. 01» + filetto corto (`--rule-index`, 32 px) + etichetta;
- capitolo di pagina → «01 · Le origini»;
- elemento di una serie → «01 / 06» (e «07 / ?» per il settore che non c'è ancora);
- figura d'archivio → «Fig. 01».
Il numero è in blu minerale (`--accent`), l'etichetta in `--ink-soft`.

**Separatori.** Tre varianti, dalla più semplice alla più elaborata:
1. filetto editoriale (`border-top` 1 px) — il caso normale;
2. `Dimension variant="editorial"` — filetto con didascalia, sotto una foto (Azienda);
3. `Dimension variant="technical"` — quota con estremità e frecce, solo dove la
   pagina si apre su un insieme (mosaico dei settori in home).
L'elemento di processo è uno solo: il righello del metodo in home.

**Righello del metodo.** SVG vettoriale (nitido a ogni densità di pixel),
80 divisioni: tacca minore 8 px, media (ogni 5) 16 px, lunga (ogni 20) 28 px.
Le tacche lunghe cadono esattamente sull'inizio delle quattro fasi e sotto i
segni di fase. Nessun numero sulla scala: il righello dà il ritmo, non misura.
Su mobile diventa verticale, a passo fisso, senza pretesa di allineamento.

**Mirino.** Vive nel marchio. Nessun uso decorativo ingrandito.

**Fotografie d'archivio.** Niente cornici, passe-partout od ombre: la foto è
un documento, la didascalia si stacca con un filetto; l'etichetta
«Archivio Facchini» (minerale) le distingue da «Foto illustrativa» (ossidiana).

**Uso per pagina.** Home: righello e quota del mosaico. Azienda: registro
editoriale (capitoli numerati, filetto sotto la foto). Competenze: annotazioni
tecniche (indice, «01 / 05», schede d'archivio). Settori: prima la fotografia.
Approccio: numeri di fase e filetti, senza quote intermedie. Footer: il
cartiglio (ragione sociale, sede, P. IVA, tavola, revisione).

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

### Pagina Approccio: il processo disegnato (revisione del 4/12/2026)

Le quattro fasi sono accompagnate da un unico disegno tecnico che evolve con
la lettura: **una geometria di studio**, una piastra forata con due asole in
assonometria isometrica (`components/approccio/ProcessDrawing`). Non è un
prodotto a catalogo e lo dichiara («Geometria di studio · schema
illustrativo»): l'unico pezzo fotografato in archivio (la piastra per la
subacquea) è visibile solo in parte e senza misure, ridisegnarlo vorrebbe dire
inventarne la geometria.

| Fase | Stato del disegno |
| --- | --- |
| 01 Ascoltare | linee guida, punti di riferimento, contorno appena iniziato |
| 02 Progettare | contorno chiuso, fori e asole, quote con soli simboli (L, H, Ø) |
| 03 Realizzare | spessore e superficie (titanio e ghiaccio, senza riflessi) |
| 04 Perfezionare | smusso perimetrale e segno di revisione «A» sull'asola modificata |

Desktop (> 900 px): disegno fermo a sinistra (sticky) con il numero della fase
attiva e quattro tratti di avanzamento; testi a destra. La fase attiva è
l'ultima il cui inizio supera la metà dello schermo (`ProcessScroll`): solo
stato, nessun blocco né snap, reversibile. Mobile e tablet: niente pannello
fermo, per ogni fase numero → titolo → disegno nello stato della fase →
testo. Con `prefers-reduced-motion` gli stati cambiano senza transizioni;
senza JavaScript il pannello mostra il pezzo finito. Solo SVG e CSS.

### Settori — quattro atti (dicembre 2026)

Messaggio: non siamo specializzati in un mercato ma in un mestiere, la
minuteria metallica, che mettiamo al servizio di ambiti diversi. Gli ambiti
mostrati sono applicazioni possibili, non elenchi di clienti.

| Atto | Contenuto | Comportamento |
| --- | --- | --- |
| 01 Antitesi | «Il nostro settore?» → «Non ne abbiamo uno.» + testo | solo tipografia su fondo chiaro; entrata breve (opacità e piccola risalita, maschera per riga) |
| 02 Dimostrazione | «Mondi diversi.» / «Esigenze diverse.» / «Un mestiere capace di adattarsi.» alternate a sei scene | inquadrature diverse (tutta larghezza, incorniciata, ravvicinata, panoramica); la prima si allarga entrando, le altre con il sipario del sistema di reveal; leggero spostamento della foto dentro la cornice |
| 03 Ribaltamento | «Le applicazioni cambiano. / Il nostro mestiere resta.» + macro del componente + quattro voci (forma, dimensioni, materiale, lavorazione) | desktop: contenitore alto 210vh con pannello sticky; l'ultima scena si stringe verso la posizione del macro e sfuma, poi arrivano macro e titolo riga per riga |
| 04 Invito | «Il prossimo settore potrebbe essere il tuo.» + un solo pulsante verso Contatti | reveal standard |

Le immagini sono contenitori neutri (`content/settori.ts`): `SETTORI_SCENA_01`…`06`
e `SETTORI_COMPONENTE_MACRO`, ciascuno con formato desktop e mobile. Per
sostituirli: aggiungere la foto all'archivio (`npm run images`), poi impostare
`image` (e se serve `focus` per il ritaglio) nello slot. Le ancore delle scene
(`#subacquea`, `#sport-invernali`, `#sicurezza-e-soccorso`, `#difesa`,
`#cererie`, `#altre-applicazioni`) restano quelle usate dal mosaico in homepage.

Movimento: tutto è legato alla posizione (`ScrollProgress` scrive `--p`),
solo `transform`, `opacity` e `clip-path`; nessun blocco dello scroll né snap,
tutto reversibile. Sotto i 900 px, con `prefers-reduced-motion` o senza
JavaScript la pagina è una sequenza verticale con tutti i contenuti visibili.
