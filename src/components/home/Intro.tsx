import { Button } from "@/components/ui/Button";
import { Dimension } from "@/components/ui/Dimension";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Intro.module.css";

/** Subito dopo il mosaico: chi siamo, in poche righe. */
export function Intro() {
  return (
    <section className={styles.section} aria-labelledby="intro-title">
      <div className="wrap" data-chapter>
        <SectionHead
          id="intro-title"
          label="Il nostro mestiere"
          title={[
            <>Il nostro catalogo</>,
            <>
              lo scrivono <em>i clienti.</em>
            </>,
          ]}
          intro={
            <p>
              A Olginate lavoriamo i metalli da quasi un secolo, su commissione. Ogni pezzo nasce da una richiesta
              diversa: un disegno, un campione da migliorare, a volte solo un problema che nessun componente in
              commercio risolve.
            </p>
          }
        />
        <div className={styles.actions} data-reveal="up" style={{ ["--delay" as string]: "300ms" }}>
          <Button href="/azienda/">La nostra storia</Button>
          <Button href="/competenze/" variant="text">
            Cosa sappiamo fare
          </Button>
        </div>
        <Dimension label="Dalla domanda al pezzo" className={styles.dim} />
      </div>
    </section>
  );
}
