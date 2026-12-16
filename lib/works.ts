export type Work = {
  slug: string;
  title: string;
  tag: string;
  year: string;
  blurb: string;
  image: string;
  alt: string;
  stack: string[];
  live?: string;
  repo?: string;
  caseStudy?: string;
};

export const featured: Work = {
  slug: "duskwave",
  title: "Duskwave",
  tag: "Featured · Product",
  year: "2026",
  blurb:
    "A cinematic music player for Android, Windows, Linux and macOS — synced lyrics, Listen Together rooms and an on-device Automix, all from one Kotlin codebase.",
  image: "/img/duskwave-app-a.webp",
  alt: "Duskwave now-playing screen with synced lyrics, captured from the Android app",
  stack: ["Kotlin", "Compose Multiplatform", "Media3", "ONNX"],
  live: "https://dev9269.github.io/duskwave/",
  repo: "https://github.com/Dev9269/duskwave",
  caseStudy: "/work/duskwave",
};

export const works: Work[] = [
  {
    slug: "shining-star",
    title: "Shining Star",
    tag: "Client · Website",
    year: "2026",
    blurb:
      "Business site for a contracting, MEP and solar company in Saudi Arabia — services, projects, equipment and an enquiry path.",
    image: "/img/work-shining-star.webp",
    alt: "Shining Star Contracting website hero with a tower crane background",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://dev9269.github.io/greenheavens-co-site/",
    caseStudy: "/work/shining-star",
  },
  {
    slug: "darkforce",
    title: "darkforce",
    tag: "Open source · Platform",
    year: "2026",
    blurb:
      "Threat-intelligence platform that collects across Tor and clearnet, resolves actors and draws their relationships as a live graph.",
    image: "/img/work-darkforce.webp",
    alt: "darkforce dashboard showing actor profile and relationship preview",
    stack: ["Python", "FastAPI", "React", "Cytoscape.js", "SQLite"],
    repo: "https://github.com/Dev9269/darkforce",
    caseStudy: "/work/darkforce",
  },
  {
    slug: "duskwave-site",
    title: "Duskwave site",
    tag: "Website · Landing page",
    year: "2026",
    blurb:
      "Hand-written landing site for Duskwave — no framework, no build step, loads fast and feels like the app.",
    image: "/img/work-duskwave-site.webp",
    alt: "Duskwave landing page with the headline Feel Every Note",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://dev9269.github.io/duskwave/",
  },
];

export const moreRepos = [
  {
    name: "eduOS",
    desc: "Unified OS for learning, secure exams, cybersecurity training and campus admin.",
    href: "https://github.com/Dev9269/eduos",
  },
  {
    name: "AEGIS NEXUS AI",
    desc: "Security operations command centre — FastAPI + React.",
    href: "https://github.com/Dev9269/aegis-nexus-ai",
  },
  {
    name: "ssh-honeypot",
    desc: "AI-driven SSH deception that maps attacker behaviour to MITRE ATT&CK.",
    href: "https://github.com/Dev9269/ssh-honeypot",
  },
  {
    name: "malware-detector",
    desc: "PE malware detection with YARA rules and a Random Forest model.",
    href: "https://github.com/Dev9269/malware-detector",
  },
  {
    name: "password-cracker-toolkit",
    desc: "Mask, rule, combinator and session-based cracking suite.",
    href: "https://github.com/Dev9269/password-cracker-toolkit",
  },
  {
    name: "zero-trust-lab",
    desc: "CISA ZTMM 2.0 reference lab — nginx, OPA, oauth2-proxy, WireGuard.",
    href: "https://github.com/Dev9269/zero-trust-lab",
  },
];

export const templates = [
  {
    slug: "launch",
    name: "Launch",
    desc: "Product one-pager for a SaaS or app launch — hero, features, pricing, CTA.",
    price: "₹12,000",
    href: "/templates/launch",
    image: "/img/tpl-launch.webp",
    alt: "Launch template preview — bold headline with an invoice card mockup",
  },
  {
    slug: "local-business",
    name: "Local business",
    desc: "Restaurant, clinic, coach or shop — menu or services, hours, location, WhatsApp.",
    price: "₹12,000",
    href: "/templates/local-business",
    image: "/img/tpl-local-business.webp",
    alt: "Local business template preview — Saffron House restaurant hero",
  },
  {
    slug: "portfolio",
    name: "Portfolio",
    desc: "Personal site for a designer, developer or freelancer — work, about, contact.",
    price: "₹12,000",
    href: "/templates/portfolio",
    image: "/img/tpl-portfolio.webp",
    alt: "Portfolio template preview — editorial personal site",
  },
];
