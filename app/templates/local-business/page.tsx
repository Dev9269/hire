import type { Metadata } from "next";
import TemplateBar from "@/components/TemplateBar";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Local business — website template",
  description:
    "A warm one-page template for a restaurant, clinic, coach or shop — menu or services, hours, location, WhatsApp. Customised for your business in the Landing page package.",
  alternates: { canonical: `${SITE_URL}/templates/local-business/` },
};

const menu = [
  { name: "Undhiyu", note: "winter vegetables, slow-cooked", price: "₹320" },
  { name: "Saffron Pulao", note: "basmati, saffron, fried onion", price: "₹280" },
  { name: "Handvo", note: "crisp lentil cake, sesame", price: "₹220" },
  { name: "Dal Dhokli", note: "the Sunday classic", price: "₹240" },
  { name: "Shrikhand", note: "hung curd, cardamom", price: "₹160" },
  { name: "Masala Chai", note: "ginger, clove, boiled hard", price: "₹60" },
];

export default function LocalBusinessTemplate() {
  return (
    <div className="min-h-screen bg-[#F4ECDD] text-[#1B1A17]">
      <TemplateBar name="Local business" />

      <div className="bg-[#12382A] text-[#F4ECDD]">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <span className="font-display text-2xl leading-none">
            Saffron House
          </span>
          <nav className="hidden gap-8 text-sm text-[#F4ECDD]/70 md:flex">
            <span>Menu</span>
            <span>Hours</span>
            <span>Find us</span>
          </nav>
          <span className="rounded-full bg-[#D9A441] px-5 py-2.5 text-[13px] font-medium text-[#1B1A17]">
            Book a table
          </span>
        </header>

        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-10 md:grid-cols-[1.1fr_0.9fr] md:pb-28 md:pt-16">
          <div>
            <span className="text-xs uppercase tracking-[0.24em] text-[#D9A441]">
              A kitchen in Vadodara
            </span>
            <h1 className="mt-5 font-display text-[clamp(3.6rem,9vw,8rem)] leading-[0.88] tracking-[-0.01em]">
              Saffron
              <br />
              House.
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-[#F4ECDD]/70">
              Gujarati home cooking, served the way it should be — unhurried,
              generous and a little bit smoky.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <span className="rounded-full bg-[#D9A441] px-6 py-3.5 text-sm font-medium text-[#1B1A17]">
                Book a table
              </span>
              <span className="rounded-full border border-[#F4ECDD]/30 px-6 py-3.5 text-sm font-medium">
                See the menu
              </span>
            </div>
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-[#D9A441]/35" />
            <div className="absolute inset-[9%] rounded-full border border-[#D9A441]/50" />
            <div className="absolute inset-[18%] rounded-full bg-[#0d2c21]" />
            <div className="absolute inset-[22%] rounded-full border border-[#D9A441]/25" />
            <div className="relative text-center">
              <div className="font-display text-[7rem] leading-none text-[#D9A441]">
                S
              </div>
              <div className="mt-2 text-[10px] uppercase tracking-[0.34em] text-[#F4ECDD]/50">
                Est. Vadodara
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex items-end justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.24em] text-[#8a6a2a]">
              From the kitchen
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] leading-none">
              Tonight&apos;s menu.
            </h2>
          </div>
          <span className="hidden text-sm text-[#1B1A17]/50 md:block">
           Seasonal · changes weekly
          </span>
        </div>

        <div className="mt-12 grid gap-x-16 gap-y-0 md:grid-cols-2">
          {menu.map((m) => (
            <div
              key={m.name}
              className="flex items-baseline gap-3 border-b border-[#1B1A17]/12 py-5"
            >
              <div className="min-w-0">
                <div className="font-display text-2xl leading-none">{m.name}</div>
                <div className="mt-1.5 text-[13px] text-[#1B1A17]/50">
                  {m.note}
                </div>
              </div>
              <div className="mx-1 h-px flex-1 border-b border-dotted border-[#1B1A17]/25" />
              <div className="font-display text-2xl leading-none">{m.price}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[#1B1A17]/10 bg-[#EDE2CE]">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-[#8a6a2a]">
              Hours
            </div>
            <p className="mt-3 text-lg leading-relaxed">
              Tuesday – Sunday
              <br />
              11:00 – 23:00
            </p>
            <p className="mt-2 text-sm text-[#1B1A17]/50">Closed on Mondays</p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-[#8a6a2a]">
              Find us
            </div>
            <p className="mt-3 text-lg leading-relaxed">
              Sayaji Gunj
              <br />
              Vadodara, Gujarat
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-[#8a6a2a]">
              Reserve
            </div>
            <p className="mt-3 text-lg leading-relaxed">
              WhatsApp us a time
              <br />
              and how many seats.
            </p>
            <span className="mt-4 inline-block rounded-full bg-[#12382A] px-5 py-2.5 text-[13px] font-medium text-[#F4ECDD]">
              Message on WhatsApp
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
        <h2 className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">
          Hungry yet?
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[#1B1A17]/60">
          Walk in, or message us and we&apos;ll keep a table warm.
        </p>
        <span className="mt-8 inline-block rounded-full bg-[#D9A441] px-7 py-4 text-sm font-medium text-[#1B1A17]">
          Book a table →
        </span>
      </section>

      <footer className="border-t border-[#1B1A17]/10 px-6 py-8 text-center text-xs text-[#1B1A17]/40">
        Saffron House is a demo business for the Local business template ·
        Customised by Jainam Maru
      </footer>
    </div>
  );
}
