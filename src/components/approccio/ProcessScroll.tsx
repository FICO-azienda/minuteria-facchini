"use client";

import { useEffect } from "react";

/**
 * Regia del disegno di processo: la fase attiva è l'ultima il cui inizio ha
 * superato la metà dello schermo. Solo stato (data-step e --step sul
 * pannello), calcolato dalla posizione: lo scroll resta nativo e la
 * sequenza funziona allo stesso modo avanti e indietro. Le transizioni sono
 * in CSS e spariscono con prefers-reduced-motion.
 */
export function ProcessScroll({ stageId }: { stageId: string }) {
  useEffect(() => {
    const stage = document.getElementById(stageId);
    if (!stage) return;
    const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-phase]"));
    let frame = 0;
    let current = 0;

    const update = () => {
      frame = 0;
      // Pannello nascosto (mobile): niente da fare
      if (!stage.offsetParent) return;
      const line = window.innerHeight * 0.5;
      let step = 1;
      steps.forEach((el, i) => {
        if (el.getBoundingClientRect().top < line) step = i + 1;
      });
      if (step === current) return;
      current = step;
      stage.dataset.step = String(step);
      stage.style.setProperty("--step", String(step));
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
  }, [stageId]);

  return null;
}
