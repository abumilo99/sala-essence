"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart, type CartItem } from "@/components/cart/cart-provider";

type AddToCartProps = {
  product: Omit<CartItem, "quantity">;
  soldOut?: boolean;
  maxQuantity?: number;
};

export function AddToCart({ product, soldOut = false, maxQuantity }: AddToCartProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const limit = Math.max(1, Math.min(99, Math.floor(maxQuantity ?? 99)));

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    setQuantity((value) => Math.min(value, limit));
  }, [limit]);

  function handleAdd() {
    if (soldOut) return;
    addItem(product, quantity);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 4000);
  }

  return (
    <div>
      <div className="flex flex-wrap items-stretch gap-2">
        <div className="flex items-center rounded-lg border border-line bg-cream">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            disabled={soldOut || quantity <= 1}
            aria-label="Decrease quantity"
            className="grid size-11 place-items-center text-lg transition-colors hover:text-black disabled:opacity-35"
          >
            −
          </button>
          <span className="w-8 text-center text-sm font-semibold" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.min(limit, value + 1))}
            disabled={soldOut || quantity >= limit}
            aria-label="Increase quantity"
            className="grid size-11 place-items-center text-lg transition-colors hover:text-black disabled:opacity-35"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={soldOut}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-sm bg-black px-6 text-xs font-semibold uppercase tracking-wide text-cream transition-colors duration-300 hover:bg-brand hover:text-black disabled:cursor-not-allowed disabled:bg-black/40 disabled:hover:bg-black/40 disabled:hover:text-cream sm:flex-none"
        >
          {soldOut ? "Sold out" : "Add to cart"}
        </button>
      </div>

      <p className="mt-2 min-h-5 text-xs text-muted" aria-live="polite">
        {soldOut ? (
          "This product is sold out. Message us on WhatsApp to ask when it returns."
        ) : added ? (
          <>
            Added to cart.{" "}
            <Link href="/cart" className="font-semibold underline underline-offset-4">
              View cart
            </Link>
          </>
        ) : maxQuantity !== undefined && maxQuantity > 0 && limit <= 5 ? (
          `Only ${limit} left in stock.`
        ) : null}
      </p>
    </div>
  );
}
