"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, ShoppingBag, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { InnerPage } from "@/components/inner-page";
import { menuItems } from "@/lib/menu-items";

const categories = ["All", "Main Dishes", "Signature Rice", "Signature Sauces", "Pastas"];

export default function MenuPage() {
  const [active, setActive] = useState("All");
  const shown = useMemo(() => active === "All" ? menuItems : menuItems.filter((item) => item.category === active), [active]);

  return (
    <InnerPage
      eyebrow="Straight from our menu"
      title="Good food. Big flavour."
      description="Explore the dishes and prices featured on the Grubs & Giggles menu."
    >
      <section className="container-shell py-14 sm:py-20">
        <div className="mb-9 flex flex-col gap-5 border-b border-[#5b1026]/15 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Find your favourite</span>
            <h2 className="display-font mt-3 text-3xl tracking-[-.04em] sm:text-4xl">What is calling your name?</h2>
            <p className="mt-2 text-xs leading-6 text-[#76515c]">23 menu items across four categories.</p>
          </div>
          <Link href="/cart" className="inline-flex w-fit items-center gap-2 rounded-full border border-[#5b1026]/20 bg-[#fff9e9] px-5 py-3 text-xs font-bold text-[#5b1026] transition-colors hover:bg-[#ffdc36]">
            <ShoppingBag size={15} /> View cart <ArrowUpRight size={13} />
          </Link>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex max-w-full gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter menu by category">
            {categories.map((category) => (
              <button key={category} type="button" onClick={() => setActive(category)} aria-pressed={active === category}
                className={`shrink-0 rounded-full px-5 py-3 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2b51b] ${active === category ? "bg-[#5b1026] text-[#fff9e9] shadow-md" : "bg-[#f9e7a7] text-[#5b1026] hover:bg-[#ffdc36]"}`}>
                {category}
              </button>
            ))}
          </div>
          <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[.15em] text-[#8b6871]">{shown.length} {shown.length === 1 ? "item" : "items"}</span>
        </div>

        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item, index) => (
            <motion.div key={item.slug} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.05 }}>
              <Link href={`/menu/${item.slug}`} className="group block focus-visible:outline-none">
                <article className="h-full overflow-hidden rounded-[4px] border border-[#5b1026]/10 bg-[#fff9e9] transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#f5d66a]">
                    <img src={item.image} alt={item.name} loading={index < 3 ? "eager" : "lazy"} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded-full bg-[#ffdc36] px-3 py-2 text-[9px] font-extrabold uppercase tracking-[.12em] text-[#5b1026]">{item.category}</span>
                    <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-[#5b1026] text-[#ffdc36] shadow-lg transition-all group-hover:rotate-45 group-hover:bg-[#f2b51b] group-hover:text-[#5b1026]"><ArrowUpRight size={17} /></span>
                  </div>
                  <div className="flex items-start justify-between gap-4 px-5 py-5">
                    <div><h3 className="display-font text-[23px] leading-tight tracking-[-.035em] text-[#5b1026]">{item.name}</h3><p className="mt-2 line-clamp-2 text-[11px] leading-5 text-[#76515c]">{item.description}</p></div>
                    <span className="shrink-0 pt-1 text-xs font-extrabold text-[#8e1c3d]">₦{item.price.toLocaleString("en-NG")}</span>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border border-[#e3c55d] bg-[#fff3c2] p-6 sm:flex-row sm:items-center sm:p-7">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#5b1026] text-[#ffdc36]"><Sparkles size={18} /></span>
          <div><p className="text-xs font-bold text-[#5b1026]">A note about this preview</p><p className="mt-1 max-w-3xl text-[11px] leading-6 text-[#76515c]">Names and prices are transcribed from the menu image supplied for this concept. Please confirm current prices, availability, portions and dish details with Grubs & Giggles before accepting real orders. Food photos are illustrative and may not show the exact dishes.</p></div>
        </div>
      </section>
    </InnerPage>
  );
}
