import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main className="wrap flex min-h-[70vh] flex-col justify-center py-36">
        <span className="label text-accent">404 — Nothing here</span>
        <h1 className="mt-5 font-display text-[clamp(3.4rem,10vw,8rem)] leading-[0.9] tracking-[-0.02em]">
          This page <em className="text-accent">shipped</em> elsewhere.
        </h1>
        <p className="mt-7 max-w-md text-[17px] leading-relaxed text-muted">
          The link is broken or the page moved. Try the homepage or the work
          section.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            ← Home
          </Link>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-4 text-sm font-medium transition-colors hover:border-ink"
          >
            See selected work
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
