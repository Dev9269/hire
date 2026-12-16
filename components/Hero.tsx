import Link from "next/link";

const facts = [
  "Reply within 24 hours",
  "50% to start · 50% on launch",
  "You own the code",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-32">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-4">
          <span className="label inline-flex items-center gap-2 text-ink">
            <span className="dot-live h-1.5 w-1.5 rounded-full bg-green" />
            Available for new projects
          </span>
          <span className="label text-muted">
            Vadodara, India · Working worldwide
          </span>
          <span className="label hidden text-muted md:inline">
            Portfolio — 2026
          </span>
        </div>

        <h1 className="mt-10 font-display text-[clamp(2.9rem,10.4vw,9.4rem)] leading-[0.86] tracking-[-0.03em] md:mt-14">
          Android apps &amp;
          <br />
          websites that
          <br />
          <em className="text-accent">actually ship.</em>
        </h1>

        <div className="mt-10 grid gap-8 border-t border-line pt-7 md:mt-14 md:grid-cols-12 md:gap-6 md:pt-8">
          <p className="max-w-[46ch] text-[16.5px] leading-relaxed text-muted md:col-span-6 md:text-[17px] lg:col-span-5">
            I&apos;m Jainam — a freelance developer in Vadodara. I&apos;ve
            shipped a music player on four platforms, a threat-intelligence
            graph, and websites for businesses in India and Saudi Arabia.
            Fixed scope, fixed price, direct with me.
          </p>

          <div className="flex flex-wrap items-start gap-3 md:col-span-4 md:justify-center">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              Start a project
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/#work"
              className="group inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-7 py-3.5 text-sm font-medium transition-colors hover:border-ink"
            >
              See the work
              <span className="text-muted transition-transform group-hover:translate-y-0.5">
                ↓
              </span>
            </Link>
          </div>

          <ul className="space-y-1.5 text-[13px] leading-relaxed text-muted md:col-span-2 md:pt-1 md:text-right">
            {facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
