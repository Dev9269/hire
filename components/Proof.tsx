import { stack } from "@/lib/site";

const stats = [
  { n: "4", l: "Platforms, one Kotlin codebase" },
  { n: "10+", l: "Projects shipped" },
  { n: "2", l: "Countries, paying clients" },
  { n: "<24h", l: "Average reply time" },
];

export default function Proof() {
  return (
    <section aria-label="Key numbers and tech stack">
      <div className="wrap">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => {
            const left =
              i % 2 === 1 ? "border-l border-line pl-6 md:pl-8" : "";
            const mdLeft =
              i > 0 && i % 2 === 0 ? "md:border-l md:border-line md:pl-8" : "";
            const top = i > 1 ? "border-t border-line md:border-t-0" : "";
            return (
              <div
                key={s.l}
                className={`py-8 md:py-10 ${left} ${mdLeft} ${top}`}
              >
                <div className="font-display text-[3.2rem] leading-none md:text-[3.8rem]">
                  {s.n}
                </div>
                <div className="label mt-4 max-w-[17ch] leading-relaxed text-muted">
                  {s.l}
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-y border-line py-5">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {stack.map((m) => (
              <li key={m} className="label flex items-center gap-5 text-muted">
                {m}
                <span aria-hidden className="text-accent">
                  ·
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
