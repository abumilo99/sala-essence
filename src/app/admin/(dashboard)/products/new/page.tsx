import type { Metadata } from "next";
import Link from "next/link";
import { ProductEditor } from "../product-editor";
import { createProductAction } from "../actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "New product",
  robots: { index: false, follow: false },
};

export default function NewProductPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/admin/products"
          className="text-xs font-semibold uppercase tracking-wide text-muted underline underline-offset-4 hover:text-black"
        >
          Back to products
        </Link>
        <h1 className="mt-4 font-display text-4xl leading-[1.05] md:text-5xl">New product</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Add the facts only. Hair care is SÀLÀ ESSENCE&apos;s own brand; perfume and skincare are
          resale and must name the original manufacturer. Perfume sizes are never shown.
        </p>
      </div>

      <ProductEditor action={createProductAction} />
    </div>
  );
}
