import styles from "./Dimension.module.css";

/**
 * Separatore con annotazione centrale. Due varianti soltanto:
 * - "technical": quota da disegno tecnico (estremità e frecce), per i punti
 *   in cui la pagina si apre su un insieme (il mosaico dei settori);
 * - "editorial": linea semplice con didascalia, per accompagnare una foto.
 * Puramente decorativo (aria-hidden): il contenuto vero è sempre nel testo.
 */
export function Dimension({
  label,
  className,
  vertical = false,
  variant = "technical",
}: {
  label: string;
  className?: string;
  vertical?: boolean;
  variant?: "technical" | "editorial";
}) {
  return (
    <div
      className={`${styles.dim} ${vertical ? styles.vertical : ""} ${className ?? ""}`}
      data-variant={variant}
      data-reveal="dim"
      aria-hidden="true"
    >
      <span className={styles.tick} />
      <span className={`${styles.seg} ${styles.left}`}>
        <svg className={styles.head} viewBox="0 0 10 10">
          <path d="M0 5L10 1.5v7z" fill="currentColor" />
        </svg>
      </span>
      <span className={`label ${styles.value}`}>{label}</span>
      <span className={`${styles.seg} ${styles.right}`}>
        <svg className={styles.head} viewBox="0 0 10 10">
          <path d="M10 5L0 1.5v7z" fill="currentColor" />
        </svg>
      </span>
      <span className={styles.tick} />
    </div>
  );
}
