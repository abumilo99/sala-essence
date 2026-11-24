"use client";

import { useEffect } from "react";

/**
 * Desktop motion layer.
 *
 * The hero entrance and every scroll reveal are handled in CSS so they work
 * without JavaScript and cost nothing on mobile. GSAP is only fetched on
 * wide screens, after the page has loaded, for the logo light sweep and the
 * subtle parallax on the hero and story image.
 */
export function SiteMotion() {
  useEffect(() => {
    if (
      !window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)")
        .matches
    ) {
      return;
    }

    let cancelled = false;
    let cleanup: (() => void) | undefined;
    let idleHandle = 0;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const sweep = document.querySelector<HTMLElement>("[data-hero-sweep]");
      if (sweep) {
        gsap.fromTo(
          sweep,
          { xPercent: -160, opacity: 1 },
          {
            xPercent: 400,
            duration: 1.5,
            ease: "power2.inOut",
            delay: 0.4,
            onComplete: () => gsap.set(sweep, { opacity: 0 }),
          },
        );
      }

      const visual = document.querySelector<HTMLElement>("[data-hero-visual]");
      if (visual) {
        gsap.to(visual, {
          y: -36,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-hero]",
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }

      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((element) => {
        gsap.fromTo(
          element,
          { yPercent: -2 },
          {
            yPercent: 2,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      });

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);

      ScrollTrigger.refresh();
      cleanup = () => {
        window.removeEventListener("load", refresh);
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    };

    const schedule = () => {
      idleHandle = window.requestIdleCallback(() => void start(), { timeout: 1800 });
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      cancelled = true;
      window.cancelIdleCallback(idleHandle);
      window.removeEventListener("load", schedule);
      cleanup?.();
    };
  }, []);

  return null;
}
