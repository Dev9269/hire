import { testimonials } from "@/lib/site";

export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-t border-line py-24 md:py-32"
    >
      <div className="wrap">
        <div className="flex items-center gap-3">
          <span className="label text-accent">*</span>
          <span className="h-px w-10 bg-line" />
          <span className="label text-muted">What clients say</span>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="border-t border-ink pt-6">
              <blockquote className="font-display text-[1.8rem] leading-snug">
                “{t.quote}”
              </blockquote>
              <figcaption className="label mt-5 text-muted">
                {t.name} — {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
