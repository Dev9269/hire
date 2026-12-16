"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/lib/site";

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const raf = useRef(0);
  const pathname = usePathname();

  // Tracks scroll position + which section sits under the header bar.
  // Any element with [data-nav-theme="dark"|"light"] flips the nav palette
  // when it crosses y = 40px (later elements win, so the reel's paper
  // handoff sheet overrides its dark stage once it covers the top).
  useEffect(() => {
    const compute = () => {
      raf.current = 0;
      setScrolled(window.scrollY > 16);
      let isDark = false;
      document
        .querySelectorAll<HTMLElement>("[data-nav-theme]")
        .forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.height > 2 && r.top <= 40 && r.bottom >= 40) {
            isDark = el.dataset.navTheme === "dark";
          }
        });
      setDark(isDark);
    };
    const onScroll = () => {
      if (!raf.current) raf.current = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Dispatched by the ship reel's scrubbed timeline while it animates.
    window.addEventListener("reel:frame", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("reel:frame", onScroll);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const onDark = dark && !open;

  const headerTone = open
    ? "border-line bg-paper text-ink"
    : onDark
      ? scrolled
        ? "border-paper/10 bg-ink/70 text-paper backdrop-blur-md"
        : "border-transparent text-paper"
      : scrolled
        ? "border-line bg-paper/85 text-ink backdrop-blur-md"
        : "border-transparent text-ink";

  const linkTone = onDark
    ? "text-paper/65 hover:text-paper"
    : "text-muted hover:text-ink";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${headerTone}`}
      >
        <div className="wrap flex h-16 items-center justify-between md:h-[72px]">
          <Link
            href="/"
            className="group flex items-baseline gap-1.5"
            onClick={() => setOpen(false)}
            aria-label="Jainam Maru — home"
          >
            <span className="font-display text-[23px] leading-none tracking-tight">
              Jainam Maru
            </span>
            <span
              className={`h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-150 ${
                onDark ? "bg-glow" : "bg-accent"
              }`}
            />
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`label transition-colors ${linkTone}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <span className="hidden items-center gap-2 lg:flex">
              <span className="dot-live h-1.5 w-1.5 rounded-full bg-green" />
              <span className={`label ${onDark ? "text-paper/65" : "text-muted"}`}>
                Open for projects
              </span>
            </span>
            <Link
              href="/#contact"
              className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors ${
                onDark
                  ? "bg-paper text-ink hover:bg-glow"
                  : "bg-ink text-paper hover:bg-accent"
              }`}
            >
              Start a project
              <span className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`label md:hidden ${onDark ? "text-paper" : "text-ink"}`}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-paper pt-24 md:hidden">
          <div className="wrap flex flex-col pb-12">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-5 font-display text-4xl"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-ink px-6 py-4 text-sm font-medium text-paper"
            >
              Start a project →
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="label mt-6 text-center text-muted"
            >
              {site.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
