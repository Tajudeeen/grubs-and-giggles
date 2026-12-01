"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { readCart, writeCart, type CartItem } from "@/lib/cart";

type Item = Omit<CartItem, "quantity">;

export function MenuItemActions({ item }: { item: Item }) {
  const [count, setCount] = useState(1);
  const [error, setError] = useState("");
  const router = useRouter();

  function add() {
    const current = readCart();
    const existing = current.find((entry) => entry.slug === item.slug);
    const next = existing
      ? current.map((entry) =>
          entry.slug === item.slug
            ? { ...entry, quantity: entry.quantity + count }
            : entry,
        )
      : [...current, { ...item, quantity: count }];

    if (!writeCart(next)) {
      setError("Your browser couldn't save the cart. Check your storage settings and try again.");
      return;
    }

    setError("");
    router.push("/cart");
  }

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex min-h-12 items-center gap-4 rounded-full border border-black/10 px-4 py-2">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setCount((value) => Math.max(1, value - 1))}
            className="grid h-8 w-8 place-items-center rounded-full hover:bg-black/5"
          >
            <Minus size={14} />
          </button>
          <span aria-live="polite" className="min-w-4 text-center text-xs font-bold">
            {count}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setCount((value) => value + 1)}
            className="grid h-8 w-8 place-items-center rounded-full hover:bg-black/5"
          >
            <Plus size={14} />
          </button>
        </div>
        <button
          type="button"
          onClick={add}
          className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#e97832] px-6 py-4 text-xs font-bold text-white transition hover:bg-[#cf6225]"
        >
          <ShoppingBag size={15} /> Add to cart
        </button>
      </div>
      {error && <p role="alert" className="mt-3 text-xs text-[#a34e32]">{error}</p>}
    </div>
  );
}
