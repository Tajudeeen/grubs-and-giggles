"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Catering", href: "/catering" },
  { label: "Our story", href: "/about" },
  { label: "FAQs", href: "/faq" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="container-shell flex h-[88px] items-center justify-between border-b border-white/20 text-white backdrop-blur-[2px]">
        <Link href="/" aria-label="Grubs and Giggles home" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#fff8f5] text-[17px] font-black text-[#5b1026] transition-transform group-hover:rotate-[-9deg]">g.</span>
          <span className="leading-none">
            <span className="block text-[15px] font-extrabold tracking-[-.05em] text-[#fff8e7]">grubs <span className="font-normal text-[#ead1d8]">&</span> giggles</span>
            <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[.25em] text-white/70">food • moments • joy</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href} className={`relative py-2 text-[11px] font-semibold transition-colors hover:text-[#ead1d8] ${pathname === link.href ? "text-[#ead1d8] after:absolute after:inset-x-0 after:-bottom-[2px] after:h-px after:bg-[#ead1d8]" : "text-white/75"}`}>{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/cart" aria-label="Open cart" className="grid h-10 w-10 place-items-center rounded-full border border-white/35 bg-white/[.05] transition-all hover:border-[#ead1d8] hover:bg-white/10"><ShoppingBag size={16} /></Link>
          <Link href="/contact" aria-label="Contact Grubs and Giggles" className="hidden min-h-12 min-w-[148px] items-center justify-center gap-2 rounded-full bg-[#fff8f5] px-6 py-3 text-[11px] font-extrabold uppercase tracking-[.08em] !text-[#390a19] shadow-[0_4px_18px_rgba(0,0,0,.18)] transition-all hover:-translate-y-0.5 hover:bg-[#ead1d8] hover:!text-[#390a19] lg:inline-flex"><span className="whitespace-nowrap">Contact us</span><ArrowUpRight size={14} aria-hidden="true" /></Link>
          <button type="button" onClick={() => setOpen((value) => !value)} className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/[.04] transition-colors hover:border-[#ead1d8] lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && <motion.nav id="mobile-navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute inset-x-0 top-[88px] border-b border-white/10 bg-[#390a19] px-6 py-5 lg:hidden" aria-label="Mobile navigation">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`block border-b border-white/10 py-4 text-sm transition-colors hover:text-[#ead1d8] ${pathname === link.href ? "text-[#ead1d8]" : "text-white/85"}`}>{link.label}</Link>)}
          <Link href="/contact" onClick={() => setOpen(false)} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#ead1d8]">Start a conversation <ArrowUpRight size={16} /></Link>
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}
