import type { Metadata } from "next";
import Link from "next/link";
import { CatalogueBrowser } from "@/components/shop/catalogue-browser";
import { categories, type CategorySlug } from "@/lib/catalogue";
import { loadShopProducts } from "@/lib/catalogue-source";

export const metadata: Metadata = {
  title: "Shop the catalogue",
  description:
    "Browse SÀLÀ ESSENCE hair care, made in our own line, alongside curated perfume and skincare. Every order and final price is confirmed on WhatsApp.",
  keywords: [
    "SÀLÀ ESSENCE shop",
    "hair care Nigeria",
    "perfume Nigeria",
    "skincare Nigeria",
    "buy hair products Nigeria",
  ],
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "Shop the catalogue | SÀLÀ ESSENCE",
    description:
      "Hair care made by SÀLÀ ESSENCE, plus curated perfume and skincare. Orders are confirmed on WhatsApp.",
    url: "/shop",
  },
};

function parseCategory(value: string | undefined): CategorySlug | undefined {
  return categories.find((category) => category.slug === value)?.slug;
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initialCategory = parseCategory(category);
  const active = categories.find((item) => item.slug === initialCategory);
  const products = await loadShopProducts();

  return (
    <div className="pb-20 md:pb-28">
      <section className="border-b border-line bg-white/40 py-14 md:py-20">
        <div className="container-sala">
          <nav aria-label="Breadcrumb" className="text-[0.6875rem] uppercase tracking-[0.16em] text-muted">
            <Link href="/" className="underline-offset-4 hover:text-black hover:underline">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-black">Shop</span>
          </nav>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="eyebrow text-muted">
                {active ? active.label : "Catalogue"}
              </p>
              <h1 className="mt-4 max-w-2xl font-display text-4xl leading-[1.02] md:text-6xl">
                {active ? active.label : "Everything we carry, labelled clearly"}
              </h1>
            </div>
            <div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                {active
                  ? active.copy
                  : "Our own hair care line, plus perfume and skincare curated from external brands. Each product states whether SÀLÀ ESSENCE makes it or resells it."}
              </p>
              <p className="mt-4 max-w-md border-l-2 border-brand pl-4 text-xs leading-relaxed text-muted">
                Hair care prices are confirmed by the owner. Perfume and skincare prices are
                researched references; the final price and availability are confirmed on
                WhatsApp before an order is agreed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-sala">
        <noscript>
          <p className="mt-6 rounded-sm border border-line bg-white/50 p-4 text-sm text-muted">
            Search, filters and sorting need JavaScript. Every published product is listed below
            and each card opens its product page.
          </p>
        </noscript>

        <CatalogueBrowser products={products} initialCategory={initialCategory ?? "all"} />

        <div className="mt-16 border-t border-line pt-8">
          <p className="max-w-2xl text-xs leading-relaxed text-muted">
            Hair care is made by SÀLÀ ESSENCE. Perfume and skincare are resold with their original
            manufacturer branding and are not SÀLÀ ESSENCE products. Perfume and skincare prices
            are references; the final price is confirmed on WhatsApp.
          </p>
        </div>
      </div>
    </div>
  );
}
