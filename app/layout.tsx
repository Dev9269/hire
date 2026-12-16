import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const title = "Jainam Maru — Freelance Android & Web Developer";
const description =
  "Freelance developer in Vadodara, India. Custom websites and Android apps that ship — Duskwave on four platforms, sites for clients in India and Saudi Arabia. Fixed price, fixed scope, 50% to start.";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: title,
    template: "%s — Jainam Maru",
  },
  description,
  keywords: [
    "freelance web developer India",
    "freelance Android developer",
    "Kotlin developer",
    "website designer Vadodara",
    "Next.js developer",
    "Jetpack Compose",
    "hire developer India",
    "Jainam Maru",
  ],
  authors: [{ name: "Jainam H. Maru", url: "https://github.com/Dev9269" }],
  creator: "Jainam H. Maru",
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: "Jainam Maru",
    title,
    description:
      "Custom websites and Android apps that actually ship. Fixed scope, fixed price, direct with the developer.",
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/img/og.png`,
        width: 1200,
        height: 630,
        alt: "Jainam Maru — freelance Android and web developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Custom websites and Android apps that actually ship. Fixed scope, fixed price, direct with the developer.",
    images: [`${SITE_URL}/img/og.png`],
    creator: "@Dev9269Git",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f1e8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen antialiased">
        {children}
        <div aria-hidden className="noise" />
      </body>
    </html>
  );
}
