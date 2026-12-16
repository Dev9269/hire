import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export type MotionCleanup = () => void;

/**
 * Turns the static work list into "The Ship Reel": a pinned dark theatre
 * where real project screens ride up in 3D perspective while the page
 * scrolls, then a paper "Your project, next." sheet closes over the stage.
 *
 * - Desktop (≥900px, fine pointer): Lenis smooth scroll + 3D card transforms
 * - Mobile: flat 2D slide (no Lenis, no rotation)
 * - Reduced motion: never called (static list remains)
 */
export function initReelMotion(): MotionCleanup {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  const root = document.querySelector<HTMLElement>("[data-reel]");
  const cinema = root?.querySelector<HTMLElement>("[data-reel-cinema]");
  if (!root || !cinema) return () => {};

  const all = <T extends Element>(sel: string) =>
    Array.from(cinema.querySelectorAll<T>(sel));

  const copies = all<HTMLElement>("[data-reel-copy]");
  const frames = all<HTMLElement>("[data-reel-frame]");
  const stops = all<HTMLElement>("[data-reel-stop]");
  const inner = all<HTMLElement>("[data-reel-inner]");
  const bar = cinema.querySelector<HTMLElement>("[data-reel-bar]");
  const stage = cinema.querySelector<HTMLElement>(".reel-stage");
  const handoff = cinema.querySelector<HTMLElement>("[data-reel-handoff]");
  const N = copies.length;

  if (!N || !bar || !handoff || frames.length !== N) return () => {};

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const cleanups: MotionCleanup[] = [];

  // ---------- Lenis (desktop only) ----------
  if (window.matchMedia("(min-width: 900px) and (pointer: fine)").matches) {
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Let Lenis own in-page anchor links (nav, CTAs, reel handoff links).
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const a = (e.target as Element | null)?.closest?.(
        "a[href]",
      ) as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.getElementById(
        decodeURIComponent(url.hash.slice(1)),
      );
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();
      lenis.scrollTo(target, { duration: 1.15 });
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick, true);

    cleanups.push(() => {
      document.removeEventListener("click", onClick, true);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    });
  }

  // ---------- Enable the pinned theatre ----------
  root.classList.add("is-enhanced");

  const mm = gsap.matchMedia();

  const build = (isDesktop: boolean) => {
    // Initial poses
    gsap.set(copies, { autoAlpha: 0, y: 28 });
    gsap.set(copies[0], { autoAlpha: 1, y: 0 });

    gsap.set(frames, {
      autoAlpha: 0,
      yPercent: isDesktop ? 74 : 62,
      rotationX: isDesktop ? 34 : 0,
      rotationY: isDesktop ? -10 : 0,
      z: isDesktop ? -120 : 0,
      scale: isDesktop ? 0.9 : 1,
    });
    gsap.set(frames[0], {
      autoAlpha: 1,
      yPercent: 0,
      rotationX: 0,
      rotationY: 0,
      z: 0,
      scale: 1,
    });

    gsap.set(handoff, { autoAlpha: 0, yPercent: 100 });
    gsap.set(stops, { opacity: 0.36 });
    gsap.set(stops[0], { opacity: 1 });
    gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      // Fires on every render of the scrubbed timeline — including the frames
      // after the last scroll event while the scrub eases to rest — so the
      // nav can re-check which section sits under it.
      onUpdate: () => {
        window.dispatchEvent(new Event("reel:frame"));
      },
      scrollTrigger: {
        trigger: cinema,
        start: "top top",
        end: () =>
          `+=${Math.round(
            window.innerHeight * (N + (isDesktop ? 1.05 : 0.72)),
          )}`,
        pin: true,
        scrub: 0.55,
        invalidateOnRefresh: true,
      },
    });

    for (let i = 0; i < N; i++) {
      const s = i;

      if (i > 0) {
        tl.to(
          copies[i],
          { autoAlpha: 1, y: 0, duration: 0.34, ease: "power2.out" },
          s - 0.1,
        );
        tl.to(
          frames[i],
          {
            autoAlpha: 1,
            yPercent: 0,
            rotationX: 0,
            rotationY: 0,
            z: 0,
            scale: 1,
            duration: isDesktop ? 0.58 : 0.44,
            ease: "power2.out",
          },
          s - 0.16,
        );
      }

      tl.to(stops[i], { opacity: 1, duration: 0.15 }, s + 0.04);

      if (i < N - 1) {
        tl.to(
          copies[i],
          { autoAlpha: 0, y: -24, duration: 0.28, ease: "power2.in" },
          s + 0.62,
        );
        tl.to(
          frames[i],
          {
            autoAlpha: 0,
            yPercent: isDesktop ? -70 : -52,
            rotationX: isDesktop ? -26 : 0,
            rotationY: isDesktop ? 8 : 0,
            z: isDesktop ? -60 : 0,
            scale: isDesktop ? 0.96 : 1,
            duration: 0.36,
            ease: "power2.in",
          },
          s + 0.64,
        );
        tl.to(stops[i], { opacity: 0.36, duration: 0.15 }, s + 0.86);
      }
    }

    // Paper handoff sheet slides up over the dark stage
    const hs = N - 0.35;
    tl.to(
      copies[N - 1],
      { y: -16, duration: 0.45, ease: "power1.in" },
      hs + 0.05,
    );
    // The sheet starts fully below the clipped stage, so reveal it almost
    // instantly and let it slide up as opaque paper (never a muddy fade).
    tl.to(handoff, { autoAlpha: 1, duration: 0.05, ease: "none" }, hs);
    tl.to(
      handoff,
      { yPercent: 0, duration: 0.62, ease: "power1.inOut" },
      hs,
    );
    // Once the sheet fully covers the stage, hide the stage so its links
    // can't be tabbed to behind the paper (reverses as the sheet slides back).
    if (stage) tl.set(stage, { autoAlpha: 0 }, hs + 0.63);
    tl.fromTo(
      inner,
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.26,
        stagger: 0.045,
        ease: "power2.out",
      },
      hs + 0.46,
    );
    tl.to(bar, { scaleX: 1, duration: N + 0.2 }, 0);
  };

  mm.add(
    { desktop: "(min-width: 900px)", mobile: "(max-width: 899.98px)" },
    (ctx) => {
      const c = ctx.conditions as { desktop: boolean; mobile: boolean };
      build(!!c.desktop);
    },
  );

  // One frame with children visible so measurements are real, then reveal.
  root.classList.add("is-ready");
  ScrollTrigger.refresh();

  const refresh = () => ScrollTrigger.refresh();
  const timer = window.setTimeout(refresh, 150);
  window.addEventListener("load", refresh);
  cleanups.push(() => {
    window.clearTimeout(timer);
    window.removeEventListener("load", refresh);
  });

  return () => {
    cleanups.forEach((fn) => {
      try {
        fn();
      } catch {
        /* detached by a route change */
      }
    });
    try {
      mm.revert();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === cinema) st.kill();
      });
    } catch {
      /* detached by a route change */
    }
    root.classList.remove("is-ready");
    root.classList.remove("is-enhanced");
  };
}
