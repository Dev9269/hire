/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import ReelMotion from "./ReelMotion";
import SectionHead from "./SectionHead";
import { asset, services } from "@/lib/site";
import { featured, works, type Work } from "@/lib/works";

type Act = Work & {
  shape: "wide" | "square";
  short: string;
  width: number;
  height: number;
};

const acts: Act[] = [
  { ...featured, shape: "wide", short: "Duskwave", width: 1280, height: 800 },
  {
    ...works[0],
    shape: "wide",
    short: "Shining Star",
    width: 1440,
    height: 900,
  },
  {
    ...works[1],
    shape: "square",
    short: "darkforce",
    width: 1300,
    height: 1365,
  },
];

function HandoffBody() {
  return (
    <div className="wrap reel-handoff-inner">
      <div data-reel-inner className="flex items-center gap-3">
        <span className="label text-accent">Start here</span>
        <span className="h-px w-10 bg-line" />
        <span className="label text-muted">Fixed scope · fixed price</span>
      </div>

      <h2
        data-reel-inner
        className="mt-4 font-display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.92] tracking-[-0.015em]"
      >
        Your project, <em className="text-accent">next.</em>
      </h2>

      <div className="mt-7 grid gap-x-5 gap-y-4 md:mt-9 md:grid-cols-3 md:gap-6">
        {services.map((s) => (
          <Link
            key={s.no}
            href="/#contact"
            data-reel-inner
            className="group flex items-center justify-between gap-4 border-t-2 border-ink pt-3 transition-colors hover:border-accent md:block md:pt-4"
          >
            <div>
              <span className="label text-muted">
                Package {s.no} · {s.timeline}
              </span>
              <div className="mt-1.5 font-display text-[1.7rem] leading-none transition-colors group-hover:text-accent md:mt-2.5 md:text-[2.05rem]">
                {s.name}
              </div>
            </div>
            <div className="shrink-0 text-right md:mt-3 md:text-left">
              <span className="font-display text-[1.35rem] leading-none md:text-[1.55rem]">
                {s.price}
              </span>
              <span className="ml-2 text-xs text-muted">{s.usd}</span>
            </div>
          </Link>
        ))}
      </div>

      <div
        data-reel-inner
        className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-9"
      >
        <Link
          href="/#contact"
          className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
        >
          Start a project
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
        <span className="text-sm leading-relaxed text-muted">
          Reply within 24 hours · 50% to start, 50% on launch
        </span>
      </div>
    </div>
  );
}

export default function WorkReel() {
  return (
    <section id="work" className="reel scroll-mt-24" data-reel>
      {/* Static / no-JS / reduced-motion view */}
      <div className="reel-static border-t border-line py-24 md:py-32">
        <div className="wrap">
          <SectionHead
            no="02"
            label="Selected work"
            title={
              <>
                Work you can <em className="text-accent">click.</em>
              </>
            }
            note="Real screenshots and real links — three shipped projects to open right now, the rest on GitHub."
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {acts.map((a) => (
              <article
                key={a.slug}
                className="flex h-full flex-col border border-line bg-paper"
              >
                <div className="overflow-hidden border-b border-line bg-ink">
                  <img
                    src={asset(a.image)}
                    alt={a.alt}
                    width={a.width}
                    height={a.height}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="label text-accent">{a.tag}</span>
                    <span className="label text-muted">{a.year}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[2.1rem] leading-none">
                    {a.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {a.blurb}
                  </p>
                  <div className="mt-4 text-[11px] uppercase tracking-[0.14em] text-muted/80">
                    {a.stack.join(" · ")}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-[13px] font-medium">
                    {a.caseStudy && <Link href={a.caseStudy}>Case study →</Link>}
                    {a.live && (
                      <a
                        href={a.live}
                        target="_blank"
                        rel="noreferrer"
                        className="u-link text-muted hover:text-ink"
                      >
                        Live ↗
                      </a>
                    )}
                    {a.repo && (
                      <a
                        href={a.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="u-link text-muted hover:text-ink"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-20 border-t border-line pt-12 md:mt-24">
            <HandoffBody />
          </div>
        </div>
      </div>

      {/* The Ship Reel — hidden until the motion chunk enables it */}
      <div className="reel-cinema" data-reel-cinema>
        <div className="reel-stage" data-nav-theme="dark">
          <div className="reel-top wrap">
            <span className="label text-glow">02 — Selected work</span>
            <span className="label hidden text-paper/60 sm:inline">
              Real screens · live links
            </span>
          </div>

          <div className="reel-acts">
            {acts.map((a, i) => (
              <article
                key={a.slug}
                className="reel-act"
                data-reel-act
                aria-label={`${a.title} — ${a.tag}`}
              >
                <div className="wrap reel-act-grid">
                  <div className="reel-copy" data-reel-copy>
                    <div className="flex items-center gap-4">
                      <span className="label text-glow">{a.tag}</span>
                      <span className="h-px w-8 bg-paper/20" />
                      <span className="label text-paper/60">{a.year}</span>
                    </div>

                    <h3 className="mt-5 font-display text-[clamp(2.7rem,5.6vw,5.4rem)] leading-[0.9] tracking-[-0.015em] md:mt-6">
                      {a.title}
                    </h3>

                    <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-paper/70 md:mt-6 md:text-[16.5px]">
                      {a.blurb}
                    </p>

                    <ul className="mt-6 hidden flex-wrap gap-2 sm:flex md:mt-7">
                      {a.stack.map((s) => (
                        <li
                          key={s}
                          className="label rounded-full border border-paper/15 px-3 py-1.5 text-paper/65"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 md:mt-9">
                      {a.caseStudy && (
                        <Link
                          href={a.caseStudy}
                          className="group inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-[13px] font-medium text-ink transition-colors hover:bg-glow md:px-6 md:py-3 md:text-sm"
                        >
                          Read case study
                          <span className="transition-transform group-hover:translate-x-0.5">
                            →
                          </span>
                        </Link>
                      )}
                      {a.live && (
                        <a
                          href={a.live}
                          target="_blank"
                          rel="noreferrer"
                          className="u-link text-sm font-medium text-paper/75 hover:text-paper"
                        >
                          Live ↗
                        </a>
                      )}
                      {a.repo && (
                        <a
                          href={a.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="u-link text-sm font-medium text-paper/75 hover:text-paper"
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="reel-visual">
                    <div className="reel-persp">
                      <div
                        className="reel-frame"
                        data-reel-frame
                        data-shape={a.shape}
                      >
                        <img
                          src={asset(a.image)}
                          alt={a.alt}
                          width={a.width}
                          height={a.height}
                          loading={i === 0 ? "eager" : "lazy"}
                          decoding="async"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="reel-bottom wrap" aria-hidden="true">
            <div className="reel-bar">
              <span data-reel-bar />
            </div>
            <div className="reel-stops">
              {acts.map((a, i) => (
                <span key={a.slug} data-reel-stop className="label">
                  {String(i + 1).padStart(2, "0")} {a.short}
                </span>
              ))}
              <span className="label ml-auto hidden text-paper/60 sm:inline">
                Scroll to scrub
              </span>
            </div>
          </div>
        </div>

        <div
          className="reel-handoff"
          data-reel-handoff
          data-nav-theme="light"
          aria-label="Start a project"
        >
          <HandoffBody />
        </div>
      </div>

      <ReelMotion />
    </section>
  );
}
