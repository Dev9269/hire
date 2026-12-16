import Link from "next/link";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { addons, services } from "@/lib/site";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-24 md:py-32">
      <div className="wrap">
        <Reveal>
          <SectionHead
            no="01"
            label="Services"
            title={
              <>
                Three ways to work{" "}
                <em className="text-accent">together.</em>
              </>
            }
            note="Fixed scope, fixed price — written down before we start. 50% to begin, 50% on launch."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-0">
          {services.map((s, i) => (
            <Reveal
              key={s.no}
              delay={i * 0.08}
              className={
                i > 0
                  ? "border-t border-line pt-10 md:border-l md:border-t-0 md:border-line md:pl-8 md:pt-0"
                  : ""
              }
            >
              <div className={i < 2 ? "md:pr-8" : ""}>
                <div className="flex items-center justify-between border-t-2 border-ink pt-4">
                  <span className="label text-ink">Package {s.no}</span>
                  <span className="label text-muted">{s.timeline}</span>
                </div>

                <h3 className="mt-6 font-display text-[2.4rem] leading-none">
                  {s.name}
                </h3>
                <p className="mt-4 min-h-[3.4em] text-[15px] leading-relaxed text-muted">
                  {s.desc}
                </p>

                <p className="label mt-7 text-muted">Starting at</p>
                <div className="mt-1.5 flex items-baseline gap-2.5">
                  <span className="font-display text-[2.6rem] leading-none">
                    {s.price}
                  </span>
                  <span className="text-sm text-muted">{s.usd}</span>
                </div>

                <ul className="mt-7 space-y-3 text-[14.5px]">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <span className="mt-[10px] h-px w-3 shrink-0 bg-accent" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/#contact"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
                >
                  Start with this <span aria-hidden>→</span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6">
          <span className="label text-ink">Add-ons</span>
          {addons.map((a) => (
            <span key={a.label} className="label text-muted">
              {a.label} <span className="text-ink">{a.price}</span>
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Prices in INR. International clients are billed in USD through Wise or
          PayPal. GST extra where applicable.
        </p>
      </div>
    </section>
  );
}
