"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Un solo IntersectionObserver per tutto il sito: gli elementi con
 * [data-reveal] ricevono .is-in quando entrano nel viewport. L'animazione
 * vera e propria è in CSS; senza JS o con movimento ridotto tutto resta
 * semplicemente visibile.
 *
 * [data-reveal-group]: su schermi larghi, dove foto e testo stanno affiancati,
 * gli elementi del gruppo entrano insieme (in sequenza, 90 ms l'uno dall'altro)
 * quando il gruppo arriva nel viewport: il titolo non anticipa la sua foto.
 * Sul telefono, dove sono impilati, ognuno entra quando lo si raggiunge.
 *
 * Reti di sicurezza: un elemento già superato (salto con un'ancora, scroll
 * molto veloce) viene mostrato subito; in fondo alla pagina si mostra tutto.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    (window as Window & { __reveal?: boolean }).__reveal = true;
    const show = (el: Element) => el.classList.add("is-in");
    const pending = () => Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));

    if (!("IntersectionObserver" in window)) {
      pending().forEach(show);
      return;
    }

    const wide = window.matchMedia("(min-width: 901px)").matches;
    const groups = wide ? Array.from(document.querySelectorAll<HTMLElement>("[data-reveal-group]")) : [];
    const grouped = new Set<Element>();
    groups.forEach((g) => g.querySelectorAll("[data-reveal]").forEach((el) => grouped.add(el)));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          const isGroup = el.hasAttribute("data-reveal-group");
          const passed = entry.boundingClientRect.bottom < 0;
          // Abbastanza dentro: il 12% dell'elemento (25% di un gruppo), ma
          // per gli elementi molto alti basta una fascia di schermo.
          const share = Math.min(entry.boundingClientRect.height * (isGroup ? 0.25 : 0.12), window.innerHeight * 0.18);
          const visible = entry.isIntersecting && entry.intersectionRect.height >= share;
          if (!visible && !passed) continue;
          if (isGroup) {
            el.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((child, i) => {
              if (!child.style.getPropertyValue("--delay")) child.style.setProperty("--delay", `${i * 90}ms`);
              show(child);
            });
          } else {
            show(el);
          }
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: [0, 0.05, 0.12, 0.25, 0.5, 1] },
    );

    groups.forEach((g) => io.observe(g));
    pending()
      .filter((el) => !grouped.has(el))
      .forEach((el) => io.observe(el));

    // Uno scroll molto veloce (o il salto a un'ancora) può scavalcare un
    // elemento senza che l'observer lo veda mai dentro lo schermo: quelli
    // rimasti sopra il viewport si mostrano subito. In fondo alla pagina gli
    // ultimi elementi possono non superare la soglia: si mostra tutto.
    let frame = 0;
    const sweep = () => {
      frame = 0;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      pending().forEach((el) => {
        if (atEnd || el.getBoundingClientRect().bottom < 0) show(el);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sweep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
