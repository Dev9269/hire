import type { Metadata } from "next";
import CaseStudy, { type CaseStudyData } from "@/components/CaseStudy";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Duskwave case study — a music player on four platforms",
  description:
    "How Duskwave ships a cinematic, ad-free music player on Android, Windows, Linux and macOS from one Kotlin codebase — synced lyrics, Listen Together and Automix.",
  alternates: { canonical: `${SITE_URL}/work/duskwave/` },
};

const data: CaseStudyData = {
  no: "01",
  kicker: "Case study 01 — Product · Four platforms",
  title: "Duskwave",
  lede: "A cinematic music player that runs on Android, Windows, Linux and macOS from one Kotlin codebase — synced lyrics, shared listening rooms and an on-device Automix.",
  meta: [
    { label: "Role", value: "Design + development" },
    { label: "Stack", value: "Kotlin · Compose Multiplatform" },
    { label: "Platforms", value: "Android · Windows · Linux · macOS" },
    { label: "Year", value: "2026" },
    { label: "License", value: "GPL-3.0 · Free" },
  ],
  cover: {
    src: "/img/duskwave-app-a.webp",
    alt: "Duskwave now-playing screen with synced lyrics, captured from the Android app",
  },
  video: {
    src: "/media/duskwave-demo.mp4",
    poster: "/img/duskwave-poster.webp",
  },
  sections: [
    {
      no: "01",
      label: "The brief",
      title: "Music players got worse.",
      body: [
        "Streaming apps keep raising prices, adding ads and removing features people actually use — while the files people own sit in a folder no player handles properly. I wanted something that felt like a hi-fi component: fast, local-first and beautiful enough to leave on screen.",
        "The rule for the build: one codebase, four platforms, no Electron.",
      ],
    },
    {
      no: "02",
      label: "What I built",
      title: "One Kotlin codebase, four platforms.",
      body: [
        "Duskwave is written in Kotlin with Jetpack Compose on Android and Compose Multiplatform on desktop. The player, lyrics engine and library are shared across all four platforms, so a fix on one platform is a fix everywhere.",
      ],
      bullets: [
        "Synced lyrics with per-line highlight and translation",
        "Cinematic now-playing screen that reacts to artwork",
        "Listen Together — shared listening rooms",
        "Automix transitions calculated on-device (ONNX)",
        "Local files, Android Auto, background playback",
        "Custom artwork loader so Android Auto works offline",
      ],
    },
    {
      no: "03",
      label: "The result",
      title: "Shipped, open, still growing.",
      body: [
        "Duskwave is public on GitHub under GPL-3.0, with signed Android releases and a downloadable Windows installer. The screen recording on this page is the real app — not a mock-up.",
        "It was launched on X, Reddit, Bluesky and Hacker News, and the source is open for anyone to read, report a bug or contribute to.",
      ],
    },
  ],
  gallery: [
    {
      src: "/img/duskwave-app-b.webp",
      alt: "Duskwave lyrics screen with the active line highlighted",
      caption: "Synced lyrics — captured from the Android app",
    },
    {
      src: "/img/work-duskwave-site.webp",
      alt: "The Duskwave landing page with the headline Feel Every Note",
      caption: "The hand-written landing site",
    },
  ],
  links: [
    { label: "Live site", href: "https://dev9269.github.io/duskwave/" },
    { label: "GitHub", href: "https://github.com/Dev9269/duskwave" },
    {
      label: "Releases",
      href: "https://github.com/Dev9269/duskwave/releases",
    },
  ],
  next: {
    href: "/work/shining-star",
    no: "02",
    label: "Client website",
    title: "Shining Star",
  },
};

export default function Page() {
  return <CaseStudy data={data} />;
}
