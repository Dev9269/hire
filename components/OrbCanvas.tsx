"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const OrbScene = dynamic(() => import("./OrbScene"), {
  ssr: false,
  loading: () => null,
});

/**
 * Defers loading the WebGL scene until the hero is in view, pauses it when
 * scrolled away, and falls back to a CSS orb for reduced-motion / save-data /
 * no-WebGL visitors.
 */
export default function OrbCanvas() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;

    let webgl = false;
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }

    if (reduce || saveData || !webgl) {
      setFallback(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
        if (entry.isIntersecting) setReady(true);
      },
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0" aria-hidden>
      {(fallback || !ready) && <div className="orb-fallback" />}
      {ready && !fallback && (
        <div className="fade-in absolute inset-0">
          <OrbScene active={active} />
        </div>
      )}
    </div>
  );
}
