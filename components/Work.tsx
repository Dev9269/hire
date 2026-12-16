/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { asset } from "@/lib/site";
import { featured, moreRepos, works } from "@/lib/works";

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1.5">
      {items.map((s) => (
        <li
          key={s}
          className="rounded-full border border-line px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-muted"
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

export default function Work() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-line py-24 md:py-32">
      <div className="wrap">
        <Reveal>
          <SectionHead
            no="02"
            label="Selected work"
            title={
              <>
                Work you can <em className="text-accent">click.</em>
              </>
            }
            note="Real screenshots and real links. Four of these you can open right now; the rest live on GitHub."
          />
        </Reveal>

        {/* Featured — Duskwave */}
        <Reveal className="mt-14">
          <article className="group grid overflow-hidden border border-line bg-paper transition-colors hover:border-ink/25 lg:grid-cols-2">
            <div className="flex flex-col justify-between gap-10 p-7 md:p-11">
              <div>
                <div className="flex items-center justify-between">
                  <span className="label text-accent">{featured.tag}</span>
                  <span className="label text-muted">{featured.year}</span>
                </div>
                <h3 className="mt-8 font-display text-6xl leading-none">
                  {featured.title}
                </h3>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
                  {featured.blurb}
                </p>
                <div className="mt-7">
                  <Chips items={featured.stack} />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
                <Link
                  href={featured.caseStudy!}
                  className="group/l inline-flex items-center gap-2"
                >
                  Read case study
                  <span className="transition-transform group-hover/l:translate-x-1">
                    →
                  </span>
                </Link>
                <a
                  href={featured.live}
                  target="_blank"
                  rel="noreferrer"
                  className="u-link text-muted hover:text-ink"
                >
                  Live site ↗
                </a>
                <a
                  href={featured.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="u-link text-muted hover:text-ink"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden border-t border-line bg-ink lg:border-l lg:border-t-0">
              <img
                src={asset(featured.image)}
                alt={featured.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </article>
        </Reveal>

        {/* Three cards */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {works.map((w, i) => (
            <Reveal key={w.slug} delay={i * 0.07}>
              <article className="group flex h-full flex-col overflow-hidden border border-line transition-colors hover:border-ink/25">
                <div className="aspect-[4/3] overflow-hidden border-b border-line bg-paper-2">
                  <img
                    src={asset(w.image)}
                    alt={w.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="label text-accent">{w.tag}</span>
                    <span className="label text-muted">{w.year}</span>
                  </div>
                  <h3 className="mt-5 font-display text-[2.1rem] leading-none">
                    {w.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {w.blurb}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-wider text-muted/80">
                    {w.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-[13px] font-medium">
                    {w.caseStudy && (
                      <Link href={w.caseStudy}>Case study →</Link>
                    )}
                    {w.live && (
                      <a
                        href={w.live}
                        target="_blank"
                        rel="noreferrer"
                        className="u-link text-muted hover:text-ink"
                      >
                        Live ↗
                      </a>
                    )}
                    {w.repo && (
                      <a
                        href={w.repo}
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
            </Reveal>
          ))}
        </div>

        {/* More on GitHub */}
        <Reveal className="mt-16">
          <div className="flex items-baseline justify-between border-b border-line pb-4">
            <span className="label text-ink">More on GitHub</span>
            <a
              href="https://github.com/Dev9269"
              target="_blank"
              rel="noreferrer"
              className="label text-muted transition-colors hover:text-ink"
            >
              @Dev9269 ↗
            </a>
          </div>
          <ul className="grid gap-x-10 md:grid-cols-3">
            {moreRepos.map((r) => (
              <li key={r.name} className="border-b border-line">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-4 py-5"
                >
                  <span>
                    <span className="block text-[15px] font-medium transition-colors group-hover:text-accent">
                      {r.name}
                    </span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-muted">
                      {r.desc}
                    </span>
                  </span>
                  <span className="mt-0.5 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-ink">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
