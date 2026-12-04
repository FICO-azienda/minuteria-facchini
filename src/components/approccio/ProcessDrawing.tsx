import styles from "./ProcessDrawing.module.css";

/*
 * Geometria di studio: una piastra forata con due asole, disegnata in
 * assonometria isometrica. È volutamente neutra: NON è un componente a
 * catalogo e non riproduce un pezzo reale dell'azienda (l'unico pezzo
 * fotografato in archivio è visibile solo in parte e senza misure, quindi
 * ridisegnarlo vorrebbe dire inventarne la geometria). Le quote portano
 * simboli (L, H, Ø), mai valori numerici.
 *
 * Quattro stati, uno per fase, scelti con data-step (1–4) sull'elemento o su
 * un antenato: 1 linee guida e contorno incompleto, 2 disegno quotato,
 * 3 volume e superfici, 4 dettagli e revisione.
 */

// Piastra nel piano (unità del disegno)
const W = 240;
const H = 150;
const R = 18;
const BORE = 24; // foro centrale
const HOLE = 7; // fori di fissaggio
const HX = 96;
const HY = 52;
const SLOT_X = 58;
const SLOT_HALF = 6;
const SLOT_Y = 26;
const T = 16; // spessore, in pixel dello schermo

// Proiezione isometrica del piano (x, y) sullo schermo
const ISO = "matrix(0.866 0.5 -0.866 0.5 0 0)";
const iso = (x: number, y: number) => [0.866 * (x - y), 0.5 * (x + y)] as const;

const rr = (w: number, h: number, r: number) => {
  const x = w / 2;
  const y = h / 2;
  return `M${-x + r} ${-y}H${x - r}A${r} ${r} 0 0 1 ${x} ${-y + r}V${y - r}A${r} ${r} 0 0 1 ${x - r} ${y}H${-x + r}A${r} ${r} 0 0 1 ${-x} ${y - r}V${-y + r}A${r} ${r} 0 0 1 ${-x + r} ${-y}Z`;
};
const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}A${r} ${r} 0 1 0 ${cx + r} ${cy}A${r} ${r} 0 1 0 ${cx - r} ${cy}Z`;
const slot = (cx: number, y1: number, y2: number, w: number) =>
  `M${cx - w} ${y1}A${w} ${w} 0 0 1 ${cx + w} ${y1}V${y2}A${w} ${w} 0 0 1 ${cx - w} ${y2}Z`;

const OUTLINE = rr(W, H, R);
// Il contorno in otto tratti: nella fase 1 se ne vede solo l'inizio
const ex = W / 2;
const ey = H / 2;
const arc = (x: number, y: number) => `A${R} ${R} 0 0 1 ${x} ${y}`;
const EDGES = [
  `M${-ex} ${ey - R}V${-ey + R}`, // lato sinistro
  `M${-ex} ${-ey + R}${arc(-ex + R, -ey)}`,
  `M${-ex + R} ${-ey}H${ex - R}`, // lato di fondo
  `M${ex - R} ${-ey}${arc(ex, -ey + R)}`,
  `M${ex} ${-ey + R}V${ey - R}`,
  `M${ex} ${ey - R}${arc(ex - R, ey)}`,
  `M${ex - R} ${ey}H${-ex + R}`,
  `M${-ex + R} ${ey}${arc(-ex, ey - R)}`,
];
const CHAMFER = rr(W - 12, H - 12, R - 6);
const holes = [
  circle(0, 0, BORE),
  circle(-HX, -HY, HOLE),
  circle(HX, -HY, HOLE),
  circle(-HX, HY, HOLE),
  circle(HX, HY, HOLE),
];
const slots = [slot(-SLOT_X, -SLOT_Y, SLOT_Y, SLOT_HALF), slot(SLOT_X, -SLOT_Y, SLOT_Y, SLOT_HALF)];
const PLATE = [OUTLINE, ...holes, ...slots].join("");
const centres: [number, number][] = [
  [0, 0],
  [-HX, -HY],
  [HX, -HY],
  [-HX, HY],
  [HX, HY],
];

// Quote nel piano
const DL = -H / 2 - 30; // quota della lunghezza
const DH = W / 2 + 30; // quota della larghezza
const arrow = (x: number, y: number, dx: number, dy: number) =>
  `M${x} ${y}L${x + dx * 9 - dy * 3} ${y + dy * 9 + dx * 3}L${x + dx * 9 + dy * 3} ${y + dy * 9 - dx * 3}Z`;
const DIM_LINES = [
  // lunghezza L
  `M${-W / 2} ${-H / 2 - 6}V${DL - 6}M${W / 2} ${-H / 2 - 6}V${DL - 6}M${-W / 2} ${DL}H${W / 2}`,
  // larghezza H
  `M${W / 2 + 6} ${-H / 2}H${DH + 6}M${W / 2 + 6} ${H / 2}H${DH + 6}M${DH} ${-H / 2}V${H / 2}`,
  // diametro del foro centrale: richiamo a 45°
  `M${BORE * 0.707} ${BORE * 0.707}L${BORE + 34} ${BORE + 34}`,
].join("");
const DIM_HEADS = [
  arrow(-W / 2, DL, 1, 0),
  arrow(W / 2, DL, -1, 0),
  arrow(DH, -H / 2, 0, 1),
  arrow(DH, H / 2, 0, -1),
  arrow(BORE * 0.707, BORE * 0.707, 0.707, 0.707),
].join("");
const tL = iso(0, DL - 12);
const tH = iso(DH + 14, 0);
const tD = iso(BORE + 40, BORE + 40);

// Spigoli verticali del volume: i punti estremi del contorno visti in isometria
const k = R * 0.7071;
const WALLS = [iso(-ex + R - k, ey - R + k), iso(ex - R + k, -ey + R - k)]
  .map(([x, y]) => `M${x} ${y - T}V${y}`)
  .join("");

// Revisione (fase 4): richiamo dall'asola destra al triangolo di revisione
const revFrom = iso(SLOT_X, SLOT_Y);
const revTo = [revFrom[0] + 54, revFrom[1] + 46] as const;

export function ProcessDrawing({ uid, step, className }: { uid: string; step?: 1 | 2 | 3 | 4; className?: string }) {
  const face = `pd-face-${uid}`;
  return (
    <svg
      className={`${styles.svg} ${className ?? ""}`}
      viewBox="-230 -150 460 330"
      data-step={step}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={face} gradientUnits="userSpaceOnUse" x1="-160" y1="-100" x2="160" y2="110">
          <stop offset="0" className={styles.faceA} />
          <stop offset="0.55" className={styles.faceB} />
          <stop offset="1" className={styles.faceC} />
        </linearGradient>
      </defs>

      {/* 01 · linee guida e punti di riferimento */}
      <g className={styles.construct}>
        <g transform={ISO}>
          <path d={`M-150 0H150M0 -100V100M-140 ${-H / 2}H140M-140 ${H / 2}H140M${-W / 2} -95V95M${W / 2} -95V95`} />
        </g>
        {centres.map(([x, y]) => {
          const [px, py] = iso(x, y);
          return (
            <path
              key={`${x}${y}`}
              className={styles.point}
              d={`M${px - 5} ${py}H${px + 5}M${px} ${py - 5}V${py + 5}`}
            />
          );
        })}
      </g>

      {/* 03 · volume: la piastra ripetuta sotto, spostata dello spessore */}
      <g className={styles.side} style={{ ["--t" as string]: `${T}px` }}>
        {/* copie intermedie: riempiono il fianco fra la faccia superiore e quella inferiore */}
        {[0.75, 0.5, 0.25].map((f) => (
          <g key={f} transform={`translate(0 ${-T * f})`}>
            <path className={styles.fill} d={PLATE} fillRule="evenodd" transform={ISO} />
          </g>
        ))}
        <path d={PLATE} fillRule="evenodd" transform={ISO} />
        <path className={styles.wall} d={WALLS} />
      </g>

      {/* 03 · superficie superiore */}
      <g className={styles.top} transform={ISO}>
        <path d={PLATE} fillRule="evenodd" fill={`url(#${face})`} />
      </g>

      {/* 01–02 · contorno e lavorazioni, tracciati */}
      <g className={styles.lines} transform={ISO}>
        {EDGES.map((d, i) => (
          <path key={d} className={i < 3 ? undefined : styles.edge} d={d} style={{ ["--i" as string]: i - 3 }} />
        ))}
        {[...holes, ...slots].map((d, i) => (
          <path key={d} className={styles.feature} d={d} style={{ ["--i" as string]: i + 5 }} />
        ))}
      </g>

      {/* 04 · smusso perimetrale */}
      <g className={styles.chamfer} transform={ISO}>
        <path d={CHAMFER} />
      </g>

      {/* 02 · quote, solo simboli */}
      <g className={styles.dims}>
        <g transform={ISO}>
          <path d={DIM_LINES} />
          <path className={styles.head} d={DIM_HEADS} />
        </g>
        <text x={tL[0]} y={tL[1]} textAnchor="middle">
          L
        </text>
        <text x={tH[0] + 8} y={tH[1]} textAnchor="start">
          H
        </text>
        <text x={tD[0] + 4} y={tD[1] + 4} textAnchor="start">
          Ø
        </text>
      </g>

      {/* 04 · revisione: l'asola corretta dopo la prova */}
      <g className={styles.rev}>
        <g transform={ISO}>
          <path className={styles.revShape} d={slots[1]} />
        </g>
        <path
          className={styles.revLeader}
          d={`M${revFrom[0]} ${revFrom[1]}L${revTo[0]} ${revTo[1]}H${revTo[0] + 14}`}
        />
        <path className={styles.revMark} d={`M${revTo[0] + 16} ${revTo[1] + 6}l9 -16l9 16z`} />
        <text x={revTo[0] + 25} y={revTo[1] + 3.5} textAnchor="middle" className={styles.revText}>
          A
        </text>
      </g>
    </svg>
  );
}
