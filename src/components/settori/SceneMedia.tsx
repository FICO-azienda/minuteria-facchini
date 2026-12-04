import { OriginTag } from "@/components/OriginTag";
import { Picture } from "@/components/Picture";
import type { SceneSlot } from "@/content/settori";
import styles from "./SceneMedia.module.css";

type Props = {
  slot: Pick<SceneSlot, "slot" | "ratio" | "ratioMobile" | "image" | "focus"> & { ambito?: string };
  sizes: string;
  className?: string;
  /** Segnaposto su fondo scuro */
  dark?: boolean;
  /** Movimento lento della foto dentro la cornice, legato allo scroll */
  drift?: boolean;
};

/**
 * Contenitore fotografico della pagina Settori. Con un'immagine assegnata
 * mostra la foto (ritaglio regolabile con `focus`) e la sua etichetta di
 * provenienza; senza, un segnaposto neutro con il nome dello slot, così la
 * futura sostituzione è una sola riga in content/settori.ts.
 */
export function SceneMedia({ slot, sizes, className, dark, drift }: Props) {
  return (
    <div
      className={`${styles.media} ${className ?? ""}`}
      style={{ ["--ratio" as string]: slot.ratio, ["--ratio-m" as string]: slot.ratioMobile }}
      data-dark={dark || undefined}
      data-progress={drift ? "through" : undefined}
    >
      {slot.image ? (
        <>
          <Picture id={slot.image} sizes={sizes} fill focus={slot.focus} className={styles.pic} />
          <OriginTag id={slot.image} />
        </>
      ) : (
        <div className={styles.placeholder} aria-hidden="true">
          <span className={styles.slot}>{slot.slot}</span>
          <span className={styles.meta}>
            {slot.ambito ? `${slot.ambito} · ` : ""}
            {slot.ratio.replace(/\s/g, "")}
            {slot.ratioMobile !== slot.ratio ? ` (mobile ${slot.ratioMobile.replace(/\s/g, "")})` : ""} · fotografia da
            definire
          </span>
        </div>
      )}
    </div>
  );
}
