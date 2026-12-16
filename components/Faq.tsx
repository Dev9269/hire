import SectionHead from "./SectionHead";

const faqs = [
  {
    q: "How do payments work?",
    a: "50% advance to start, 50% on launch. In India: UPI or bank transfer. International: Wise or PayPal. You get a written quote before paying anything.",
  },
  {
    q: "How long does a project take?",
    a: "A landing page takes 5–7 days. A business website 2–3 weeks. An Android app or MVP 4–6 weeks. The clock starts when I have the content and the advance.",
  },
  {
    q: "Who owns the code and design?",
    a: "You do, once the final payment is in. The code goes to your GitHub, the domain and hosting stay in your name, and I hand over everything you need.",
  },
  {
    q: "Do you use templates?",
    a: "No. Every site is designed around the business. The starting points above are optional layouts — if you pick one, I customise it properly.",
  },
  {
    q: "What if I don't like the design?",
    a: "Two revision rounds are included at each stage, and you see progress weekly. The scope is written down before we start, so there are no surprises on either side.",
  },
  {
    q: "What happens after launch?",
    a: "30 days of fixes are included. After that, take the ₹2,500/month care plan or ask for a fixed quote whenever you need a change.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. I've built for a company in Saudi Arabia. Calls over Google Meet or WhatsApp, updates over email, and I overlap with your timezone.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-line py-24 md:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHead
            no="06"
            label="FAQ"
            title={
              <>
                Questions, <em className="text-accent">answered.</em>
              </>
            }
          />
        </div>

        <div className="border-t border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line py-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left">
                <span className="text-[18px] font-medium leading-snug tracking-tight md:text-[20px]">
                  {f.q}
                </span>
                <span
                  aria-hidden
                  className="mt-0.5 shrink-0 text-2xl font-light leading-none text-muted transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl pr-8 text-[15px] leading-relaxed text-muted">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
