import type { Metadata } from "next";
import TemplateBar from "@/components/TemplateBar";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Launch — website template",
  description:
    "A product one-pager template for a SaaS or app launch — hero, features, pricing, CTA. Customised for your business in the Landing page package.",
  alternates: { canonical: `${SITE_URL}/templates/launch/` },
};

const features = [
  {
    t: "Send in 30 seconds",
    d: "Pick a client, add line items, hit send. Your invoice is out before you close the tab.",
  },
  {
    t: "Reminders on autopilot",
    d: "Polite nudges at day 7, 14 and 30 — without the awkward message.",
  },
  {
    t: "Built for Indian freelancers",
    d: "UPI, GST fields and HSN codes where they should be — not hidden in settings.",
  },
];

export default function LaunchTemplate() {
  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#101010]">
      <TemplateBar name="Launch" />

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-[17px] font-semibold tracking-tight">
          Ledgerly<span className="text-[#2347FF]">.</span>
        </span>
        <nav className="hidden gap-8 text-sm text-neutral-500 md:flex">
          <span>Features</span>
          <span>Pricing</span>
          <span>Changelog</span>
        </nav>
        <span className="rounded-full bg-[#101010] px-4 py-2 text-[13px] font-medium text-white">
          Start free
        </span>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-10 md:grid-cols-[1.05fr_0.95fr] md:pb-28 md:pt-20">
        <div>
          <span className="inline-block rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs text-neutral-500">
            Invoicing for freelancers
          </span>
          <h1 className="mt-6 font-display text-[clamp(3.4rem,7.4vw,6.6rem)] leading-[0.9] tracking-[-0.02em]">
            Invoices that get you paid.
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-neutral-500">
            Ledgerly writes, sends and chases your invoices — so you can get
            back to the work you actually bill for.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <span className="rounded-full bg-[#2347FF] px-6 py-3.5 text-sm font-medium text-white">
              Start free
            </span>
            <span className="rounded-full border border-neutral-300 px-6 py-3.5 text-sm font-medium">
              See a demo
            </span>
          </div>
          <p className="mt-5 text-xs text-neutral-400">
            Free for 3 clients · No card required
          </p>
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_50px_100px_-50px_rgba(16,16,16,0.35)] md:p-7">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Invoice #042</span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
                Paid
              </span>
            </div>
            <div className="mt-5 border-t border-neutral-100 pt-4 text-sm">
              <div className="flex justify-between py-1.5">
                <span className="text-neutral-500">Brand identity</span>
                <span>₹24,000</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-neutral-500">Landing page</span>
                <span>₹18,000</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-neutral-500">Hosting (1 yr)</span>
                <span>₹2,400</span>
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between border-t border-neutral-100 pt-4">
              <span className="text-sm text-neutral-500">Total</span>
              <span className="font-display text-3xl">₹44,400</span>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm shadow-lg md:-left-8">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-500" />
            Payment received
          </div>
        </div>
      </section>

      <div className="border-y border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 text-xs uppercase tracking-[0.18em] text-neutral-400">
          <span>Trusted by 1,200+ freelancers</span>
          <span>Auto-reminders</span>
          <span>UPI · Cards · Bank</span>
          <span>GST-ready</span>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <span className="text-xs uppercase tracking-[0.18em] text-neutral-400">
          Why Ledgerly
        </span>
        <h2 className="mt-4 max-w-xl font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02]">
          Everything between the work and the money.
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {features.map((f, i) => (
            <div key={f.t} className="border-t border-[#101010] pt-5">
              <span className="text-xs text-neutral-400">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">
                {f.t}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                {f.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-none">
            Simple pricing.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-neutral-200 p-8">
              <span className="text-sm text-neutral-500">Starter</span>
              <div className="mt-3 font-display text-5xl">Free</div>
              <p className="mt-2 text-sm text-neutral-500">
                Up to 3 clients, unlimited invoices.
              </p>
              <div className="mt-6 rounded-full border border-neutral-300 px-5 py-3 text-center text-sm font-medium">
                Start free
              </div>
            </div>
            <div className="rounded-2xl bg-[#101010] p-8 text-white">
              <span className="text-sm text-white/60">Pro</span>
              <div className="mt-3 font-display text-5xl">
                ₹499
                <span className="text-lg text-white/50"> /mo</span>
              </div>
              <p className="mt-2 text-sm text-white/60">
                Unlimited clients, reminders, GST reports.
              </p>
              <div className="mt-6 rounded-full bg-[#2347FF] px-5 py-3 text-center text-sm font-medium">
                Start 14-day trial
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
        <h2 className="mx-auto max-w-2xl font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98]">
          Your next invoice could write itself.
        </h2>
        <span className="mt-8 inline-block rounded-full bg-[#101010] px-7 py-4 text-sm font-medium text-white">
          Start free →
        </span>
      </section>

      <footer className="border-t border-neutral-200 px-6 py-8 text-center text-xs text-neutral-400">
        Ledgerly is a demo product for the Launch template · Customised by
        Jainam Maru
      </footer>
    </div>
  );
}
