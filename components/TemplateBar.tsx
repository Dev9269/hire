import Link from "next/link";

export default function TemplateBar({ name }: { name: string }) {
  return (
    <div className="sticky top-0 z-50 flex items-center justify-between gap-4 bg-ink px-4 py-2.5 text-paper md:px-6">
      <span className="label text-paper/55">Template — {name}</span>
      <div className="flex items-center gap-5">
        <Link
          href="/#templates"
          className="label hidden text-paper/55 transition-colors hover:text-paper sm:inline"
        >
          ← All templates
        </Link>
        <Link
          href="/#contact"
          className="label text-paper transition-colors hover:text-accent"
        >
          Use this template →
        </Link>
      </div>
    </div>
  );
}
