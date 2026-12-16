export const BASE_PATH =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/hire" : "");

export const SITE_URL = "https://dev9269.github.io/hire";

/** Prefix a /public path with the deploy basePath (needed for plain <img src>). */
export const asset = (path: string) =>
  `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;

export const site = {
  name: "Jainam Maru",
  legalName: "Jainam H. Maru",
  alias: "Dev9269",
  role: "Freelance Android & Web Developer",
  email: "jainammaru567000@gmail.com",
  location: "Vadodara, India",
  github: "https://github.com/Dev9269",
  x: "https://x.com/Dev9269Git",
  linkedin: "https://www.linkedin.com/in/jainam-h-maru",
  instagram: "https://www.instagram.com/jainammaru_",
  resume: "https://dev9269.github.io/portfolio/resume.html",
  portfolio: "https://dev9269.github.io/portfolio/",
  /** Optional Formspree form id (NEXT_PUBLIC_FORMSPREE_ID). Falls back to mailto. */
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "",
} as const;

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Templates", href: "/#templates" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
];

export type Service = {
  no: string;
  name: string;
  price: string;
  usd: string;
  timeline: string;
  desc: string;
  items: string[];
};

export const services: Service[] = [
  {
    no: "01",
    name: "Landing page",
    price: "₹12,000",
    usd: "≈ $150",
    timeline: "5–7 days",
    desc: "One page that makes people trust you — and gets in touch.",
    items: [
      "Custom design, no templates",
      "Mobile-first and fast (under 1s)",
      "Contact form or WhatsApp button",
      "Basic SEO + Google indexing",
      "Deployed to your domain",
    ],
  },
  {
    no: "02",
    name: "Business website",
    price: "₹30,000",
    usd: "≈ $350",
    timeline: "2–3 weeks",
    desc: "5–8 pages that present your company properly.",
    items: [
      "5–8 custom pages",
      "Content structure + copy help",
      "Services, projects, contact, map",
      "SEO setup, sitemap, analytics",
      "Optional blog or CMS",
      "Speed and mobile pass",
    ],
  },
  {
    no: "03",
    name: "Android app / MVP",
    price: "₹75,000",
    usd: "≈ $900",
    timeline: "4–6 weeks",
    desc: "From idea to a Play Store-ready Android app.",
    items: [
      "Kotlin + Jetpack Compose",
      "UI/UX design first",
      "REST or Firebase backend",
      "Play Store-ready build",
      "Source code handed over",
      "30 days of fixes included",
    ],
  },
];

export const addons = [
  { label: "Extra page", price: "₹2,500" },
  { label: "Blog / CMS", price: "+₹8,000" },
  { label: "Play Store publishing", price: "+₹4,000" },
  { label: "Care plan", price: "₹2,500/mo" },
  { label: "Hourly", price: "₹1,200 (~$15)" },
];

export const stack = [
  "Kotlin",
  "Jetpack Compose",
  "Compose Multiplatform",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "SQLite",
  "Three.js",
  "Linux",
  "Docker",
  "Figma",
];

/** Set to [] (or remove) to hide the testimonials strip until real quotes arrive. */
export const testimonials: { quote: string; name: string; role: string }[] = [];
