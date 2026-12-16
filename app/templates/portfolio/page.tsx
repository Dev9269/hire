import type { Metadata } from "next";
import TemplateBar from "@/components/TemplateBar";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio — website template",
  description:
    "A minimal personal site template for a designer, developer or freelancer — work, about, contact. Customised for you in the Landing page package.",
  alternates: { canonical: `${SITE_URL}/templates/portfolio/` },
};

const projects = [
  {
    year: "2026",
    name: "Kite — banking app",
    tag: "Product design",
    note: "A calmer way to see where your money went.",
  },
  {
    year: "2025",
    name: "Saffron House",
    tag: "Brand + website",
    note: "Identity and site for a neighbourhood kitchen.",
  },
  {
    year: "2025",
    name: "Ledgerly",
    tag: "Design system",
    note: "Invoicing that doesn't feel like accounting.",
  },
  {
    year: "2024",
    name: "Field Notes",
    tag: "Side project",
    note: "A tiny offline-first notes app.",
  },
];

export default function PortfolioTemplate() {
  return (
    <div className="min-h-screen bg-white text-[#141414]">
      <TemplateBar name="Portfolio" />

      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <span className="font-display text-xl">Aarav Shah</span>
        <nav className="flex gap-7 text-sm text-neutral-500">
          <span>Work</span>
          <span>About</span>
          <span className="text-[#141414]">Contact</span>
        </nav>
      </header>

      <section className="mx-auto max-w-5xl px-6 pb-16 pt-12 md:pb-24 md:pt-20">
        <div className="flex items-center gap-2 text-sm text-neutral-500">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
          Available for freelance — June 2026
        </div>
        <h1 className="mt-7 max-w-3xl font-display text-[clamp(3.2rem,8vw,7rem)] leading-[0.94] tracking-[-0.02em]">
          Product designer building calm interfaces for busy people.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-neutral-500">
          I&apos;m Aarav — five years designing apps and websites for startups
          and small teams. Currently taking on two projects a quarter.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20 md:pb-28">
        <div className="flex items-baseline justify-between border-b border-[#141414] pb-3 text-xs uppercase tracking-[0.2em] text-neutral-400">
          <span>Selected work</span>
          <span>2024 — 2026</span>
        </div>
        {projects.map((p) => (
          <div
            key={p.name}
            className="group grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-neutral-200 py-7 md:grid-cols-[6rem_1fr_10rem_auto]"
          >
            <span className="hidden text-sm text-neutral-400 md:block">
              {p.year}
            </span>
            <div>
              <div className="font-display text-[clamp(1.8rem,3.6vw,2.6rem)] leading-none transition-colors group-hover:text-[#2447FF]">
                {p.name}
              </div>
              <div className="mt-2 text-sm text-neutral-500">{p.note}</div>
            </div>
            <span className="hidden text-sm text-neutral-400 md:block">
              {p.tag}
            </span>
            <span className="text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-[#141414]">
              →
            </span>
          </div>
        ))}
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-20">
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-400">
            About
          </span>
          <div>
            <p className="text-xl leading-relaxed text-neutral-700">
              I care about typography, load times and the unglamorous details
              — empty states, error messages, the second visit.
            </p>
            <div className="mt-8 grid gap-x-8 gap-y-2 text-sm text-neutral-500 sm:grid-cols-2">
              <span>Product design</span>
              <span>Design systems</span>
              <span>Webflow / Next.js</span>
              <span>Prototyping</span>
              <span>User research</span>
              <span>Figma</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <span className="text-xs uppercase tracking-[0.2em] text-neutral-400">
          Contact
        </span>
        <h2 className="mt-4 font-display text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.94]">
          Have a project in mind?
        </h2>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-lg">
          <span className="border-b border-[#141414] pb-1">hello@aarav.design</span>
          <span className="text-neutral-400 transition-colors hover:text-[#141414]">
            LinkedIn ↗
          </span>
          <span className="text-neutral-400 transition-colors hover:text-[#141414]">
            Dribbble ↗
          </span>
        </div>
      </section>

      <footer className="border-t border-neutral-200 px-6 py-8 text-center text-xs text-neutral-400">
        Aarav Shah is a demo person for the Portfolio template · Customised by
        Jainam Maru
      </footer>
    </div>
  );
}
