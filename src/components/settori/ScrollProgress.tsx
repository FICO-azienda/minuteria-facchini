"use client";

import { useEffect } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Scrive --p (0–1) sugli elementi [data-progress], in base alla posizione:
 * - "enter": da quando l'elemento entra dal basso a quando il suo bordo
 *   superiore arriva al 20% dello schermo;
 * - "through": per tutto il tempo in cui l'elemento attraversa lo schermo;
 * - "stage": per un contenitore alto con figlio sticky, da quando il suo
 *   bordo superiore tocca il bordo superiore dello schermo a quando il suo
 *   bordo inferiore tocca quello inferiore.
 * Solo stato legato alla posizione: lo scroll resta nativo e tutto è
 * reversibile. Con movimento ridotto --p non viene scritto e il CSS mostra
 * lo stato finale.
 */
export function ScrollProgress() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-progress]"));
    if (!els.length) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!motion.matches) {
        els.forEach((el) => el.style.removeProperty("--p"));
        return;
      }
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) return;
        let p: number;
        switch (el.dataset.progress) {
          case "stage":
            p = clamp(-r.top / Math.max(1, r.height - vh));
            break;
          case "through":
            p = clamp((vh - r.top) / (vh + r.height));
            break;
          default:
            p = clamp((vh - r.top) / (vh * 0.8));
        }
        el.style.setProperty("--p", p.toFixed(4));
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return null;
}
