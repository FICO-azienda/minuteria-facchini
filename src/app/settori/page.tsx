import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { SceneMedia } from "@/components/settori/SceneMedia";
import { ScrollProgress } from "@/components/settori/ScrollProgress";
import { Button } from "@/components/ui/Button";
import { Lines } from "@/components/ui/Lines";
import { aspects, macro, scenes, type SceneSlot } from "@/content/settori";
import styles from "./settori.module.css";

export const metadata: Metadata = pageMeta({
  title: "Settori applicativi",
  description:
    "Non siamo specializzati in un settore, ma nella minuteria metallica su misura: un mestiere che mettiamo al servizio di ambiti diversi.",
  path: "/settori/",
});

const n = (i: number) => String(i + 1).padStart(2, "0");

/** Una scena dell'atto 02: cornice, foto (o segnaposto), didascalia minima. */
function Scene({
  s,
  i,
  sizes,
  className,
  grow,
}: {
  s: SceneSlot;
  i: number;
  sizes: string;
  className?: string;
  /** La cornice si allarga entrando (passaggio dall'atto 01) invece del sipario */
  grow?: boolean;
}) {
  return (
    <figure
      id={s.anchor}
      className={`${styles.scene} ${className ?? ""}`}
      data-layout={s.layout}
      data-progress={grow ? "enter" : undefined}
    >
      <div className={styles.sceneFrame} data-reveal={grow ? undefined : "wipe"}>
        <SceneMedia slot={s} sizes={sizes} drift />
      </div>
      <figcaption className="label">
        <span className={styles.sceneN}>{n(i)}</span> {s.ambito}
      </figcaption>
    </figure>
  );
}

/*
 * Quattro atti di un solo racconto:
 * 01 l'antitesi (solo tipografia) → 02 la dimostrazione (scene fotografiche)
 * → 03 il ribaltamento (dall'ambiente al componente, su fondo scuro)
 * → 04 l'apertura al cliente.
 */
export default function SettoriPage() {
  const [s1, s2, s3, s4, s5, s6] = scenes;
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Settori", path: "/settori/" },
        ]}
      />

      {/* ATTO 01 — L'antitesi */}
      <header className={styles.anti}>
        <div className={`wrap ${styles.antiInner}`} data-chapter>
          <p className={`label ${styles.meta}`}>
            <span className={styles.index}>Tav. 03</span>
            <span className={styles.rule} aria-hidden="true" />
            <span>Settori</span>
          </p>
          <h1 className={`display ${styles.antiTitle}`}>
            <span className={styles.ask}>Il nostro settore?</span>{" "}
            <span className={styles.answer}>
              <span className={styles.aLine} style={{ ["--i" as string]: 0 }}>
                Non ne
              </span>{" "}
              <span className={styles.aLine} style={{ ["--i" as string]: 1 }}>
                abbiamo uno.
              </span>
            </span>
          </h1>
          <p className={`lede ${styles.antiText}`}>
            Abbiamo scelto di specializzarci nella minuteria metallica, non in un unico mercato. Per questo affrontiamo
            richieste provenienti da ambiti diversi, studiando ogni componente in funzione della sua applicazione.
          </p>
        </div>
      </header>

      {/* ATTO 02 — La dimostrazione */}
      <section className={styles.worlds} aria-labelledby="mondi-title">
        <Scene s={s1} i={0} sizes="100vw" className={styles.opening} grow />

        <div className={`wrap ${styles.grid}`}>
          <h2 id="mondi-title" className={`display ${styles.statement}`} data-reveal="lines">
            <Lines lines={[<>Mondi diversi.</>]} />
          </h2>
          <Scene s={s2} i={1} sizes="(max-width: 900px) 100vw, 58vw" className={styles.s2} />
          <Scene s={s3} i={2} sizes="(max-width: 900px) 100vw, 33vw" className={styles.s3} />

          <p className={`display ${styles.statement} ${styles.statementRight}`} data-reveal="lines">
            <Lines lines={[<>Esigenze diverse.</>]} />
          </p>
          <Scene s={s4} i={3} sizes="(max-width: 900px) 100vw, 83vw" className={styles.s4} />
          <Scene s={s5} i={4} sizes="(max-width: 900px) 100vw, 33vw" className={styles.s5} />

          <p className={`display ${styles.statement} ${styles.statementLast}`} data-reveal="lines">
            <Lines
              lines={[
                <>Un mestiere</>,
                <>
                  <em>capace di adattarsi.</em>
                </>,
              ]}
            />
          </p>
        </div>
      </section>

      {/* ATTO 03 — Il ribaltamento: l'ultima scena si stringe sul componente */}
      <section className={`on-dark ${styles.reversal}`} aria-labelledby="mestiere-title">
        <div className={styles.stage} data-progress="stage">
          <div className={styles.stageSticky}>
            <figure id={s6.anchor} className={styles.lastScene}>
              <SceneMedia slot={s6} sizes="100vw" dark className={styles.lastMedia} />
              <figcaption className="label">
                <span className={styles.sceneN}>{n(5)}</span> {s6.ambito}
              </figcaption>
            </figure>

            <div className={`wrap ${styles.final}`}>
              <div className={styles.finalText}>
                <h2 id="mestiere-title" className={`display ${styles.revTitle}`}>
                  <span className={styles.r1}>Le applicazioni cambiano.</span>{" "}
                  <span className={styles.r2}>
                    <em>Il nostro mestiere resta.</em>
                  </span>
                </h2>
                <p className={styles.revText}>
                  Forma, dimensioni, materiali e lavorazioni vengono valutati in funzione delle necessità del cliente. È
                  così che una competenza specifica può trovare applicazione in contesti differenti.
                </p>
              </div>
              <figure className={styles.macro}>
                <SceneMedia slot={macro} sizes="(max-width: 900px) 100vw, 50vw" dark />
                <figcaption>
                  <span className="visually-hidden">Che cosa valutiamo per ogni componente:</span>
                  <ol role="list" className={styles.aspects}>
                    {aspects.map((a, i) => (
                      <li key={a}>
                        <span className={styles.sceneN}>{n(i)}</span> {a}
                      </li>
                    ))}
                  </ol>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ATTO 04 — L'apertura al cliente */}
      <section className={styles.invite} aria-labelledby="invito-title">
        <div className={`wrap ${styles.inviteInner}`}>
          <p className={`label ${styles.inviteLabel}`} data-reveal="fade">
            {n(6)} / ?
          </p>
          <h2 id="invito-title" className={`display ${styles.inviteTitle}`} data-reveal="lines">
            <Lines
              lines={[
                <>Il prossimo settore</>,
                <>
                  potrebbe essere <em>il tuo.</em>
                </>,
              ]}
            />
          </h2>
          <div className={styles.inviteBody} data-reveal="up">
            <p className="lede">
              Non trovi il tuo ambito tra quelli rappresentati? Raccontaci quale componente ti serve. Valuteremo insieme
              materiali, lavorazioni e possibilità di realizzazione.
            </p>
            <Button href="/contatti/">Parliamo del tuo progetto</Button>
          </div>
        </div>
      </section>

      <ScrollProgress />
    </>
  );
}
