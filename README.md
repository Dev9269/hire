# Jainam Maru — freelance Android & web developer

Portfolio site for Jainam Maru (Dev9269): what I build, real client work, fixed-price packages, and a direct contact path.

Live: https://dev9269.github.io/hire/

## Stack

- Next.js 15 (App Router, static export) + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in `app/globals.css`)
- Three.js via `@react-three/fiber` — hero chrome sculpture (`components/OrbScene.tsx`), loaded on demand with a CSS fallback for reduced-motion / save-data / no-WebGL
- Framer Motion — reveal + hero parallax (respects `prefers-reduced-motion`)
- `next/font` — Instrument Serif, Inter, JetBrains Mono (self-hosted at build)

## Develop

```bash
npm install
npm run dev      # http://localhost:3000 (basePath is empty in dev)
npm run build    # static export to ./out with basePath /hire
```

Copy `.env.example` to `.env.local` if you want the contact form to POST to Formspree instead of opening a pre-filled `mailto:`.

## Deploy

Pushes to `main` deploy `./out` to GitHub Pages via `.github/workflows/deploy.yml`. `basePath` is `/hire` in production (override with `NEXT_PUBLIC_BASE_PATH`). Set the optional `NEXT_PUBLIC_FORMSPREE_ID` repository variable to enable ajax form submissions.

## Layout

```
app/                 routes (home, /work/*, /templates/*, thanks, sitemap, robots)
components/          sections + Three.js scene + nav/footer
lib/site.ts          contact links, services & prices, add-ons, stack
lib/works.ts         work entries + template metadata
public/img/          real screenshots (webp), portrait, OG image
public/media/        Duskwave screen recording (mp4)
scripts/             capture/screenshot helpers (Playwright + sharp)
```

## Editing content

- Prices, packages, add-ons, links: `lib/site.ts`
- Work / templates: `lib/works.ts`
- Testimonials: add real quotes to `testimonials` in `lib/site.ts` — the section stays hidden while the array is empty.

Photos, screenshots and the demo recording on this site are real captures of shipped work.
