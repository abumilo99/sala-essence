import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/cart/add-to-cart";
import { ButtonLink } from "@/components/ui/button";
import {
  categoryLabel,
  categoryPaths,
  formatNaira,
  ownershipLabel,
  priceDetail,
  priceLabel,
  shopProducts,
} from "@/lib/catalogue";
import { loadProduct, loadShopProducts } from "@/lib/catalogue-source";
import { JsonLd } from "@/components/seo/json-ld";
import { site, whatsappLink } from "@/lib/site";
import { breadcrumbSchema, productSchema } from "@/lib/structured-data";

type PageProps = { params: Promise<{ slug: string }> };

export const revalidate = 60;

export function generateStaticParams() {
  return shopProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await loadProduct(slug);
  if (!product) return { title: "Product not found", robots: { index: false, follow: true } };

  const path = `/product/${product.slug}`;
  const description =
    product.ownership === "own_brand"
      ? `${product.description} Price confirmed by the owner. Order on WhatsApp with delivery across Nigeria.`
      : `${product.description} Reference price only; the final price is confirmed on WhatsApp.`;

  return {
    title: product.name,
    description,
    keywords: [
      product.name,
      product.manufacturer ?? site.name,
      categoryLabel(product.category),
      "Nigeria",
      "Ilorin",
      "Lagos",
    ].filter(Boolean),
    alternates: { canonical: path },
    openGraph: {
      title: `${product.name} | ${site.name}`,
      description,
      url: path,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ${site.name}`,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await loadProduct(slug);
  if (!product) notFound();

  const related = (await loadShopProducts())
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 3);

  const orderLink = whatsappLink(
    `Hello SÀLÀ ESSENCE, I'm interested in the ${product.name}${
      product.size ? ` (${product.size})` : ""
    }. Please confirm availability and delivery.`,
  );

  return (
    <div className="pb-20 md:pb-28">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
            { name: categoryLabel(product.category), path: categoryPaths[product.category] },
            { name: product.name, path: `/product/${product.slug}` },
          ]),
          productSchema(product),
        ]}
      />
      <div className="container-sala pt-8 md:pt-10">
        <nav aria-label="Breadcrumb" className="text-[0.6875rem] uppercase tracking-[0.16em] text-muted">
          <Link href="/" className="underline-offset-4 hover:text-black hover:underline">
            Home
          </Link>
          <span aria-hidden="true"> / </span>
          <Link href="/shop" className="underline-offset-4 hover:text-black hover:underline">
            Shop
          </Link>
          <span aria-hidden="true"> / </span>
          <Link
            href={categoryPaths[product.category]}
            className="underline-offset-4 hover:text-black hover:underline"
          >
            {categoryLabel(product.category)}
          </Link>
          <span aria-hidden="true"> / </span>
          <span className="text-black">{product.name}</span>
        </nav>
      </div>

      <section className="container-sala mt-8 grid gap-10 md:mt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            style={product.position ? { objectPosition: product.position } : undefined}
          />
        </div>

        <div className="lg:py-4">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-muted">
            {ownershipLabel(product)}
          </p>
          <h1 className="mt-3 font-display text-4xl leading-[1.02] md:text-5xl">{product.name}</h1>
          <p className="mt-2 text-sm text-muted">{product.note}</p>

          <div className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-2 border-y border-line py-5">
            <p className="text-2xl font-semibold">{formatNaira(product.priceNaira)}</p>
            <span className="rounded-sm bg-brand px-2 py-1 text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-black">
              {priceLabel(product)}
            </span>
            {product.size ? (
              <span className="text-xs uppercase tracking-[0.14em] text-muted">
                {product.size}
              </span>
            ) : null}
          </div>

          <div className="mt-6">
            <AddToCart
              product={{
                slug: product.slug,
                name: product.name,
                size: product.size,
                ownership: product.ownership,
                manufacturer: product.manufacturer,
                priceNaira: product.priceNaira,
                image: product.image,
                imageAlt: product.imageAlt,
              }}
            />
          </div>

          <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{product.description}</p>

          {product.imageNote ? (
            <p className="mt-3 text-xs leading-relaxed text-muted">{product.imageNote}</p>
          ) : null}

          {product.sizeNote ? (
            <p className="mt-3 text-xs leading-relaxed text-muted">{product.sizeNote}</p>
          ) : null}

          {priceDetail(product) ? (
            <p className="mt-3 text-xs leading-relaxed text-muted">{priceDetail(product)}</p>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {orderLink ? (
              <ButtonLink
                href={orderLink}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
              >
                Ask about this product
              </ButtonLink>
            ) : (
              <p className="text-sm text-muted">The WhatsApp line is not published yet.</p>
            )}
            <Link
              href="/shop"
              className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
            >
              Back to shop
            </Link>
          </div>

          <p className="mt-5 max-w-md text-xs leading-relaxed text-muted">
            The final price, availability, delivery and payment are confirmed with you on
            WhatsApp. Opening WhatsApp does not place or confirm an order.
          </p>

          <dl className="mt-8 space-y-3 border-t border-line pt-6 text-xs">
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 uppercase tracking-[0.14em] text-muted">Sold by</dt>
              <dd className="font-medium">
                {product.ownership === "own_brand"
                  ? "SÀLÀ ESSENCE, our own line"
                  : "SÀLÀ ESSENCE, as a reseller"}
              </dd>
            </div>
            {product.manufacturer ? (
              <div className="flex gap-3">
                <dt className="w-28 shrink-0 uppercase tracking-[0.14em] text-muted">
                  {product.ownership === "own_brand" ? "Made by" : "Manufacturer"}
                </dt>
                <dd className="font-medium">{product.manufacturer}</dd>
              </div>
            ) : null}
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 uppercase tracking-[0.14em] text-muted">Category</dt>
              <dd className="font-medium">{categoryLabel(product.category)}</dd>
            </div>
          </dl>
        </div>
      </section>

      {related.length ? (
        <section className="container-sala mt-20 border-t border-line pt-12 md:mt-24">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-3xl md:text-4xl">More {categoryLabel(product.category).toLowerCase()}</h2>
            <Link
              href={categoryPaths[product.category]}
              className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
            >
              View the collection
            </Link>
          </div>

          <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/product/${item.slug}`}
                className="group block focus-visible:outline-2"
                aria-label={`View ${item.name}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                    style={item.position ? { objectPosition: item.position } : undefined}
                  />
                </div>
                <h3 className="mt-4 font-display text-xl leading-tight group-hover:underline group-hover:underline-offset-4">
                  {item.name}
                </h3>
                <p className="mt-1 flex items-baseline gap-2 text-sm font-semibold">
                  {formatNaira(item.priceNaira)}
                  <span className="text-[0.5625rem] font-normal uppercase tracking-[0.14em] text-muted">
                    {priceLabel(item)}
                  </span>
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
