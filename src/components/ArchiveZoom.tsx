"use client";

import { useRef, type ReactNode } from "react";
import styles from "./ArchiveZoom.module.css";

type Props = {
  /** Miniatura (già resa dal server) */
  thumb: ReactNode;
  /** Immagine grande, alla sua risoluzione reale */
  full: ReactNode;
  /** Larghezza reale della foto: la vista ingrandita non va oltre */
  naturalWidth: number;
  caption: string;
};

/**
 * Foto d'archivio ingrandibile al click: un <dialog> nativo (Esc chiude, il
 * focus torna al pulsante). La foto non viene mai ingrandita oltre la sua
 * risoluzione reale.
 */
export function ArchiveZoom({ thumb, full, naturalWidth, caption }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => ref.current?.showModal()}
        aria-haspopup="dialog"
        aria-label={`Ingrandisci la foto d’archivio: ${caption}`}
      >
        {thumb}
        <span className={`img-tag ${styles.tag}`} data-origin="aziendale" aria-hidden="true">
          Archivio Facchini
        </span>
        <svg className={styles.zoom} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15 15l5 5M10.5 8v5M8 10.5h5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <dialog
        ref={ref}
        className={styles.dialog}
        aria-label={caption}
        onClick={(e) => {
          // Click sullo sfondo (fuori dalla figura): chiude
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <figure className={styles.figure} style={{ maxWidth: naturalWidth }}>
          <div className={styles.frame}>
            {full}
            <span className="img-tag" data-origin="aziendale">
              Archivio Facchini
            </span>
          </div>
          <figcaption className={styles.caption}>
            {caption}
            <form method="dialog">
              <button type="submit" className={styles.close}>
                Chiudi <span aria-hidden="true">×</span>
              </button>
            </form>
          </figcaption>
        </figure>
      </dialog>
    </>
  );
}
