import type { Metadata } from "next";
import CaseStudy, { type CaseStudyData } from "@/components/CaseStudy";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shining Star Contracting — client website case study",
  description:
    "A business website for a contracting, MEP and solar company in Saudi Arabia — services, projects, equipment and a direct enquiry path.",
  alternates: { canonical: `${SITE_URL}/work/shining-star/` },
};

const data: CaseStudyData = {
  no: "02",
  kicker: "Case study 02 — Client website",
  title: "Shining Star",
  lede: "A business website for a contracting, MEP and solar company in Saudi Arabia — services, projects, equipment and a direct enquiry path.",
  meta: [
    { label: "Client", value: "Shining Star Contracting Establishment" },
    { label: "Role", value: "Design, build, deploy" },
    { label: "Stack", value: "HTML · CSS · JavaScript" },
    { label: "Location", value: "Saudi Arabia" },
    { label: "Status", value: "Live" },
  ],
  cover: {
    src: "/img/work-shining-star.webp",
    alt: "Shining Star Contracting website hero with a tower crane background",
  },
  sections: [
    {
      no: "01",
      label: "The brief",
      title: "A contractor with no web presence.",
      body: [
        "Shining Star works across trading, contracting, manpower supply, MEP, solar, civil and interior fit-out. New clients and partners found the company only through WhatsApp and referrals — there was no single place that showed the full range of what they do.",
        "The job: a credible English-language site that a project manager or procurement lead can skim in two minutes and know exactly who to call.",
      ],
    },
    {
      no: "02",
      label: "What I built",
      title: "One clear story, a page for every service.",
      body: [
        "The site leads with a single proposition and one primary action, then opens up into the company's different verticals — so a solar enquiry and a manpower enquiry both land somewhere relevant.",
      ],
      bullets: [
        "Hero with one proposition and a clear call to action",
        "A page per service — trading, MEP, solar, civil, interior",
        "Projects, clients and equipment sections",
        "Direct call and WhatsApp actions on mobile",
        "Hand-written HTML, CSS and JavaScript — no framework",
        "Fast on a phone connection, easy to host anywhere",
      ],
    },
    {
      no: "03",
      label: "The result",
      title: "Live and in use.",
      body: [
        "The site is live and serves as the company's main web presence. It is shared directly with prospective clients and linked from proposals.",
      ],
    },
  ],
  links: [
    { label: "Live site", href: "https://dev9269.github.io/greenheavens-co-site/" },
  ],
  next: {
    href: "/work/darkforce",
    no: "03",
    label: "Open-source platform",
    title: "darkforce",
  },
};

export default function Page() {
  return <CaseStudy data={data} />;
}
