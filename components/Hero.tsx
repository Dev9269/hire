"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import OrbCanvas from "./OrbCanvas";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, reduce ? 1 : 0]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-28 md:pt-36">
      <div className="wrap">
        <motion.div
          style={{ y, opacity }}
          className="grid items-center gap-10 pb-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-2 lg:pb-16"
        >
          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-2">
                <span className="dot-live h-1.5 w-1.5 rounded-full bg-green" />
                <span className="label text-ink">Available for new projects</span>
              </span>
              <span className="label text-muted">
                Vadodara, India · Working worldwide
              </span>
            </div>

            <h1 className="mt-7 font-display text-[clamp(2.9rem,6.7vw,6.1rem)] leading-[0.94] tracking-[-0.02em]">
              I build <em className="text-accent">Android apps</em> and websites
              that actually ship.
            </h1>

            <p className="mt-7 max-w-[52ch] text-[17px] leading-relaxed text-muted md:text-lg">
              I&apos;m Jainam — a freelance developer in Vadodara. I&apos;ve
              shipped a music player on four platforms, a threat-intelligence
              graph, and websites for businesses in India and Saudi Arabia.
              Fixed scope, fixed price, direct with me.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-4 text-sm font-medium text-paper transition-colors hover:bg-accent"
              >
                Start a project
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="/#work"
                className="inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-7 py-4 text-sm font-medium transition-colors hover:border-ink"
              >
                See selected work <span className="text-muted">↓</span>
              </Link>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-muted">
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-ink/40" />
                Reply within 24 hours
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-ink/40" />
                50% to start · 50% on launch
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-ink/40" />
                You own the code
              </li>
            </ul>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[540px] lg:max-w-none">
            <div
              aria-hidden
              className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(196,71,27,0.14),rgba(196,71,27,0)_62%)]"
            />
            <OrbCanvas />
            <span className="label absolute bottom-1 left-0 text-muted/80">
              Fig. 01 — Three.js, live
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
