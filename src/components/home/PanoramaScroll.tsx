"use client";

import { useEffect } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Collega il mosaico della prima schermata allo scroll: la visuale parte dal
 * lago a tutto schermo e si allontana fino a mostrare l'intero mosaico.
 * Lo scroll resta quello nativo (nessun blocco): la sezione è solo più alta
 * dello schermo e il mosaico resta fermo mentre la si attraversa.
 * Con il movimento ridotto o senza JavaScript il mosaico è statico.
 */
export function PanoramaScroll() {
  useEffect(() => {
    const section = document.querySelector<HTMLElement>("[data-panorama]");
    const mosaic = section?.querySelector<HTMLElement>("[data-mosaic]");
    const center = mosaic?.querySelector<HTMLElement>("[data-center]");
    const cover = section?.querySelector<HTMLElement>("[data-cover]");
    if (!section || !mosaic || !center || !cover) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let s0 = 1;
    let frame = 0;

    const measure = () => {
      // Misure a scala 1: offsetWidth ignora le trasformazioni.
      s0 = Math.max(window.innerWidth / center.offsetWidth, window.innerHeight / center.offsetHeight) * 1.002;
    };

    const update = () => {
      frame = 0;
      if (!motion.matches) {
        mosaic.style.removeProperty("--s");
        mosaic.style.removeProperty("--zi");
        mosaic.style.removeProperty("--label-o");
        cover.style.removeProperty("opacity");
        section.removeAttribute("data-uncover");
        return;
      }
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = clamp(-rect.top / travel);

      // 0–8%: lago fermo. 8–80%: la visuale si allontana. Poi il mosaico resta.
      const e = ease(clamp((p - 0.08) / 0.72));
      const s = Math.exp((1 - e) * Math.log(s0));
      mosaic.style.setProperty("--s", s.toFixed(4));
      mosaic.style.setProperty("--zi", (1 + 0.18 * (1 - e)).toFixed(4));
      mosaic.style.setProperty("--label-o", clamp((p - 0.62) / 0.16).toFixed(3));
      cover.style.opacity = (1 - clamp((p - 0.04) / 0.16)).toFixed(3);

      // Finché il lago copre tutto lo schermo l'header resta chiaro.
      const covered = s * center.offsetWidth >= window.innerWidth - 1 && s * center.offsetHeight >= window.innerHeight - 1;
      section.toggleAttribute("data-uncover", !covered);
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
    motion.addEventListener("change", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      motion.removeEventListener("change", onResize);
    };
  }, []);

  return null;
}
