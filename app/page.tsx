import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import Hero from "@/components/Hero";
import Proof from "@/components/Proof";
import Services from "@/components/Services";
import WorkReel from "@/components/WorkReel";
import MoreWork from "@/components/MoreWork";
import Templates from "@/components/Templates";
import Process from "@/components/Process";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { SITE_URL, services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Jainam Maru — Freelance Android & Web Developer" },
  alternates: { canonical: `${SITE_URL}/` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Jainam Maru — Freelance Android & Web Development",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/img/og.png`,
  description:
    "Freelance developer in Vadodara, India building custom websites and Android apps. Fixed scope, fixed price.",
  email: site.email,
  priceRange: "₹₹",
  areaServed: ["India", "Saudi Arabia", "Worldwide"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vadodara",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  founder: {
    "@type": "Person",
    name: site.legalName,
    alternateName: site.alias,
    jobTitle: site.role,
    url: "https://github.com/Dev9269",
    sameAs: [site.github, site.x, site.linkedin, site.instagram],
  },
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    name: s.name,
    description: s.desc,
    priceCurrency: "INR",
    price: s.price.replace(/[₹,]/g, ""),
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteNav />
      <main>
        <Hero />
        <Proof />
        <Services />
        <WorkReel />
        <MoreWork />
        <Templates />
        <Process />
        <About />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
