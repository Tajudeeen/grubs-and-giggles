"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clearCart, readCart, type CartItem } from "@/lib/cart";

export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setItems(readCart());
  }, []);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearCart();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#fff8f5] px-6 text-center">
        <div>
          <span className="eyebrow">Preview complete</span>
          <h1 className="display-font mt-5 text-5xl">You&apos;re all set.</h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#80616a]">
            This checkout is a frontend demonstration. No order was placed and no payment was taken.
          </p>
          <Link
            href="/menu"
            className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#5b1026] px-6 py-4 text-xs font-bold !text-white hover:bg-[#390a19]"
          >
            Back to menu
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fff8f5]">
      <header className="container-shell flex h-20 items-center justify-between">
        <Link href="/" className="text-sm font-black">
          grubs <span className="text-[#8d2948]">&</span> giggles
        </Link>
        <Link href="/cart" className="text-xs font-bold text-[#8d2948]">
          ← Back to cart
        </Link>
      </header>

      <section className="container-shell grid gap-10 pb-24 pt-10 lg:grid-cols-[1fr_360px]">
        <div>
          <span className="eyebrow">Almost there</span>
          <h1 className="display-font mt-4 text-5xl">Checkout.</h1>
          <p className="mt-3 text-sm text-[#80616a]">
            Enter sample details to preview the checkout experience.
          </p>

          {items.length === 0 ? (
            <div className="mt-8 bg-[#f3e5e7] p-6 text-sm">
              Your cart is empty.{" "}
              <Link href="/menu" className="font-bold text-[#8d2948]">
                Browse the menu
              </Link>
              .
            </div>
          ) : (
            <form onSubmit={submit} className="mt-8 space-y-5">
              <label className="block text-xs font-semibold">
                Full name
                <input required autoComplete="name" className="form-field mt-2" placeholder="Your name" />
              </label>
              <label className="block text-xs font-semibold">
                Email address
                <input
                  required
                  type="email"
                  autoComplete="email"
                  className="form-field mt-2"
                  placeholder="you@example.com"
                />
              </label>
              <label className="block text-xs font-semibold">
                Phone number
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  className="form-field mt-2"
                  placeholder="Your phone number"
                />
              </label>
              <label className="block text-xs font-semibold">
                Delivery address
                <textarea
                  required
                  autoComplete="street-address"
                  rows={3}
                  className="form-field mt-2"
                  placeholder="Where should it go?"
                />
              </label>
              <label className="block text-xs font-semibold">
                Additional notes
                <textarea rows={3} className="form-field mt-2" placeholder="Anything else we should know?" />
              </label>
              <button
                type="submit"
                className="min-h-12 rounded-full bg-[#5b1026] px-7 py-4 text-xs font-bold !text-white hover:bg-[#390a19]"
              >
                Preview checkout
              </button>
              <p className="text-[10px] leading-5 text-[#958a80]">
                Demo only. Do not enter sensitive personal or payment information. This form does not send data anywhere.
              </p>
            </form>
          )}
        </div>

        <aside className="h-fit bg-[#f3e5e7] p-6">
          <h2 className="display-font text-2xl">Your order</h2>
          {items.map((item) => (
            <div key={item.slug} className="mt-4 flex justify-between gap-4 text-xs">
              <span className="min-w-0">{item.quantity} × {item.name}</span>
              <span className="shrink-0">₦{(item.price * item.quantity).toLocaleString("en-NG")}</span>
            </div>
          ))}
          <div className="my-5 border-t border-black/10" />
          <div className="flex justify-between gap-4 text-sm font-bold">
            <span>Total</span>
            <span>₦{total.toLocaleString("en-NG")}</span>
          </div>
        </aside>
      </section>
    </main>
  );
}
