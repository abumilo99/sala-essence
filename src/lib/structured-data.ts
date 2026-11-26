import type { CatalogueProduct } from "@/lib/catalogue";
import { absoluteUrl, site, siteUrl } from "@/lib/site";

type JsonLd = Record<string, unknown>;

/** Organization details used on the home page and category pages. */
export function organizationSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    alternateName: ["Sala Essence", "SALA ESSENCE"],
    url: siteUrl,
    logo: absoluteUrl("/brand/sala-logo-yellow.jpg"),
    description: site.description,
    email: site.contactEmail || undefined,
    telephone: site.whatsappDigits ? `+${site.whatsappDigits}` : undefined,
    sameAs: [site.instagramUrl, site.tiktokUrl].filter(Boolean),
    areaServed: [
      { "@type": "Country", name: "Nigeria" },
      { "@type": "City", name: "Ilorin" },
      { "@type": "City", name: "Lagos" },
    ],
  };
}

/** WebSite entity, linked back to the organization. */
export function websiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: site.name,
    alternateName: ["Sala Essence", "SALA ESSENCE"],
    url: siteUrl,
    inLanguage: "en-NG",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Product structured data.
 *
 * Offer is emitted only when the price comes from the owner's own price list.
 * Researched reference prices and stock levels are not confirmed, so no Offer,
 * price or availability is published for them.
 */
export function productSchema(product: CatalogueProduct): JsonLd {
  const isConfirmed = product.priceSource === "owner_list";

  const schema: JsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: absoluteUrl(product.image),
    sku: product.slug,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: product.ownership === "own_brand" ? site.name : product.manufacturer ?? product.name,
    },
    url: absoluteUrl(`/product/${product.slug}`),
  };

  if (isConfirmed) {
    schema.offers = {
      "@type": "Offer",
      price: product.priceNaira,
      priceCurrency: "NGN",
      url: absoluteUrl(`/product/${product.slug}`),
      seller: { "@id": `${siteUrl}/#organization` },
    };
  }

  return schema;
}

export function itemListSchema(
  products: CatalogueProduct[],
  url: string,
  name: string,
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/product/${product.slug}`),
      name: product.name,
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
