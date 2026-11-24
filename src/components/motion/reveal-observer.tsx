"use client";

import { useEffect } from "react";

/**
 * Scroll reveals using the platform IntersectionObserver.
 *
 * Content is visible by default in the HTML. Only once this component hydrates
 * (and only when motion is allowed) does it arm the reveal styles, so a failed
 * script load, disabled JavaScript or reduced-motion preference leaves the
 * page fully readable.
 */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!elements.length) return;

    elements.forEach((element) => {
      const group = element.closest<HTMLElement>("[data-reveal-group]");
      if (!group) return;

      const siblings = Array.from(group.querySelectorAll<HTMLElement>("[data-reveal]"));
      const index = siblings.indexOf(element);
      element.style.setProperty("--reveal-delay", `${Math.min(index, 6) * 70}ms`);
    });

    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    elements.forEach((element) => observer.observe(element));

    const safety = window.setTimeout(() => {
      elements.forEach((element) => element.classList.add("is-visible"));
    }, 7000);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
