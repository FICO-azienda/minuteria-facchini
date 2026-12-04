import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { phases } from "@/content/method";
import styles from "./Method.module.css";

/*
 * Tacche del righello, in unità del viewBox (800 = tutta la lunghezza).
 * 80 divisioni: tacca media ogni 5, lunga ogni 20, cioè esattamente
 * sull'inizio di ciascuna delle quattro fasi. Nessun numero: il righello
 * dà il ritmo, non misura nulla.
 */
const DIV = 80;
const STEP = 800 / DIV;
const tick = (i: number, h: number) => `M${i * STEP} 0v${h}`;
const all = Array.from({ length: DIV - 1 }, (_, k) => k + 1);
const minor = all
  .filter((i) => i % 5 !== 0)
  .map((i) => tick(i, 8))
  .join("");
const medium = all
  .filter((i) => i % 5 === 0 && i % 20 !== 0)
  .map((i) => tick(i, 16))
  .join("");
const major = all
  .filter((i) => i % 20 === 0)
  .map((i) => tick(i, 28))
  .join("");

/** Il metodo disegnato come un righello: quattro tacche, quattro fasi. */
export function Method() {
  return (
    <section className={styles.section} aria-labelledby="method-title">
      <div className="wrap" data-chapter>
        <SectionHead
          id="method-title"
          label="Approccio"
          title={[
            <>Come nasce</>,
            <>
              un pezzo <em>su misura.</em>
            </>,
          ]}
          intro={<p>Quattro fasi, dalla prima telefonata al componente in uso.</p>}
        />

        <div className={styles.ruler} data-reveal="ruler">
          <div className={styles.scale} aria-hidden="true">
            <svg
              className={`${styles.ticks} ${styles.ticksH}`}
              viewBox="0 0 800 56"
              preserveAspectRatio="none"
              shapeRendering="crispEdges"
            >
              <path className={styles.minor} d={minor} />
              <path d={medium} />
              <path d={major} />
            </svg>
            <span className={`${styles.ticks} ${styles.ticksV}`} />
          </div>
          <ol className={styles.phases} role="list">
            {phases.map((p, i) => (
              <li key={p.n} className={styles.phase} style={{ ["--i" as string]: i }}>
                <span className={styles.marker} aria-hidden="true" />
                <span className={styles.n}>{p.n}</span>
                <h3 className={styles.verb}>{p.verb}</h3>
                <p className={styles.lead}>{p.lead}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.more} data-reveal="up">
          <Button href="/approccio/" variant="ghost">
            Il nostro approccio
          </Button>
        </div>
      </div>
    </section>
  );
}
