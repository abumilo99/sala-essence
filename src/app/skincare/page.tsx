import type { Metadata } from "next";
import Link from "next/link";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductGrid } from "@/components/shop/product-grid";
import { loadShopProducts } from "@/lib/catalogue-source";
import { absoluteUrl, site, whatsappLink } from "@/lib/site";
import { breadcrumbSchema, faqSchema, itemListSchema } from "@/lib/structured-data";

const faqs = [
  {
    question: "Does SÀLÀ ESSENCE make these skincare products?",
    answer:
      "No. Every skincare product here is resale stock from an external brand. SÀLÀ ESSENCE does not manufacture any of them, and each listing names the manufacturer.",
  },
  {
    question: "Why are the skincare prices marked as references?",
    answer:
      "The prices were researched from Nigerian retail listings and are not yet confirmed by the owner. The final price is confirmed on WhatsApp before you pay.",
  },
  {
    question: "Are these individual product photos?",
    answer:
      "The owner supplied range photos, and each listing uses a framing crop of its range photo. Individual product photos are pending and will replace the crops when supplied.",
  },
  {
    question: "Do you deliver skincare to Ilorin, Lagos and the rest of Nigeria?",
    answer:
      "Yes. SÀLÀ ESSENCE serves customers in Ilorin, Kwara State and Oríle Iganmu, Lagos, and delivers nationwide across Nigeria. Delivery fees and timelines are confirmed on WhatsApp.",
  },
];

export const metadata: Metadata = {
  title: "Skincare in Nigeria | Estelin, Advanced Korean Skin and Face Facts",
  description:
    "Shop skincare curated by SÀLÀ ESSENCE from Estelin, Advanced Korean Skin and Face Facts. Resale products with original branding, delivered across Nigeria, including Ilorin and Lagos.",
  keywords: [
    "skincare Nigeria",
    "skincare Lagos",
    "skincare Ilorin",
    "Estelin Nigeria",
    "Advanced Korean Skin",
    "Face Facts Nigeria",
    "SÀLÀ ESSENCE skincare",
  ],
  alternates: { canonical: "/skincare" },
  openGraph: {
    title: "Skincare in Nigeria | SÀLÀ ESSENCE",
    description:
      "Curated skincare from Estelin, Advanced Korean Skin and Face Facts, resold with original branding. Delivery across Nigeria.",
    url: "/skincare",
    images: [
      {
        url: "/products/original/skincare/skincare.jpg",
        alt: "Estelin Turmeric + Vitamin C toner, cream and serum range",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Skincare in Nigeria | SÀLÀ ESSENCE",
    description:
      "Curated skincare from Estelin, Advanced Korean Skin and Face Facts, resold with original branding.",
    images: ["/products/original/skincare/skincare.jpg"],
  },
};

export default async function SkincarePage() {
  const skincareProducts = (await loadShopProducts()).filter(
    (product) => product.category === "skincare",
  );
  const manufacturers = Array.from(
    new Set(skincareProducts.map((product) => product.manufacturer).filter(Boolean)),
  );
  const orderLink = whatsappLink("Hello SÀLÀ ESSENCE, I would like to ask about skincare.");

  return (
    <>
      <RevealObserver />
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Skincare", path: "/skincare" },
          ]),
          itemListSchema(
            skincareProducts,
            absoluteUrl("/skincare"),
            "SÀLÀ ESSENCE skincare selection",
          ),
          faqSchema(faqs),
        ]}
      />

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
              <span className="text-black">Skincare</span>
            </nav>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end">
              <div>
                <p className="eyebrow text-muted">Skincare · Curated resale</p>
                <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] md:text-6xl">
                  Skincare, curated from external brands
                </h1>
              </div>
              <div>
                <p className="max-w-md text-sm leading-relaxed text-muted">
                  SÀLÀ ESSENCE resells these skincare products. We do not make them, and each
                  listing names the manufacturer. Original branding and packaging are preserved.
                </p>
                <p className="mt-4 max-w-md border-l-2 border-brand pl-4 text-xs leading-relaxed text-muted">
                  Prices are researched references, not confirmed selling prices. The final price,
                  availability and delivery are agreed on WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="container-sala pt-14 md:pt-20">
          <h2 className="font-display text-3xl leading-tight md:text-4xl">The skincare selection</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            {skincareProducts.length} products from {manufacturers.join(", ")}. Each one keeps its
            original brand name and states clearly that it is resale stock.
          </p>

          <ProductGrid products={skincareProducts} />

          <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted">
            Resale products are not SÀLÀ ESSENCE products. Each listing uses a framing crop of the
            owner&apos;s range photo until an individual product photo is supplied. Read the pack
            for directions and ingredients.
          </p>
        </section>

        <section className="container-sala mt-16 border-t border-line pt-12 md:mt-20">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow text-muted">Ordering</p>
              <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
                Ask before you buy
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                Send a message on WhatsApp to confirm the product, the final price and delivery to
                Ilorin, Lagos or anywhere else in Nigeria.
              </p>
              {orderLink ? (
                <a
                  href={orderLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
                >
                  Ask on WhatsApp
                </a>
              ) : null}
            </div>
            <div>
              <p className="eyebrow text-muted">Quick answers</p>
              <dl className="mt-4 divide-y divide-line border-y border-line">
                {faqs.map((faq) => (
                  <div key={faq.question} className="py-5">
                    <dt className="font-medium">{faq.question}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="container-sala mt-16 border-t border-line pt-10">
          <div className="flex flex-wrap gap-4">
            <Link
              href="/hair-care"
              className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
            >
              Shop hair care
            </Link>
            <Link
              href="/perfume"
              className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
            >
              Shop perfume
            </Link>
            <Link
              href="/shop"
              className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
            >
              Shop all
            </Link>
          </div>
          <p className="mt-8 text-xs text-muted">
            {site.name} · {site.locations.join(" · ")}
          </p>
        </section>
      </div>
    </>
  );
}
