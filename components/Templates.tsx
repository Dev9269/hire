/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { asset } from "@/lib/site";
import { templates } from "@/lib/works";

export default function Templates() {
  return (
    <section
      id="templates"
      className="scroll-mt-24 border-t border-line bg-paper-2/60 py-24 md:py-32"
    >
      <div className="wrap">
        <Reveal>
          <SectionHead
            no="03"
            label="Starting points"
            title={
              <>
                Designs you can <em className="text-accent">own.</em>
              </>
            }
            note="Don't want to start from a blank page? Pick a layout, I'll make it yours — or take it and run. Each is included in the Landing page package."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
          {templates.map((t, i) => (
            <Reveal key={t.slug} delay={i * 0.08}>
              <Link href={t.href} className="group block">
                <div className="overflow-hidden border border-line bg-paper transition-colors group-hover:border-ink/30">
                  <img
                    src={asset(t.image)}
                    alt={t.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[1.7rem] leading-none">
                    {t.name}
                  </h3>
                  <span className="label text-muted transition-colors group-hover:text-accent">
                    Live demo →
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {t.desc}
                </p>
                <p className="label mt-3 text-muted">
                  From <span className="text-ink">{t.price}</span>
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
