import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const steps = [
  {
    no: "01",
    title: "Tell me what you need",
    body: "A 15-minute call or a WhatsApp chat. What it's for, what it should do, when you need it. Free, no obligation.",
  },
  {
    no: "02",
    title: "Fixed quote, one page",
    body: "Scope, price and delivery date written down. No jargon, no hourly surprises.",
  },
  {
    no: "03",
    title: "Half to start, weekly demos",
    body: "50% advance, then a live link you can watch grow. Two revision rounds at each stage.",
  },
  {
    no: "04",
    title: "Launch and handover",
    body: "Live on your domain or the Play Store. Code and accounts are yours. 30 days of fixes included.",
  },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-24 border-t border-line py-24 md:py-32">
      <div className="wrap">
        <Reveal>
          <SectionHead
            no="04"
            label="Process"
            title={
              <>
                Simple, <em className="text-accent">boring</em> process.
              </>
            }
            note="No account managers, no surprise invoices. You always know what's happening and what it costs."
          />
        </Reveal>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {steps.map((s, i) => (
            <li
              key={s.no}
              className={`border-t border-ink pt-6 ${
                i > 0 ? "lg:border-l lg:border-l-line lg:pl-7" : ""
              } ${i < 3 ? "lg:pr-7" : ""}`}
            >
              <span className="label text-accent">{s.no}</span>
              <h3 className="mt-4 text-[19px] font-medium leading-snug tracking-tight">
                {s.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
