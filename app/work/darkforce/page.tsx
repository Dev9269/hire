import type { Metadata } from "next";
import CaseStudy, { type CaseStudyData } from "@/components/CaseStudy";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "darkforce — threat-intelligence platform case study",
  description:
    "A dark-web and clearnet threat-intelligence platform that collects data, resolves actors and draws their relationships as a live graph.",
  alternates: { canonical: `${SITE_URL}/work/darkforce/` },
};

const data: CaseStudyData = {
  no: "03",
  kicker: "Case study 03 — Open-source platform",
  title: "darkforce",
  lede: "A dark-web and clearnet threat-intelligence platform that collects data, resolves the actors behind it and draws their relationships as a live graph.",
  meta: [
    { label: "Role", value: "Full-stack + data engineering" },
    { label: "Stack", value: "Python · FastAPI · React 19" },
    { label: "Data", value: "SQLite · Tor" },
    { label: "Year", value: "2025–26" },
    { label: "Status", value: "Open source" },
  ],
  cover: {
    src: "/img/work-darkforce.webp",
    alt: "darkforce dashboard showing an actor profile and relationship preview",
  },
  sections: [
    {
      no: "01",
      label: "The brief",
      title: "Leaks are everywhere. The links are not.",
      body: [
        "Threat intelligence is scattered across forums, paste sites and leak dumps. Understanding who is connected to what usually means hours of manual reading — and most commercial platforms hide how their conclusions are reached.",
        "darkforce was built to collect that material, attach every finding to an actor and show the connections.",
      ],
    },
    {
      no: "02",
      label: "What I built",
      title: "Collect, resolve, connect.",
      body: [
        "The platform pairs a Tor-aware collection pipeline with an entity-resolution layer. Each actor gets an evidence-backed profile, and a Cytoscape graph lets an analyst explore the network without losing their place.",
      ],
      bullets: [
        "Collectors for Tor and clearnet sources",
        "Actor entity resolution across handles, wallets and emails",
        "Evidence records attached to each actor",
        "Relationship graph that dims filtered nodes instead of reflowing",
        "Live dashboard: actors, breaches, news, cases, resources",
        "Dockerised deployment with Tor-aware collection",
      ],
    },
    {
      no: "03",
      label: "The result",
      title: "Open source.",
      body: [
        "darkforce is public on GitHub as a full-stack Python and React application. The hosted demo was previously on Railway; with the free tier gone it now runs locally with Docker.",
      ],
    },
  ],
  gallery: [
    {
      src: "/img/work-darkforce.webp",
      alt: "darkforce actor profile dashboard",
      caption: "Actor profile — identifiers, linked breaches, evidence",
    },
    {
      src: "/img/work-darkforce-graph.webp",
      alt: "darkforce relationship graph with filters",
      caption: "The relationship graph — filters dim nodes instead of reflowing",
    },
  ],
  links: [{ label: "GitHub", href: "https://github.com/Dev9269/darkforce" }],
  next: {
    href: "/work/duskwave",
    no: "01",
    label: "Product · Four platforms",
    title: "Duskwave",
  },
};

export default function Page() {
  return <CaseStudy data={data} />;
}
