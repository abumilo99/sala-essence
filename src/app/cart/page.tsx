import type { Metadata } from "next";
import Link from "next/link";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = {
  title: "Your cart",
  description:
    "Review the products in your SÀLÀ ESSENCE cart, then send the order on WhatsApp for confirmation.",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="pb-20 md:pb-28">
      <section className="border-b border-line bg-white/40 py-14 md:py-20">
        <div className="container-sala">
          <nav
            aria-label="Breadcrumb"
            className="text-[0.6875rem] uppercase tracking-[0.16em] text-muted"
          >
            <Link href="/" className="underline-offset-4 hover:text-black hover:underline">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link href="/shop" className="underline-offset-4 hover:text-black hover:underline">
              Shop
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-black">Cart</span>
          </nav>

          <p className="mt-8 eyebrow text-muted">Order on WhatsApp</p>
          <h1 className="mt-4 font-display text-4xl leading-[1.02] md:text-6xl">Your cart</h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
            Review your items, add your delivery details, then send the order straight to
            SÀLÀ ESSENCE on WhatsApp. Nothing is charged online, and a reply from the brand
            confirms the order.
          </p>
        </div>
      </section>

      <div className="container-sala">
        <CartView />
      </div>
    </div>
  );
}
