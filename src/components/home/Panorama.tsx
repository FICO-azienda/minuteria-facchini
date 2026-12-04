import Link from "next/link";
import { Picture, type ImageId } from "@/components/Picture";
import { Dimension } from "@/components/ui/Dimension";
import { PanoramaScroll } from "./PanoramaScroll";
import styles from "./Panorama.module.css";

type Tile = { id: ImageId; label: string; href: string; focus?: string };

/**
 * Mosaico 3×3. Al centro il lago: è la prima immagine che si vede, a tutto
 * schermo. Scorrendo la visuale si allontana e compaiono i settori intorno.
 * Le foto sono tutte illustrative (lo dice la nota sotto il mosaico).
 */
const ring: Tile[] = [
  { id: "settori/sci", label: "Sport invernali", href: "/settori/#sport-invernali" },
  { id: "settori/vigili-del-fuoco", label: "Vigili del fuoco", href: "/settori/#sicurezza-e-soccorso" },
  { id: "settori/subacquea-sub", label: "Subacquea", href: "/settori/#subacquea" },
  { id: "settori/esercito", label: "Difesa", href: "/settori/#difesa" },
  { id: "hero/pezzo", label: "Su misura", href: "/competenze/" },
  { id: "settori/cererie", label: "Cererie", href: "/settori/#cererie" },
  { id: "settori/soccorso-alpino", label: "Soccorso", href: "/settori/#sicurezza-e-soccorso" },
  { id: "settori/industria", label: "Industria", href: "/settori/#altre-applicazioni" },
];

// Calcola la scala iniziale prima del primo disegno, così la pagina si apre
// già sul lago a tutto schermo (niente salto quando parte React). Il valore
// va in un <style> nel <head> e non sul mosaico, per non toccare il markup
// che React idrata.
const bootScript = `(function(){try{
var r=document.documentElement;if(!r.classList.contains('js')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var m=document.querySelector('[data-mosaic]'),c=m&&m.querySelector('[data-center]');if(!c)return;
var s=Math.max(innerWidth/c.offsetWidth,innerHeight/c.offsetHeight)*1.002;
var st=document.createElement('style');st.textContent='[data-mosaic]{--s:'+s+';--e:0;--zi:1.18;--label-o:0}';document.head.appendChild(st);
}catch(e){}})();`;

export function Panorama() {
  const before = ring.slice(0, 4);
  const after = ring.slice(4);
  const tile = (t: Tile, i: number) => (
    <Link key={t.label} href={t.href} className={styles.tile} data-tile>
      <Picture id={t.id} sizes="(max-aspect-ratio: 1/1) 45vw, 40vw" fill focus={t.focus} className={styles.pic} />
      <span className={`label ${styles.tileLabel}`}>
        <span className={styles.tileIndex}>{String(i + 1).padStart(2, "0")}</span>
        {t.label}
      </span>
    </Link>
  );

  return (
    <section className={styles.panorama} data-panorama aria-labelledby="hero-title">
      <div className={styles.stage}>
        <div className={styles.cover} data-cover>
          <p className={`label ${styles.coverMeta}`}>Minuteria Facchini · Olginate, Lecco</p>
          <h1 id="hero-title" className={`display ${styles.title}`}>
            Il pezzo che <em>ancora</em> non esiste.
          </h1>
          <span className={`label ${styles.cue}`} aria-hidden="true">
            Scorri
          </span>
        </div>

        <div className={styles.mosaic} data-mosaic>
          {before.map((t, i) => tile(t, i))}
          <figure className={`${styles.tile} ${styles.center}`} data-center>
            <Picture id="luoghi/lago" sizes="100vw" priority fill className={styles.pic} />
            <figcaption className={`label ${styles.tileLabel}`}>
              <span className={styles.tileIndex}>00</span>
              Olginate, sul lago
            </figcaption>
          </figure>
          {after.map((t, i) => tile(t, i + 4))}

          {/* Croci di riferimento negli incroci della griglia */}
          <span className={styles.cross} style={{ ["--cx" as string]: 1, ["--cy" as string]: 1 }} aria-hidden="true" />
          <span className={styles.cross} style={{ ["--cx" as string]: 2, ["--cy" as string]: 1 }} aria-hidden="true" />
          <span className={styles.cross} style={{ ["--cx" as string]: 1, ["--cy" as string]: 2 }} aria-hidden="true" />
          <span className={styles.cross} style={{ ["--cx" as string]: 2, ["--cy" as string]: 2 }} aria-hidden="true" />

          <div className={styles.below}>
            <Dimension label="Un solo mestiere, molti settori" className={styles.dim} />
            <p className={`label ${styles.note}`}>Foto illustrative</p>
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      <PanoramaScroll />
    </section>
  );
}
