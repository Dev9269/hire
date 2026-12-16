import type { ReactNode } from "react";

export default function SectionHead({
  no,
  label,
  title,
  note,
}: {
  no: string;
  label: string;
  title: ReactNode;
  note?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <span className="label text-accent">{no}</span>
          <span className="h-px w-10 bg-line" />
          <span className="label text-muted">{label}</span>
        </div>
        <h2 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] tracking-[-0.01em]">
          {title}
        </h2>
      </div>
      {note ? (
        <p className="max-w-sm text-[15px] leading-relaxed text-muted md:pb-1 md:text-right">
          {note}
        </p>
      ) : null}
    </div>
  );
}
