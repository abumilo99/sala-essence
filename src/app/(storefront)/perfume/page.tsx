import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductGrid } from "@/components/shop/product-grid";
import { loadShopProducts } from "@/lib/catalogue-source";
import { absoluteUrl, waLinkFor } from "@/lib/site";
import { loadSiteContent } from "@/lib/site-content";
import { normaliseWhatsApp } from "@/lib/site-content-types";
import { publicStorageUrl } from "@/lib/image-url";
import { breadcrumbSchema, faqSchema, itemListSchema } from "@/lib/structured-data";

const faqs = [
  {
    question: "Does SÀLÀ ESSENCE make these perfumes?",
    answer:
      "No. The perfumes are resale products from external perfume houses. SÀLÀ ESSENCE does not manufacture them, and each listing names the manufacturer. Original branding and packaging are preserved.",
  },
  {
    question: "Why are the perfume prices marked as references?",
    answer:
      "Nigerian retail prices for perfume vary between sellers. The figures shown are researched references, not owner-confirmed selling prices. The final price is confirmed on WhatsApp before you pay.",
  },
  {
    question: "Do you deliver perfume to Ilorin, Lagos and the rest of Nigeria?",
    answer:
      "Yes. SÀLÀ ESSENCE serves customers in Ilorin, Kwara State and Oríle Iganmu, Lagos, and delivers nationwide across Nigeria. Delivery fees and timelines are confirmed on WhatsApp.",
  },
];

export const metadata: Metadata = {
  title: "Perfume in Nigeria | Curated Fragrances",
  description:
    "Shop perfume curated by SÀLÀ ESSENCE from external perfume houses, including Qaed Al Fursan Unlimited, Fakhar and Bade'e Al Oud Sublime. Resale products with original branding. Delivery across Nigeria, including Ilorin and Lagos.",
  keywords: [
    "perfume Nigeria",
    "perfume Lagos",
    "perfume Ilorin",
    "Lattafa Nigeria",
    "Qaed Al Fursan Unlimited",
    "Fakhar perfume",
    "Bade'e Al Oud Sublime",
    "SÀLÀ ESSENCE perfume",
  ],
  alternates: { canonical: "/perfume" },
  openGraph: {
    title: "Perfume in Nigeria | SÀLÀ ESSENCE",
    description:
      "Curated perfume from external houses, resold with original branding. Delivery across Nigeria.",
    url: "/perfume",
    images: [
      {
        url: "/products/original/perfume/IMG-20261119-WA0057.jpg",
        alt: "A Lattafa Fakhar perfume bottle and its gold box",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perfume in Nigeria | SÀLÀ ESSENCE",
    description:
      "Curated perfume from external houses, resold with original branding. Delivery across Nigeria.",
    images: ["/products/original/perfume/IMG-20261119-WA0057.jpg"],
  },
};

export default async function PerfumePage() {
  const [allProducts, content] = await Promise.all([loadShopProducts(), loadSiteContent()]);
  const perfumeProducts = allProducts.filter((product) => product.category === "perfume");
  const categoryContent = content.categories.perfume;
  const orderLink = waLinkFor(
    normaliseWhatsApp(content.contact.whatsapp),
    "Hello SÀLÀ ESSENCE, I would like to ask about a perfume.",
  );

  return (
    <>
      <RevealObserver />
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Perfume", path: "/perfume" },
          ]),
          itemListSchema(perfumeProducts, absoluteUrl("/perfume"), "SÀLÀ ESSENCE perfume selection"),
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
              <span className="text-black">Perfume</span>
            </nav>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end">
              <div>
                <p className="eyebrow text-muted">{categoryContent.eyebrow}</p>
                <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] md:text-6xl">
                  {categoryContent.title}
                </h1>
              </div>
              <div>
                <p className="max-w-md text-sm leading-relaxed text-muted">
                  {categoryContent.intro}
                </p>
                <p className="mt-4 max-w-md border-l-2 border-brand pl-4 text-xs leading-relaxed text-muted">
                  {categoryContent.note}
                </p>
              </div>
            </div>

            {categoryContent.image ? (
              <div className="relative mt-10 aspect-[16/7] overflow-hidden rounded-2xl bg-sand">
                <Image
                  src={publicStorageUrl(categoryContent.image, "site-images")}
                  alt={categoryContent.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 1100px, 92vw"
                  className="object-cover"
                />
              </div>
            ) : null}
          </div>
        </section>

        <section className="container-sala pt-14 md:pt-20">
          <h2 className="font-display text-3xl leading-tight md:text-4xl">The perfume selection</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            A small, changing selection sourced from external perfume houses. If a product is not
            listed, ask on WhatsApp and we will tell you what is available.
          </p>

          <ProductGrid products={perfumeProducts} />

          <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted">
            Resale products are not SÀLÀ ESSENCE products. Perfume sizes are not collected or
            displayed. The final price and delivery are confirmed before payment.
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
                Send a message on WhatsApp to confirm the scent, the final price and delivery to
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
              href="/skincare"
              className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
            >
              Shop skincare
            </Link>
            <Link
              href="/shop"
              className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
            >
              Shop all
            </Link>
          </div>
          <p className="mt-8 text-xs text-muted">
            SÀLÀ ESSENCE · {content.contact.locations.join(" · ")}
          </p>
        </section>
      </div>
    </>
  );
}
