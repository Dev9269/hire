# Jainam Maru — freelance Android & web developer

Portfolio site for Jainam Maru (Dev9269): what I build, real client work, fixed-price packages, and a direct contact path.

Live: https://dev9269.github.io/hire/

## Stack

- Next.js 15 (App Router, static export) + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in `app/globals.css`)
- GSAP + ScrollTrigger — "The Ship Reel", one pinned dark scene in `components/WorkReel.tsx` that scroll-scrubs real project screens in 3D perspective before a paper handoff sheet slides up with the three packages. The motion chunk (`lib/reel-init.ts`, loaded by `ReelMotion.tsx` when the browser is idle) also owns Lenis smooth scrolling on fine-pointer desktops and in-page anchor handling.
- No JS / slow chunk / `prefers-reduced-motion` — the reel stays a plain, readable static list with every link and the packages in normal document flow. Mobile gets a lighter 2D slide and no Lenis.
- `next/font` — Instrument Serif (display) + Inter (body & labels), self-hosted at build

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
components/          sections; WorkReel holds the static fallback + cinema markup
lib/site.ts          contact links, services & prices, add-ons, stack
lib/works.ts         work entries + template metadata
lib/reel-init.ts     GSAP ScrollTrigger + Lenis scene init (client-only, lazy)
public/img/          real screenshots (webp), portrait, OG image
public/media/        Duskwave screen recording (mp4)
scripts/             capture/screenshot helpers (Playwright + sharp)
```

## Editing content

- Prices, packages, add-ons, links: `lib/site.ts`
- Work / templates: `lib/works.ts`
- Testimonials: add real quotes to `testimonials` in `lib/site.ts` — the section stays hidden while the array is empty.

Photos, screenshots and the demo recording on this site are real captures of shipped work.
