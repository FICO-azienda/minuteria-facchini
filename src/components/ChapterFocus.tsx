"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Regia dei capitoli: un momento narrativo dominante alla volta.
 *
 * Gli elementi con [data-chapter] restano pieni finché attraversano la
 * "linea di lettura" (poco sopra il centro dello schermo). Il capitolo che
 * arriva dal basso resta attenuato finché non la raggiunge; quello che la
 * supera verso l'alto si attenua piano. Solo opacità, legata alla posizione:
 * lo scroll resta nativo, funziona allo stesso modo avanti e indietro, e
 * nessun contenuto sparisce (opacità minima 0,3 su desktop, 0,6 sul telefono,
 * dove si legge su tutta l'altezza dello schermo).
 *
 * Con movimento ridotto o senza JavaScript non succede nulla (vedi
 * [data-chapter] in globals.css).
 */
export function ChapterFocus() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    if (!els.length) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const phone = window.matchMedia("(max-width: 640px)");
    let frame = 0;
    // Il capitolo è il suo contenuto, non il suo padding: misurato a parte
    // (e aggiornato al resize) per non leggere gli stili a ogni frame.
    let insets: [number, number][] = [];
    const measure = () => {
      insets = els.map((el) => {
        const cs = getComputedStyle(el);
        return [parseFloat(cs.paddingTop) || 0, parseFloat(cs.paddingBottom) || 0];
      });
    };

    const update = () => {
      frame = 0;
      if (!motion.matches) {
        els.forEach((el) => el.style.removeProperty("--chapter-o"));
        return;
      }
      const vh = window.innerHeight;
      const line = vh * 0.42;
      const min = phone.matches ? 0.6 : 0.3;
      const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 4;

      els.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) return;
        const top = r.top + insets[i][0];
        const bottom = r.bottom - insets[i][1];
        let away = 0;
        if (top > line && !atEnd) away = clamp((top - line) / (vh * 0.38)); // in arrivo
        else if (bottom < line) away = clamp((line - bottom) / (vh * 0.3)); // in uscita
        el.style.setProperty("--chapter-o", (1 - (1 - min) * away).toFixed(3));
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      schedule();
    };

    measure();
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    motion.addEventListener("change", schedule);
    phone.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      motion.removeEventListener("change", schedule);
      phone.removeEventListener("change", schedule);
      els.forEach((el) => el.style.removeProperty("--chapter-o"));
    };
  }, [pathname]);

  return null;
}
