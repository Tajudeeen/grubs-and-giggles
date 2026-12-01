"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, ShoppingBag, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { InnerPage } from "@/components/inner-page";
import { menuItems } from "@/lib/menu-items";

const categories = ["All", "Brunch", "Mains", "Sides", "Desserts", "Drinks"];

export default function MenuPage() {
  const [active, setActive] = useState("All");
  const shown = useMemo(() => active === "All" ? menuItems : menuItems.filter((item) => item.category === active), [active]);

  return (
    <InnerPage
      eyebrow="The menu preview"
      title="Find your next favourite."
      description="Explore the menu experience we're building. The dishes and prices below are illustrative placeholders for layout testing, not confirmed Grubs & Giggles offerings."
    >
      <section className="container-shell py-14 sm:py-20">
        <div className="mb-9 flex flex-col gap-5 border-b border-black/10 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">A taste of what’s possible</span>
            <h2 className="display-font mt-3 text-3xl tracking-[-.04em] sm:text-4xl">Made to make you hungry.</h2>
            <p className="mt-2 text-xs leading-6 text-[#756d65]">15 sample dishes across five categories. Final menu and prices will be confirmed with the business.</p>
          </div>
          <Link href="/cart" className="inline-flex w-fit items-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 py-3 text-xs font-bold transition-colors hover:border-[#e97832] hover:bg-white">
            <ShoppingBag size={15} /> View cart <ArrowUpRight size={13} />
          </Link>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex max-w-full gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter menu by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={active === category}
                className={`shrink-0 rounded-full px-5 py-3 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e97832] ${active === category ? "bg-[#211c18] text-white shadow-[0_5px_16px_rgba(33,28,24,.13)]" : "bg-[#f1e8de] text-[#6e6258] hover:bg-[#e8d8c9]"}`}
              >
                {category}
              </button>
            ))}
          </div>
          <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[.15em] text-[#958a80]">{shown.length} {shown.length === 1 ? "item" : "items"}</span>
        </div>

        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item, index) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.12 }}
              transition={{ duration: 0.55, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
            <Link href={`/menu/${item.slug}`} className="group block focus-visible:outline-none">
              <article className="h-full">
                <div className="image-zoom relative aspect-[4/3] overflow-hidden rounded-[3px] bg-[#eee2d6]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    priority={index < 3}
                    sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#fff9f1]/95 px-3 py-2 text-[9px] font-extrabold uppercase tracking-[.15em]">{item.category}</span>
                  <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-[#e97832] text-white shadow-lg transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#211c18]">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-black/10 py-5 transition-colors group-hover:border-[#e97832]/60">
                  <div>
                    <h3 className="display-font text-[25px] leading-tight tracking-[-.035em]">{item.name}</h3>
                    <p className="mt-2 line-clamp-2 text-[11px] leading-5 text-[#8a7f75]">{item.description}</p>
                  </div>
                  <span className="shrink-0 pt-1 text-xs font-extrabold">₦{item.price.toLocaleString("en-NG")}</span>
                </div>
              </article>
            </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border border-[#e9d8c8] bg-[#f7eee5] p-6 sm:flex-row sm:items-center sm:p-7">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e97832] text-white"><Sparkles size={18} /></span>
          <div>
            <p className="text-xs font-bold">A quick note about this preview</p>
            <p className="mt-1 max-w-3xl text-[11px] leading-6 text-[#756d65]">All 15 dishes, descriptions, images and prices are illustrative examples for this preview. The business must approve or replace them before the site accepts real orders.</p>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}