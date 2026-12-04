import type { ImageId } from "@/components/Picture";

/**
 * Pagina Settori — contenitori fotografici.
 *
 * Le fotografie definitive NON sono ancora scelte: ogni scena è un
 * contenitore con un identificativo (slot). Finché `image` è vuoto la pagina
 * mostra un segnaposto neutro con il nome dello slot.
 *
 * Per inserire una foto: aggiungerla con `npm run images` (scripts/optimize-images.mjs: così
 * compare in images.generated.json con alt, origine e crediti), poi
 * indicarne l'id in `image`. `focus` regola il ritaglio (object-position),
 * `ratio` e `ratioMobile` le proporzioni del contenitore.
 *
 * Gli ambiti sono quelli già documentati nel sito (docs/01-ricerca.md): sono
 * esempi di applicazione, non nomi di clienti.
 */
export type SceneLayout = "full" | "framed" | "close" | "wide";

export type SceneSlot = {
  slot: string;
  /** Ancora storica della vecchia pagina: i link della home atterrano qui */
  anchor: string;
  ambito: string;
  layout: SceneLayout;
  ratio: string;
  ratioMobile: string;
  image?: ImageId;
  focus?: string;
};

export const scenes: SceneSlot[] = [
  {
    slot: "SETTORI_SCENA_01",
    anchor: "subacquea",
    ambito: "Subacquea",
    layout: "full",
    ratio: "21 / 9",
    ratioMobile: "4 / 5",
  },
  {
    slot: "SETTORI_SCENA_02",
    anchor: "sport-invernali",
    ambito: "Sport invernali",
    layout: "framed",
    ratio: "4 / 3",
    ratioMobile: "4 / 3",
  },
  {
    slot: "SETTORI_SCENA_03",
    anchor: "sicurezza-e-soccorso",
    ambito: "Soccorso e sicurezza",
    layout: "close",
    ratio: "3 / 4",
    ratioMobile: "4 / 5",
  },
  {
    slot: "SETTORI_SCENA_04",
    anchor: "difesa",
    ambito: "Difesa",
    layout: "wide",
    ratio: "16 / 9",
    ratioMobile: "4 / 3",
  },
  {
    slot: "SETTORI_SCENA_05",
    anchor: "cererie",
    ambito: "Cererie",
    layout: "close",
    ratio: "1 / 1",
    ratioMobile: "1 / 1",
  },
  {
    slot: "SETTORI_SCENA_06",
    anchor: "altre-applicazioni",
    ambito: "Industria",
    layout: "full",
    ratio: "16 / 9",
    ratioMobile: "4 / 5",
  },
];

/** Il componente reale, protagonista dell'atto 03 */
export const macro: Omit<SceneSlot, "anchor" | "ambito" | "layout"> = {
  slot: "SETTORI_COMPONENTE_MACRO",
  ratio: "1 / 1",
  ratioMobile: "1 / 1",
};

/** Che cosa si valuta nella personalizzazione: solo voci, nessun valore */
export const aspects = ["Forma", "Dimensioni", "Materiale", "Lavorazione"];
