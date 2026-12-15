import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductGrid } from "@/components/shop/product-grid";
import { loadShopProducts } from "@/lib/catalogue-source";
import { absoluteUrl, waLinkFor } from "@/lib/site";
import { loadSiteContent } from "@/lib/site-content";
import { normaliseWhatsApp } from "@/lib/site-content-types";
import { publicStorageUrl } from "@/lib/image-url";
import {
  breadcrumbSchema,
  faqSchema,
  itemListSchema,
} from "@/lib/structured-data";

const faqs = [
  {
    question: "Do you deliver hair care to Ilorin, Lagos and the rest of Nigeria?",
    answer:
      "Yes. SÀLÀ ESSENCE serves customers in Ilorin, Kwara State and Oríle Iganmu, Lagos, and delivers nationwide across Nigeria. The delivery fee and timeline are confirmed on WhatsApp before you pay.",
  },
  {
    question: "What is hair food, and does SÀLÀ ESSENCE sell it?",
    answer:
      "In Nigeria, rich leave-in, butter and oil products are often called hair food. SÀLÀ ESSENCE does not use hair food as a product name, but the richest products in the range are the Hair Growth Butter and Hair Growth Oil. You can ask about either one on WhatsApp.",
  },
  {
    question: "Are the hair care prices confirmed?",
    answer:
      "Yes. Every hair care price on this site comes from the owner's current price list and is labelled Confirmed price. The final order, delivery fee and payment are agreed on WhatsApp before you pay.",
  },
  {
    question: "How do I place an order?",
    answer:
      "Add the products you want to your cart and continue to checkout, or send a message on WhatsApp. Checkout creates an order reference and opens WhatsApp with your details. No payment is taken on this site, and the order is confirmed when SÀLÀ ESSENCE replies.",
  },
  {
    question: "Which hair types is the range made for?",
    answer:
      "The packs state HIM & HER and all hair types. Directions and ingredients are printed on each pack, so read the label before use.",
  },
  {
    question: "How do I choose the best hair care in Nigeria?",
    answer:
      "There is no single best product for everyone. Choose products that fit a routine you can keep up, check what is printed on the pack, and buy from a seller who tells you clearly what they make and what they resell. SÀLÀ ESSENCE labels every product on this site that way.",
  },
];

export const metadata: Metadata = {
  title: "Hair Care in Nigeria | Hair Food, Leave-In and Growth Oil",
  description:
    "Shop the SÀLÀ ESSENCE hair care line: shampoo, deep conditioner, leave-in conditioner, hair growth oil, growth spray and hair butter. Made in Nigeria for all hair types, with delivery to Ilorin, Lagos and nationwide. Order on WhatsApp.",
  keywords: [
    "hair care Nigeria",
    "haircare Nigeria",
    "hair solution",
    "hair food",
    "hair food Nigeria",
    "hair growth oil Nigeria",
    "leave-in conditioner Nigeria",
    "hair products Ilorin",
    "hair products Lagos",
    "SÀLÀ ESSENCE hair care",
  ],
  alternates: { canonical: "/hair-care" },
  openGraph: {
    title: "Hair Care in Nigeria | SÀLÀ ESSENCE",
    description:
      "Shampoo, deep conditioner, leave-in, growth oil, growth spray and hair butter, made by SÀLÀ ESSENCE for all hair types. Delivery across Nigeria.",
    url: "/hair-care",
    images: [
      {
        url: "/products/original/hair-care/IMG-20261119-WA0003.jpg",
        alt: "The SÀLÀ ESSENCE hair care range arranged together",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hair Care in Nigeria | SÀLÀ ESSENCE",
    description:
      "Shampoo, deep conditioner, leave-in, growth oil, growth spray and hair butter, made for all hair types.",
    images: ["/products/original/hair-care/IMG-20261119-WA0003.jpg"],
  },
};

export default async function HairCarePage() {
  const [allProducts, content] = await Promise.all([loadShopProducts(), loadSiteContent()]);
  const hairCareProducts = allProducts.filter((product) => product.category === "hair-care");
  const categoryContent = content.categories["hair-care"];
  const orderLink = waLinkFor(
    normaliseWhatsApp(content.contact.whatsapp),
    "Hello SÀLÀ ESSENCE, I would like help choosing hair care products.",
  );

  return (
    <>
      <RevealObserver />
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Hair care", path: "/hair-care" },
          ]),
          itemListSchema(hairCareProducts, absoluteUrl("/hair-care"), "SÀLÀ ESSENCE hair care"),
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
              <span className="text-black">Hair care</span>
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
          <div data-reveal className="max-w-3xl">
            <h2 className="font-display text-3xl leading-tight md:text-4xl">
              A hair care solution for each step
            </h2>
            <div className="mt-5 space-y-4 text-[0.9375rem] leading-relaxed text-muted">
              <p>
                The range is named by step: Hair Shampoo, Deep Conditioner, Leave-In Conditioner,
                Hair Growth Oil, Hair Growth Spray and Hair Growth Butter. You can shop the full
                set or start with the one product you need.
              </p>
              <p>
                In Nigeria, rich leave-in, butter and oil products are often called hair food.
                SÀLÀ ESSENCE does not use that term as a product name, but the richest products in
                this range are the Hair Growth Butter and Hair Growth Oil. If you are looking for a
                hair solution in Ilorin, Lagos or anywhere else in Nigeria, start with the step you
                are missing and ask us on WhatsApp if you are unsure.
              </p>
            </div>
          </div>

          <ProductGrid products={hairCareProducts} />

          <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted">
            Directions and ingredients are printed on each pack. Read the label before use. This
            page describes the products we make; it does not make medical or treatment claims.
          </p>
        </section>

        <section className="container-sala mt-16 border-t border-line pt-12 md:mt-20">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow text-muted">Delivery</p>
              <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
                Ilorin, Lagos and nationwide
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                SÀLÀ ESSENCE serves customers in Ilorin, Kwara State and Oríle Iganmu, Lagos, and
                delivers to the rest of Nigeria. Delivery fees and timelines are confirmed on
                WhatsApp, so you know the total before you pay.
              </p>
              {orderLink ? (
                <div className="mt-6">
                  <ButtonLink href={orderLink} target="_blank" rel="noopener noreferrer">
                    Ask about hair care
                  </ButtonLink>
                </div>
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

        <section className="container-sala mt-16 border-t border-line pt-10 md:mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              Looking for perfume or skincare as well? Those collections are resold from external
              brands and are labelled separately.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/perfume"
                className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
              >
                Shop perfume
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
          </div>
          <p className="mt-8 text-xs text-muted">
            SÀLÀ ESSENCE · {content.contact.locations.join(" · ")}
          </p>
        </section>
      </div>
    </>
  );
}
