import { moreRepos, works } from "@/lib/works";

const duskwaveSite = works.find((w) => w.slug === "duskwave-site")!;

const items = [
  {
    name: "Duskwave site",
    desc: duskwaveSite.blurb,
    href: duskwaveSite.live!,
  },
  ...moreRepos.map((r) => ({ name: r.name, desc: r.desc, href: r.href })),
];

export default function MoreWork() {
  return (
    <section
      aria-label="More work on GitHub"
      className="border-t border-line py-16 md:py-20"
    >
      <div className="wrap">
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

        <ul className="grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <li key={r.name} className="border-b border-line">
              <a
                href={r.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between gap-4 py-4"
              >
                <span>
                  <span className="block text-[15px] font-medium transition-colors group-hover:text-accent">
                    {r.name}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-relaxed text-muted">
                    {r.desc}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="mt-0.5 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-ink"
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
