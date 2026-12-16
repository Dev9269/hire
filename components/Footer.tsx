import Link from "next/link";
import { site } from "@/lib/site";

const socials = [
  { label: "GitHub", href: site.github },
  { label: "X", href: site.x },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Instagram", href: site.instagram },
  { label: "Résumé", href: site.resume },
];

export default function Footer() {
  return (
    <footer
      data-nav-theme="dark"
      className="border-t border-paper/10 bg-ink text-paper"
    >
      <div className="wrap py-16 md:py-20">
        <Link
          href="/"
          className="block font-display text-[clamp(3.2rem,11vw,9.5rem)] leading-[0.85] tracking-[-0.02em]"
          aria-label="Jainam Maru — home"
        >
          Jainam Maru<span className="text-glow">.</span>
        </Link>

        <div className="mt-12 flex flex-col gap-6 border-t border-paper/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="label text-paper/60">
            © 2026 Jainam H. Maru · Vadodara, India
          </p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Social">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="label text-paper/60 transition-colors hover:text-paper"
              >
                {s.label}
              </a>
            ))}
          </nav>
          <p className="label text-paper/60">Built with Next.js + GSAP</p>
        </div>
      </div>
    </footer>
  );
}
