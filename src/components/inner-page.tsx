import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function InnerPage({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fff8f5]">
      <section className="relative isolate overflow-hidden bg-[#390a19] text-white">
        <div className="pointer-events-none absolute -right-32 top-20 h-[420px] w-[420px] rounded-full border border-white/[.07] sm:h-[580px] sm:w-[580px]" />
        <div className="pointer-events-none absolute -right-16 top-36 h-[300px] w-[300px] rounded-full border border-[#8d2948]/20 sm:h-[440px] sm:w-[440px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(233,120,50,.13),transparent_48%)]" />
        <SiteHeader />
        <div className="container-shell relative z-10 pb-16 pt-36 sm:pb-24 sm:pt-44">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#8d2948]" />
            <span className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#ead1d8]">{eyebrow}</span>
          </div>
          <h1 className="display-font mt-6 max-w-4xl text-[clamp(3.2rem,7vw,6.7rem)] leading-[.98] tracking-[-.06em]">{title}</h1>
          <p className="mt-7 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">{description}</p>
          <Link href="/menu" className="mt-8 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#ead1d8] transition-colors hover:text-white">
            Explore the menu <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 h-[3px] w-1/3 bg-[#8d2948]" />
      </section>
      {children}
      <div className="container-shell py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-[#927b82] transition-colors hover:text-[#8d2948]">
          <ArrowLeft size={13} /> Back to home
        </Link>
      </div>
      <SiteFooter />
    </main>
  );
}