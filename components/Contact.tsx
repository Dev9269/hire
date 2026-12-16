import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import { site } from "@/lib/site";

const socials = [
  { label: "GitHub", href: site.github },
  { label: "X / Twitter", href: site.x },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Instagram", href: site.instagram },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-line bg-ink py-24 text-paper md:py-32"
    >
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="label text-accent">07</span>
              <span className="h-px w-10 bg-paper/20" />
              <span className="label text-paper/50">Contact</span>
            </div>
            <h2 className="mt-6 font-display text-[clamp(2.8rem,5.4vw,4.8rem)] leading-[0.98] tracking-[-0.01em]">
              Have an idea?
              <br />
              <em className="text-accent">Let&apos;s build it.</em>
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-paper/65">
              Tell me what you need — a page, a site, an app — and I&apos;ll
              reply within 24 hours with a clear answer and a price.
            </p>

            <div className="mt-10">
              <a
                href={`mailto:${site.email}`}
                className="u-link font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-none"
              >
                {site.email}
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="label text-paper/55 transition-colors hover:text-paper"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>

            <p className="label mt-10 text-paper/40">
              Vadodara, India · Mon–Sat, 10:00–19:00 IST
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
