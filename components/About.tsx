/* eslint-disable @next/next/no-img-element */
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { asset, site, stack } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-line py-24 md:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <Reveal>
            <SectionHead
              no="05"
              label="About"
              title={
                <>
                  Hi, I&apos;m <em className="text-accent">Jainam.</em>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-8 max-w-[58ch] space-y-5 text-[17px] leading-relaxed text-muted">
              <p>
                I&apos;m a developer from Vadodara, India. I build Android apps
                and websites end to end — design, code, deployment — and I keep
                the stack boring so they stay fast and easy to maintain.
              </p>
              <p>
                My open-source work includes <strong className="font-medium text-ink">Duskwave</strong>,
                a music player that runs on Android, Windows, Linux and macOS
                from one Kotlin codebase, and{" "}
                <strong className="font-medium text-ink">darkforce</strong>, a
                threat-intelligence platform for OSINT research. On the client
                side, I&apos;ve built websites for a contracting company in
                Saudi Arabia and businesses closer to home.
              </p>
              <p>
                Freelancing is how I want to work: small, direct, no agency
                overhead. You get me from the first message to the day it
                ships.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-2">
              {stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="flex flex-col">
          <figure>
            <div className="overflow-hidden border border-line">
              <img
                src={asset("/img/portrait.webp")}
                alt="Jainam Maru"
                width={900}
                height={675}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <figcaption className="label mt-3 flex justify-between text-muted">
              <span>Vadodara, India</span>
              <span>IST · UTC+5:30</span>
            </figcaption>
          </figure>

          <dl className="mt-8 space-y-3 border-t border-line pt-6 text-sm">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-muted">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="u-link">
                  {site.email}
                </a>
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-muted">GitHub</dt>
              <dd>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="u-link"
                >
                  @Dev9269
                </a>
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-muted">Résumé</dt>
              <dd>
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="u-link"
                >
                  View / print ↗
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
