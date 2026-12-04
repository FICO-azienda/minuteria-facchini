"use client";

import { useEffect } from "react";

/**
 * Indice di pagina "vivo": segna con aria-current la sezione che si sta
 * leggendo e con data-stuck l'indice quando è agganciato in alto (sticky).
 * Solo stato, nessun movimento: lo scroll resta nativo.
 */
export function TocSpy({ navId }: { navId: string }) {
  useEffect(() => {
    const nav = document.getElementById(navId);
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    const targets = links.map((a) => document.getElementById(a.hash.slice(1)));
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const line = vh * 0.4;
      let active = -1;
      targets.forEach((t, i) => {
        if (!t) return;
        const r = t.getBoundingClientRect();
        if (r.top <= line && r.bottom > line * 0.5) active = i;
      });
      links.forEach((a, i) => {
        if (i === active) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      const sticky = getComputedStyle(nav).position === "sticky";
      const top = parseFloat(getComputedStyle(nav).top) || 0;
      nav.toggleAttribute("data-stuck", sticky && nav.getBoundingClientRect().top <= top + 1 && window.scrollY > 0);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [navId]);

  return null;
}
