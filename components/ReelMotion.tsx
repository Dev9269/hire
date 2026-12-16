"use client";

import { useEffect } from "react";

type IdleWindow = Window & {
  requestIdleCallback?: (
    cb: () => void,
    opts?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

/**
 * Loads the motion chunk (GSAP + ScrollTrigger + Lenis) after the browser is
 * idle so it never competes with first paint. If anything fails — reduced
 * motion, no JS, import error — the static work list stays on screen.
 */
export default function ReelMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const w = window as IdleWindow;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    let idleHandle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const load = async () => {
      try {
        const mod = await import("@/lib/reel-init");
        if (cancelled) return;
        cleanup = mod.initReelMotion();
      } catch (err) {
        console.error("Ship reel failed to start", err);
      }
    };

    if (w.requestIdleCallback) {
      idleHandle = w.requestIdleCallback(() => void load(), { timeout: 1600 });
    } else {
      timer = setTimeout(() => void load(), 500);
    }

    return () => {
      cancelled = true;
      if (idleHandle !== undefined && w.cancelIdleCallback) {
        w.cancelIdleCallback(idleHandle);
      }
      if (timer) clearTimeout(timer);
      try {
        cleanup?.();
      } catch {
        /* node already detached by a route change — nothing left to restore */
      }
    };
  }, []);

  return null;
}
