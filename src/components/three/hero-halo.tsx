"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useEffect, useRef, useState } from "react";

const AmbientHalo = dynamic(() => import("./ambient-halo"), { ssr: false });

class HaloBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Decorative ambient scene behind the hero logo.
 *
 * The CSS halo below is the always-present static fallback. The WebGL layer is
 * only requested on desktop, with motion allowed, once the hero is near the
 * viewport and the browser is idle. Any failure leaves the static composition.
 */
export function HeroHalo() {
  const ref = useRef<HTMLDivElement>(null);
  const requested = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }

    const node = ref.current;
    if (!node) return;

    let idleHandle = 0;
    let loadTimer = 0;

    const enable = () => setEnabled(true);
    const scheduleLoad = () => {
      loadTimer = window.setTimeout(() => {
        idleHandle = window.requestIdleCallback(enable, { timeout: 2000 });
      }, 900);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(Boolean(entry?.isIntersecting));
        if (entry?.isIntersecting && !requested.current) {
          requested.current = true;
          if (document.readyState === "complete") scheduleLoad();
          else window.addEventListener("load", scheduleLoad, { once: true });
        }
      },
      { rootMargin: "240px" },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      window.removeEventListener("load", scheduleLoad);
      window.clearTimeout(loadTimer);
      window.cancelIdleCallback(idleHandle);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="halo">
      <div className="halo-poster" />
      {enabled ? (
        <HaloBoundary>
          <AmbientHalo active={active} />
        </HaloBoundary>
      ) : null}
    </div>
  );
}
