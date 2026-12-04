"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { readCart, writeCart, type CartItem } from "@/lib/cart";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setItems(readCart());
    setReady(true);
  }, []);

  function save(next: CartItem[]) {
    if (!writeCart(next)) {
      setError("Your browser couldn't update the cart. Check your storage settings and try again.");
      return;
    }
    setItems(next);
    setError("");
  }

  function changeQuantity(slug: string, amount: number) {
    const current = readCart();
    const next = current.map((item) =>
      item.slug === slug
        ? { ...item, quantity: Math.max(1, item.quantity + amount) }
        : item,
    );
    save(next);
  }

  function removeItem(slug: string) {
    save(readCart().filter((item) => item.slug !== slug));
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="min-h-screen bg-[#fff8f5]">
      <header className="container-shell flex h-20 items-center justify-between">
        <Link href="/" className="text-sm font-black tracking-tight">
          grubs <span className="text-[#8d2948]">&</span> giggles
        </Link>
        <Link href="/menu" className="text-xs font-bold text-[#8d2948]">
          Continue browsing
        </Link>
      </header>

      <section className="container-shell pb-24 pt-12">
        <span className="eyebrow">Your selection</span>
        <h1 className="display-font mt-4 text-5xl tracking-[-.05em] sm:text-6xl">Your cart.</h1>
        <p className="mt-3 text-sm text-[#80616a]">Take a look at what you&apos;ve picked.</p>

        {!ready ? (
          <p className="py-20 text-sm" role="status">Loading your cart…</p>
        ) : items.length === 0 ? (
          <div className="mt-12 border border-dashed border-black/15 px-6 py-16 text-center">
            <ShoppingBag className="mx-auto text-[#8d2948]" size={28} />
            <h2 className="display-font mt-5 text-3xl">Your cart is taking a breather.</h2>
            <p className="mt-2 text-sm text-[#80616a]">
              Browse the menu preview and add something you like.
            </p>
            <Link
              href="/menu"
              className="mt-7 inline-flex min-h-12 items-center rounded-full bg-[#5b1026] px-6 py-4 text-xs font-bold !text-white hover:bg-[#390a19]"
            >
              Explore menu
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
            <div className="space-y-5">
              {items.map((item) => (
                <article
                  key={item.slug}
                  className="flex min-w-0 gap-3 border-b border-black/10 pb-5 sm:gap-4"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-[#eee2d6] sm:h-28 sm:w-36">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 96px, 144px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="display-font text-lg leading-tight sm:text-xl">{item.name}</h2>
                    <p className="mt-1 text-xs font-semibold">
                      ₦{item.price.toLocaleString("en-NG")} each
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => changeQuantity(item.slug, -1)}
                        className="grid h-10 w-10 place-items-center rounded-full border border-black/10"
                      >
                        <Minus size={13} />
                      </button>
                      <span aria-live="polite" className="min-w-4 text-center text-xs">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => changeQuantity(item.slug, 1)}
                        className="grid h-10 w-10 place-items-center rounded-full border border-black/10"
                      >
                        <Plus size={13} />
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeItem(item.slug)}
                        className="ml-1 grid h-10 w-10 place-items-center rounded-full text-[#8d2948] hover:bg-[#f3e5e7]"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <span className="shrink-0 pt-1 text-right text-xs font-bold">
                    ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                  </span>
                </article>
              ))}
              {error && <p role="alert" className="text-xs text-[#8d2948]">{error}</p>}
            </div>

            <aside className="h-fit bg-[#f3e5e7] p-6">
              <h2 className="display-font text-2xl">Order summary</h2>
              <div className="mt-6 flex justify-between gap-4 text-xs">
                <span>Subtotal</span>
                <span aria-live="polite" aria-atomic="true">
                  ₦{total.toLocaleString("en-NG")}
                </span>
              </div>
              <div className="mt-3 flex justify-between gap-4 text-xs text-[#80616a]">
                <span>Delivery</span>
                <span>Calculated later</span>
              </div>
              <div className="my-5 border-t border-black/10" />
              <div className="flex justify-between gap-4 text-sm font-bold">
                <span>Estimated total</span>
                <span aria-live="polite" aria-atomic="true">
                  ₦{total.toLocaleString("en-NG")}
                </span>
              </div>
              <Link
                href="/checkout"
                className="mt-7 flex min-h-12 items-center justify-center rounded-full bg-[#5b1026] px-5 py-4 text-center text-xs font-bold !text-white hover:bg-[#390a19]"
              >
                Continue to checkout
              </Link>
              <p className="mt-4 text-[10px] leading-5 text-[#927b82]">
                Frontend preview only. No order is sent and no payment is collected.
              </p>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
