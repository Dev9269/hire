/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Footer from "./Footer";
import Reveal from "./Reveal";
import SiteNav from "./SiteNav";
import { asset } from "@/lib/site";

export type CaseStudyData = {
  no: string;
  kicker: string;
  title: string;
  lede: string;
  meta: { label: string; value: string }[];
  cover: { src: string; alt: string };
  video?: { src: string; poster: string };
  sections: {
    no: string;
    label: string;
    title: string;
    body: string[];
    bullets?: string[];
  }[];
  gallery?: { src: string; alt: string; caption?: string }[];
  links: { label: string; href: string }[];
  next: { href: string; no: string; label: string; title: string };
};

export default function CaseStudy({ data }: { data: CaseStudyData }) {
  return (
    <>
      <SiteNav />
      <main className="pt-28 md:pt-36">
        <article>
          <header className="wrap">
            <Link
              href="/#work"
              className="label text-muted transition-colors hover:text-ink"
            >
              ← All work
            </Link>

            <div className="mt-8 flex items-center gap-3">
              <span className="label text-accent">{data.kicker}</span>
            </div>
            <h1 className="mt-5 font-display text-[clamp(3.4rem,9vw,8rem)] leading-[0.9] tracking-[-0.02em]">
              {data.title}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              {data.lede}
            </p>

            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-6 md:grid-cols-3 lg:grid-cols-5">
              {data.meta.map((m) => (
                <div key={m.label}>
                  <dt className="label text-muted">{m.label}</dt>
                  <dd className="mt-2 text-sm font-medium leading-snug">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 overflow-hidden border border-line">
              <img
                src={asset(data.cover.src)}
                alt={data.cover.alt}
                className="w-full"
              />
            </div>
          </header>

          {data.video ? (
            <div className="wrap mt-5">
              <div className="overflow-hidden border border-line bg-ink">
                <video
                  className="block w-full"
                  src={asset(data.video.src)}
                  poster={asset(data.video.poster)}
                  controls
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Screen recording of the Duskwave app"
                />
              </div>
              <p className="label mt-3 text-muted">
                Real screen capture — 25 seconds inside the Android app
              </p>
            </div>
          ) : null}

          <div className="wrap mt-20 space-y-20 md:mt-28">
            {data.sections.map((s) => (
              <Reveal key={s.no}>
                <section className="grid gap-6 md:grid-cols-[0.32fr_1fr] md:gap-12">
                  <div>
                    <div className="label text-accent">{s.no}</div>
                    <div className="label mt-2 text-muted">{s.label}</div>
                  </div>
                  <div>
                    <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.05]">
                      {s.title}
                    </h2>
                    <div className="mt-5 space-y-5 text-[17px] leading-relaxed text-muted">
                      {s.body.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                    {s.bullets ? (
                      <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-[15px]">
                            <span className="mt-[10px] h-px w-3 shrink-0 bg-accent" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </section>
              </Reveal>
            ))}

            {data.gallery ? (
              <Reveal>
                <section>
                  <div className="mb-6 flex items-center gap-3">
                    <span className="label text-accent">04</span>
                    <span className="h-px w-10 bg-line" />
                    <span className="label text-muted">Screens</span>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    {data.gallery.map((g) => (
                      <figure key={g.src}>
                        <div className="overflow-hidden border border-line">
                          <img
                            src={asset(g.src)}
                            alt={g.alt}
                            loading="lazy"
                            className="w-full"
                          />
                        </div>
                        {g.caption ? (
                          <figcaption className="label mt-3 text-muted">
                            {g.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ))}
                  </div>
                </section>
              </Reveal>
            ) : null}

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-8">
              {data.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="u-link text-sm font-medium"
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          </div>

          <div className="wrap mt-20 md:mt-28">
            <div className="border-t border-line pt-14">
              <div className="flex flex-col gap-6 border-line bg-paper-2/60 p-8 md:flex-row md:items-center md:justify-between md:p-12">
                <div>
                  <span className="label text-accent">Want something like this?</span>
                  <p className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] leading-none">
                    Let&apos;s build yours.
                  </p>
                </div>
                <Link
                  href="/#contact"
                  className="group inline-flex w-fit items-center gap-2.5 rounded-full bg-ink px-7 py-4 text-sm font-medium text-paper transition-colors hover:bg-accent"
                >
                  Start a project
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="wrap mt-20 md:mt-24">
            <Link href={data.next.href} className="group block border-t border-ink pt-6">
              <div className="flex items-center justify-between">
                <span className="label text-muted">
                  Next — {data.next.no} · {data.next.label}
                </span>
                <span className="label text-muted transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
              <div className="mt-4 font-display text-[clamp(2.6rem,6vw,5rem)] leading-none transition-colors group-hover:text-accent">
                {data.next.title}
              </div>
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
