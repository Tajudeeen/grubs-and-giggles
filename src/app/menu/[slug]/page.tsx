import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { MenuItemActions } from "@/components/menu-item-actions";
import { menuItems } from "@/lib/menu-items";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function generateStaticParams() {
  return menuItems.map((item) => ({ slug: item.slug }));
}

export default async function MenuItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = menuItems.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <main className="min-h-screen bg-[#fff9f1]">
      <section className="relative overflow-hidden bg-[#211c18] text-white">
        <SiteHeader />
        <div className="container-shell pb-12 pt-32 sm:pb-16 sm:pt-36">
          <Link href="/menu" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.15em] text-white/65 transition-colors hover:text-[#f4a16b]">
            <ArrowLeft size={13} /> Back to menu
          </Link>
        </div>
      </section>

      <section className="container-shell grid gap-10 py-10 pb-20 sm:py-14 md:grid-cols-2 md:items-center">
        <div className="image-zoom relative aspect-[4/3] overflow-hidden rounded-[3px] bg-[#eee2d6]">
          <Image src={item.image} alt={item.name} fill priority sizes="(max-width:768px) 100vw,50vw" className="object-cover" />
        </div>
        <div className="md:py-8">
          <span className="eyebrow">{item.category} / menu preview</span>
          <h1 className="display-font mt-5 text-5xl leading-[1.02] tracking-[-.05em] sm:text-6xl">{item.name}</h1>
          <p className="mt-6 max-w-lg text-sm leading-7 text-[#756d65]">{item.description}</p>
          <p className="mt-7 text-2xl font-extrabold tracking-tight">₦{item.price.toLocaleString("en-NG")}</p>
          <MenuItemActions item={{ slug: item.slug, name: item.name, price: item.price, image: item.image }} />
          <p className="mt-6 border-l-2 border-[#e97832] pl-4 text-[10px] leading-5 text-[#958a80]">Sample content only. Pricing, ingredients, allergens and availability are not confirmed by the business.</p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
