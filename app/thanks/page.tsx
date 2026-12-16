import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

export default function Thanks() {
  return (
    <>
      <SiteNav />
      <main className="wrap flex min-h-[70vh] flex-col justify-center py-36">
        <span className="label text-accent">Message received</span>
        <h1 className="mt-5 max-w-3xl font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.92] tracking-[-0.02em]">
          Thanks — I&apos;ll reply <em className="text-accent">within 24h.</em>
        </h1>
        <p className="mt-7 max-w-lg text-[17px] leading-relaxed text-muted">
          Your note landed in my inbox. Expect a real answer from me — not a
          template — with a clear scope and price.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            ← Back to home
          </Link>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-4 text-sm font-medium transition-colors hover:border-ink"
          >
            See the work
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
