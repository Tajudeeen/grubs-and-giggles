import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Mail, MoveUpRight, Phone } from "lucide-react";

const exploreLinks = [
  { label: "Menu", href: "/menu" },
  { label: "Catering", href: "/catering" },
  { label: "Our story", href: "/about" },
  { label: "FAQs", href: "/faq" },
];

const visitLinks = [
  { label: "Contact", href: "/contact" },
  { label: "Your cart", href: "/cart" },
  { label: "Checkout preview", href: "/checkout" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#390a19] text-white">
      <div className="pointer-events-none absolute -right-28 -top-36 h-[420px] w-[420px] rounded-full border border-white/[.06]" />
      <div className="pointer-events-none absolute -right-10 -top-16 h-[260px] w-[260px] rounded-full border border-[#8d2948]/20" />
      <div className="container-shell relative grid gap-14 py-16 sm:py-20 md:grid-cols-[1.3fr_.7fr] md:gap-12">
        <div>
          <span className="eyebrow !text-[#ead1d8]">The next good thing starts here</span>
          <h2 className="display-font mt-5 max-w-[620px] text-[clamp(2.5rem,5vw,4.3rem)] leading-[1.04] tracking-[-.05em]">Got a moment worth making delicious?</h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/55">Explore the menu preview, plan a gathering or get in touch with the Grubs & Giggles team.</p>
          <Link href="/contact" className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#fff8f5] px-6 py-4 text-[11px] font-bold !text-[#390a19] transition-all hover:-translate-y-0.5 hover:bg-[#ead1d8]">
            Contact us <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-8 md:justify-self-end md:pt-2">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-[.2em] text-white/35">Explore</span>
            <div className="mt-6 flex flex-col gap-4">
              {exploreLinks.map((link) => (
                <Link key={link.href} href={link.href} className="group flex w-fit items-center gap-2 text-xs text-white/70 transition-colors hover:text-[#ead1d8]">
                  {link.label}<MoveUpRight size={11} className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-[.2em] text-white/35">Your visit</span>
            <div className="mt-6 flex flex-col gap-4">
              {visitLinks.map((link) => (
                <Link key={link.href} href={link.href} className="group flex w-fit items-center gap-2 text-xs text-white/70 transition-colors hover:text-[#ead1d8]">
                  {link.label}<MoveUpRight size={11} className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>
          <div className="col-span-2 border-t border-white/10 pt-6">
            <span className="text-[9px] font-extrabold uppercase tracking-[.2em] text-white/35">Reach us</span>
            <div className="mt-5 flex flex-col gap-4">
              <a href="https://wa.me/2349165913158" target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-3 text-sm font-semibold text-white/80 transition-colors hover:text-[#ead1d8]">
                <Phone size={16} /> WhatsApp: +234 916 591 3158 <MoveUpRight size={12} />
              </a>
              <a href="mailto:grubsandgiggles@gmail.com" className="inline-flex w-fit items-center gap-3 text-sm font-semibold text-white/80 transition-colors hover:text-[#ead1d8]">
                <Mail size={16} /> grubsandgiggles@gmail.com <MoveUpRight size={12} />
              </a>
            </div>
            <div className="mt-7 border-t border-white/10 pt-6">
              <span className="text-[9px] font-extrabold uppercase tracking-[.2em] text-white/35">Follow Grubs & Giggles</span>
              <div className="mt-4 flex flex-wrap gap-5">
                <a href="https://www.instagram.com/grubs_andgiggles/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 transition-colors hover:text-[#ead1d8]"><Instagram size={16} /> Instagram <MoveUpRight size={11} /></a>
                <a href="https://www.facebook.com/p/Grubs-giggles-61591986261587/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 transition-colors hover:text-[#ead1d8]"><Facebook size={16} /> Facebook <MoveUpRight size={11} /></a>
              </div>
              <p className="mt-3 text-[10px] leading-5 text-white/35">Official profiles found online. TikTok profile not yet verified.</p>
            </div>
            <p className="mt-3 text-[10px] leading-5 text-white/35">Contact details sourced from public business listings. Confirm with the business before launch.</p>
          </div>
        </div>
      </div>

      <div className="container-shell flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-[10px] text-white/35 sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} Grubs & Giggles. All rights reserved.</span>
        <span className="tracking-[.08em]">Made for the moments that matter.</span>
      </div>
    </footer>
  );
}
