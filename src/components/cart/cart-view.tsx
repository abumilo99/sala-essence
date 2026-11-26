"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";
import { ButtonLink } from "@/components/ui/button";
import { formatNaira, ownershipLabel } from "@/lib/catalogue";

export function CartView() {
  const { items, ready, subtotalNaira, setQuantity, removeItem } = useCart();

  if (!ready) {
    return <p className="mt-10 text-sm text-muted">Loading your cart…</p>;
  }

  if (!items.length) {
    return (
      <div className="mt-10 max-w-xl rounded-sm border border-line bg-white/40 p-8">
        <p className="font-display text-3xl">Your cart is empty</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Browse the catalogue and add what you would like. Nothing is charged online. Orders
          are confirmed on WhatsApp.
        </p>
        <ButtonLink href="/shop" className="mt-6">
          Browse the shop
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
      <ul className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.slug} className="grid grid-cols-[80px_1fr] gap-4 py-5 sm:grid-cols-[104px_1fr]">
            <Link
              href={`/product/${item.slug}`}
              className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand"
              aria-label={`View ${item.name}`}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="104px"
                className="object-cover"
              />
            </Link>

            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Link
                    href={`/product/${item.slug}`}
                    className="font-display text-lg leading-tight underline-offset-4 hover:underline"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs text-muted">
                    {item.size ? `${item.size} · ` : ""}
                    {formatNaira(item.priceNaira)} each
                  </p>
                  <p className="mt-1 text-[0.625rem] uppercase tracking-[0.12em] text-muted">
                    {ownershipLabel(item)}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-semibold">
                  {formatNaira(item.priceNaira * item.quantity)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center rounded-sm border border-line bg-cream">
                  <button
                    type="button"
                    onClick={() => setQuantity(item.slug, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    aria-label={`Decrease quantity of ${item.name}`}
                    className="grid size-9 place-items-center transition-colors hover:text-black disabled:opacity-35"
                  >
                    −
                  </button>
                  <span className="w-7 text-center text-sm font-semibold" aria-live="polite">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(item.slug, item.quantity + 1)}
                    disabled={item.quantity >= 99}
                    aria-label={`Increase quantity of ${item.name}`}
                    className="grid size-9 place-items-center transition-colors hover:text-black disabled:opacity-35"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem(item.slug)}
                  className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted underline underline-offset-4 hover:text-black"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-sm border border-line bg-white/40 p-6">
        <h2 className="font-display text-2xl">Summary</h2>
        <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">Subtotal</dt>
            <dd className="font-semibold">{formatNaira(subtotalNaira)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">Delivery</dt>
            <dd className="text-right text-xs text-muted">Confirmed on WhatsApp</dd>
          </div>
        </dl>

        <ButtonLink href="/checkout" className="mt-6 w-full">
          Continue to checkout
        </ButtonLink>

        <p className="mt-4 text-xs leading-relaxed text-muted">
          No payment is taken online. Hair care prices are confirmed by the owner; perfume and
          skincare prices are references. The final total and delivery cost are agreed with
          SÀLÀ ESSENCE on WhatsApp.
        </p>
      </aside>
    </div>
  );
}
