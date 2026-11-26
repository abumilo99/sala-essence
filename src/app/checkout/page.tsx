import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutForm } from "@/components/cart/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Add your delivery details and send the order to SÀLÀ ESSENCE on WhatsApp. No online payment is taken.",
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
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
            <Link href="/cart" className="underline-offset-4 hover:text-black hover:underline">
              Cart
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-black">Checkout</span>
          </nav>

          <p className="mt-8 eyebrow text-muted">Order on WhatsApp</p>
          <h1 className="mt-4 font-display text-4xl leading-[1.02] md:text-6xl">Checkout</h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
            Your order is prepared here, then opened in WhatsApp so it reaches SÀLÀ ESSENCE with
            your delivery details. Opening WhatsApp does not confirm the order. A reply from the
            brand does.
          </p>
        </div>
      </section>

      <div className="container-sala">
        <CheckoutForm />
      </div>
    </div>
  );
}
