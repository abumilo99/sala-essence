/**
 * CATALOGUE PREVIEW — NOT PRODUCTION DATA.
 *
 * Phase 3 will read products from Supabase. Until the project is provisioned,
 * this module holds the real, owner-supplied product identities and imagery so
 * the catalogue layout can be reviewed.
 *
 * Every price below is a temporary placeholder authorised by the owner and is
 * labelled "Preview price" in the UI. Sizes and availability must be confirmed
 * on WhatsApp; nothing here may be published as a confirmed offer.
 *
 * Skincare entries are samples only and are never shown in the shop.
 */

export type Ownership = "own_brand" | "resale";
export type CategorySlug = "hair-care" | "perfume" | "skincare";

export type CatalogueProduct = {
  slug: string;
  name: string;
  category: CategorySlug;
  ownership: Ownership;
  manufacturer?: string;
  size?: string;
  sizeNote?: string;
  note: string;
  description: string;
  priceNaira: number;
  image: string;
  imageAlt: string;
  position?: string;
  sample?: boolean;
};

export const categories: { slug: CategorySlug; label: string; copy: string }[] = [
  {
    slug: "hair-care",
    label: "Hair care",
    copy: "Made by SÀLÀ ESSENCE — our own line.",
  },
  {
    slug: "perfume",
    label: "Perfume",
    copy: "Curated from external perfume houses and resold with original branding.",
  },
  {
    slug: "skincare",
    label: "Skincare",
    copy: "Curated from external brands. Opens when real stock and photography are supplied.",
  },
];

export const products: CatalogueProduct[] = [
  {
    slug: "hair-shampoo",
    name: "Hair Shampoo",
    category: "hair-care",
    ownership: "own_brand",
    manufacturer: "SÀLÀ ESSENCE",
    size: "250 ml",
    note: "Cleanse · Nourish · Care",
    description:
      "SÀLÀ ESSENCE Hair Shampoo, 250 ml. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.",
    priceNaira: 8500,
    image: "/products/original/hair-care/IMG-20261119-WA0005.jpg",
    imageAlt: "SÀLÀ ESSENCE Hair Shampoo, 250 ml bottle",
    position: "50% 35%",
  },
  {
    slug: "leave-in-conditioner",
    name: "Leave-In Conditioner",
    category: "hair-care",
    ownership: "own_brand",
    manufacturer: "SÀLÀ ESSENCE",
    size: "250 ml",
    note: "Detangle · Protect · Moisturize",
    description:
      "SÀLÀ ESSENCE Leave-In Conditioner, 250 ml. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.",
    priceNaira: 9500,
    image: "/products/original/hair-care/IMG-20261119-WA0012.jpg",
    imageAlt: "SÀLÀ ESSENCE Leave-In Conditioner, 250 ml bottle",
    position: "50% 35%",
  },
  {
    slug: "deep-conditioner",
    name: "Deep Conditioner",
    category: "hair-care",
    ownership: "own_brand",
    manufacturer: "SÀLÀ ESSENCE",
    size: "250 ml",
    note: "Repair · Strengthen · Nourish",
    description:
      "SÀLÀ ESSENCE Deep Conditioner, 250 ml. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.",
    priceNaira: 10500,
    image: "/products/original/hair-care/IMG-20261119-WA0007.jpg",
    imageAlt: "SÀLÀ ESSENCE Deep Conditioner, 250 ml jar",
    position: "50% 45%",
  },
  {
    slug: "hair-growth-spray",
    name: "Hair Growth Spray",
    category: "hair-care",
    ownership: "own_brand",
    manufacturer: "SÀLÀ ESSENCE",
    size: "250 ml",
    note: "Moisturize · Refresh · Nourish",
    description:
      "SÀLÀ ESSENCE Hair Growth Spray, 250 ml. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.",
    priceNaira: 8000,
    image: "/products/original/hair-care/IMG-20261119-WA0011.jpg",
    imageAlt: "SÀLÀ ESSENCE Hair Growth Spray, 250 ml bottle",
    position: "50% 35%",
  },
  {
    slug: "hair-growth-oil",
    name: "Hair Growth Oil",
    category: "hair-care",
    ownership: "own_brand",
    manufacturer: "SÀLÀ ESSENCE",
    size: "50 ml",
    sizeNote: "Size shown on the pack; confirm at order.",
    note: "Nourish · Straighten · Promote growth",
    description:
      "SÀLÀ ESSENCE Hair Growth Oil. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.",
    priceNaira: 6500,
    image: "/products/original/hair-care/IMG-20261119-WA0015.jpg",
    imageAlt: "SÀLÀ ESSENCE Hair Growth Oil dropper bottle",
    position: "50% 30%",
  },
  {
    slug: "hair-growth-butter",
    name: "Hair Growth Butter",
    category: "hair-care",
    ownership: "own_brand",
    manufacturer: "SÀLÀ ESSENCE",
    size: "250 ml",
    sizeNote: "Pack states 250 ml; confirm at order.",
    note: "For all hair types · Made for HIM & HER",
    description:
      "SÀLÀ ESSENCE Hair Growth Butter, 250 ml. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.",
    priceNaira: 7500,
    image: "/products/processed/hair-care/hair-growth-butter-crop.jpg",
    imageAlt: "SÀLÀ ESSENCE Hair Growth Butter, 250 ml jar",
    position: "50% 45%",
  },
  {
    slug: "qaed-al-fursan-unlimited",
    name: "Qaed Al Fursan Unlimited",
    category: "perfume",
    ownership: "resale",
    manufacturer: "Lattafa",
    note: "Eau de parfum",
    description:
      "Qaed Al Fursan Unlimited by Lattafa. Sourced for resale; SÀLÀ ESSENCE does not manufacture this perfume. Original bottle and packaging are shown.",
    priceNaira: 38500,
    image: "/products/original/perfume/IMG-20261119-WA0047.jpg",
    imageAlt: "Qaed Al Fursan Unlimited perfume bottle and box",
    position: "50% 45%",
  },
  {
    slug: "fakhar",
    name: "Fakhar",
    category: "perfume",
    ownership: "resale",
    manufacturer: "Lattafa",
    note: "Eau de parfum",
    description:
      "Fakhar by Lattafa. Sourced for resale; SÀLÀ ESSENCE does not manufacture this perfume. Original bottle and packaging are shown.",
    priceNaira: 42000,
    image: "/products/original/perfume/IMG-20261119-WA0057.jpg",
    imageAlt: "Fakhar perfume bottle and gold box",
    position: "50% 40%",
  },
  {
    slug: "badee-al-oud-sublime",
    name: "Bade'e Al Oud Sublime",
    category: "perfume",
    ownership: "resale",
    manufacturer: "Lattafa",
    note: "Eau de parfum",
    description:
      "Bade'e Al Oud Sublime by Lattafa. Sourced for resale; SÀLÀ ESSENCE does not manufacture this perfume. Original bottle and packaging are shown.",
    priceNaira: 35000,
    image: "/products/processed/perfume/badee-al-oud-sublime-crop.jpg",
    imageAlt: "Bade'e Al Oud Sublime perfume bottle",
    position: "50% 50%",
  },
];

export const skincareSamples: CatalogueProduct[] = [
  {
    slug: "sample-facial-serum",
    name: "Facial serum — sample",
    category: "skincare",
    ownership: "resale",
    note: "Placeholder product",
    description: "Sample entry used only to preview the skincare layout. Not real stock.",
    priceNaira: 12500,
    image: "/products/placeholder/skincare/LRSAT4NCLS.jpg",
    imageAlt: "Placeholder skincare lifestyle image",
    sample: true,
  },
  {
    slug: "sample-moisturiser",
    name: "Moisturiser — sample",
    category: "skincare",
    ownership: "resale",
    note: "Placeholder product",
    description: "Sample entry used only to preview the skincare layout. Not real stock.",
    priceNaira: 15000,
    image: "/products/placeholder/skincare/U5MEPX1OVV.jpg",
    imageAlt: "Placeholder skincare lifestyle image",
    sample: true,
  },
  {
    slug: "sample-cleanser",
    name: "Cleanser — sample",
    category: "skincare",
    ownership: "resale",
    note: "Placeholder product",
    description: "Sample entry used only to preview the skincare layout. Not real stock.",
    priceNaira: 9800,
    image: "/products/placeholder/skincare/PBIACLTCLJ.jpg",
    imageAlt: "Placeholder skincare lifestyle image",
    sample: true,
  },
  {
    slug: "sample-body-oil",
    name: "Body oil — sample",
    category: "skincare",
    ownership: "resale",
    note: "Placeholder product",
    description: "Sample entry used only to preview the skincare layout. Not real stock.",
    priceNaira: 18000,
    image: "/products/placeholder/skincare/0Q23V7QFR8.jpg",
    imageAlt: "Placeholder skincare lifestyle image",
    sample: true,
  },
  {
    slug: "sample-sun-care",
    name: "Sun care — sample",
    category: "skincare",
    ownership: "resale",
    note: "Placeholder product",
    description: "Sample entry used only to preview the skincare layout. Not real stock.",
    priceNaira: 14500,
    image: "/products/placeholder/skincare/QGRV9ZQ8U6.jpg",
    imageAlt: "Placeholder skincare lifestyle image",
    sample: true,
  },
];

/** Products that can appear in the shop. Samples are excluded by design. */
export const shopProducts = products;

export function getProduct(slug: string): CatalogueProduct | undefined {
  return products.find((product) => product.slug === slug);
}

export function categoryLabel(category: CategorySlug): string {
  return categories.find((item) => item.slug === category)?.label ?? category;
}

export function ownershipLabel(
  product: Pick<CatalogueProduct, "ownership" | "manufacturer">,
): string {
  return product.ownership === "own_brand"
    ? "Own brand · Made by SÀLÀ ESSENCE"
    : `Curated resale${product.manufacturer ? ` · ${product.manufacturer}` : ""}`;
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}
