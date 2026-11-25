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

/**
 * Where a displayed price came from.
 *
 * - owner_list: transcribed from the owner's own price list (confirmed).
 * - reference: researched from Nigerian retail listings; a reference only,
 *   not an owner-confirmed selling price (see docs/PRICE_RESEARCH.md).
 * - preview: temporary placeholder authorised for layout review.
 */
export type PriceSource = "owner_list" | "reference" | "preview";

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
  priceSource?: PriceSource;
  priceNote?: string;
  image: string;
  imageAlt: string;
  imageNote?: string;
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
    copy: "Curated from external brands and resold with original branding. SÀLÀ ESSENCE does not make these products.",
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
    priceNaira: 3500,
    priceSource: "owner_list",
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
    size: "250 g",
    note: "Detangle · Protect · Moisturize",
    description:
      "SÀLÀ ESSENCE Leave-In Conditioner, 250 g. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.",
    priceNaira: 5500,
    priceSource: "owner_list",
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
    priceNaira: 3500,
    priceSource: "owner_list",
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
    size: "100 ml",
    note: "Moisturize · Refresh · Nourish",
    description:
      "SÀLÀ ESSENCE Hair Growth Spray, 100 ml. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.",
    priceNaira: 4000,
    priceSource: "owner_list",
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
    sizeNote: "A 100 ml size is also on the owner's price list at ₦7,000; ask on WhatsApp.",
    note: "Nourish · Straighten · Promote growth",
    description:
      "SÀLÀ ESSENCE Hair Growth Oil, 50 ml. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.",
    priceNaira: 3500,
    priceSource: "owner_list",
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
    size: "250 g",
    sizeNote: "Weight as printed on the pack.",
    note: "For all hair types · Made for HIM & HER",
    description:
      "SÀLÀ ESSENCE Hair Growth Butter, 250 g. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.",
    priceNaira: 6000,
    priceSource: "owner_list",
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
    priceNaira: 25000,
    priceSource: "reference",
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
    priceNaira: 34500,
    priceSource: "reference",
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
    priceNaira: 36000,
    priceSource: "reference",
    image: "/products/processed/perfume/badee-al-oud-sublime-crop.jpg",
    imageAlt: "Bade'e Al Oud Sublime perfume bottle",
    position: "50% 50%",
  },
  // ── Skincare — resale only (D-23) ─────────────────────────────────────────
  // Real products from the owner's Nov 2026 photos. Prices are researched
  // references, not owner-confirmed selling prices (docs/PRICE_RESEARCH.md).
  // Each photo shows a three-piece range, so every item points at its range
  // photo until individual product shots are supplied.
  {
    slug: "estelin-turmeric-vitamin-c-toner",
    name: "Estelin Turmeric + Vitamin C Brightening Toner",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Estelin",
    size: "400 ml",
    note: "Brightening toner",
    description:
      "Estelin Turmeric + Vitamin C Brightening Toner. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.",
    priceNaira: 5500,
    priceSource: "reference",
    image: "/products/processed/skincare/estelin-turmeric-vitamin-c-toner.jpg",
    imageAlt: "Estelin Turmeric + Vitamin C Brightening Toner — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "estelin-turmeric-vitamin-c-cream",
    name: "Estelin Turmeric + Vitamin C Brightening Cream",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Estelin",
    size: "200 g",
    note: "Brightening cream",
    description:
      "Estelin Turmeric + Vitamin C Brightening Cream, 200 g. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.",
    priceNaira: 5000,
    priceSource: "reference",
    image: "/products/processed/skincare/estelin-turmeric-vitamin-c-cream.jpg",
    imageAlt: "Estelin Turmeric + Vitamin C Brightening Cream — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "estelin-turmeric-vitamin-c-serum",
    name: "Estelin Turmeric + Vitamin C Brightening Face Serum",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Estelin",
    size: "30 ml",
    note: "Brightening serum",
    description:
      "Estelin Turmeric + Vitamin C Brightening Face Serum, 30 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.",
    priceNaira: 2500,
    priceSource: "reference",
    image: "/products/processed/skincare/estelin-turmeric-vitamin-c-serum.jpg",
    imageAlt: "Estelin Turmeric + Vitamin C Brightening Face Serum — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "estelin-ceramide-centella-toner",
    name: "Estelin B5 Ceramide + Centella Repair Toner",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Estelin",
    note: "Repair toner",
    description:
      "Estelin B5 Ceramide + Centella Repair Toner. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.",
    priceNaira: 5500,
    priceSource: "reference",
    image: "/products/processed/skincare/estelin-ceramide-centella-toner.jpg",
    imageAlt: "Estelin B5 Ceramide + Centella Repair Toner — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "estelin-ceramide-centella-cream",
    name: "Estelin Ceramide + Centella Repair Cream",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Estelin",
    size: "200 g",
    note: "Repair cream",
    description:
      "Estelin Ceramide + Centella Repair Cream, 200 g. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.",
    priceNaira: 5000,
    priceSource: "reference",
    image: "/products/processed/skincare/estelin-ceramide-centella-cream.jpg",
    imageAlt: "Estelin Ceramide + Centella Repair Cream — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "estelin-b5-ceramide-serum",
    name: "Estelin B5 Ceramide Repairing Face Serum",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Estelin",
    size: "30 ml",
    note: "Repairing serum",
    description:
      "Estelin B5 Ceramide Repairing Face Serum, 30 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.",
    priceNaira: 3500,
    priceSource: "reference",
    image: "/products/processed/skincare/estelin-b5-ceramide-serum.jpg",
    imageAlt: "Estelin B5 Ceramide Repairing Face Serum — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "estelin-retinol-fullerene-toner",
    name: "Estelin Retinol + Fullerene Age-Defying Toner",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Estelin",
    note: "Age-defying toner",
    description:
      "Estelin Retinol + Fullerene Age-Defying Toner. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.",
    priceNaira: 5500,
    priceSource: "reference",
    image: "/products/processed/skincare/estelin-retinol-fullerene-toner.jpg",
    imageAlt: "Estelin Retinol + Fullerene Age-Defying Toner — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "estelin-retinol-fullerene-cream",
    name: "Estelin Retinol + Fullerene Age-Defying Cream",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Estelin",
    size: "200 g",
    note: "Age-defying cream",
    description:
      "Estelin Retinol + Fullerene Age-Defying Cream, 200 g. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.",
    priceNaira: 5000,
    priceSource: "reference",
    image: "/products/processed/skincare/estelin-retinol-fullerene-cream.jpg",
    imageAlt: "Estelin Retinol + Fullerene Age-Defying Cream — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "estelin-retinol-fullerene-serum",
    name: "Estelin Retinol + Fullerene Age-Defying Face Serum",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Estelin",
    size: "30 ml",
    note: "Age-defying serum",
    description:
      "Estelin Retinol + Fullerene Age-Defying Face Serum, 30 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.",
    priceNaira: 4000,
    priceSource: "reference",
    image: "/products/processed/skincare/estelin-retinol-fullerene-serum.jpg",
    imageAlt: "Estelin Retinol + Fullerene Age-Defying Face Serum — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "advanced-korean-skin-body-wash",
    name: "Advanced Korean Skin Bright & Clean Body Gel Wash",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Advanced Korean Skin",
    size: "1200 ml",
    note: "Body gel wash",
    description:
      "Advanced Korean Skin Bright & Clean Body Gel Wash, 1200 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Advanced Korean Skin packaging is shown.",
    priceNaira: 14500,
    priceSource: "reference",
    image: "/products/processed/skincare/advanced-korean-skin-body-wash.jpg",
    imageAlt: "Advanced Korean Skin Bright & Clean Body Gel Wash — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "advanced-korean-skin-body-lotion",
    name: "Advanced Korean Skin Bright & Smooth Body Lotion",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Advanced Korean Skin",
    note: "Body lotion",
    description:
      "Advanced Korean Skin Bright & Smooth Body Lotion. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Advanced Korean Skin packaging is shown. Size is not printed clearly in the photo; confirm it on WhatsApp.",
    priceNaira: 15500,
    priceSource: "reference",
    image: "/products/processed/skincare/advanced-korean-skin-body-lotion.jpg",
    imageAlt: "Advanced Korean Skin Bright & Smooth Body Lotion — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "face-facts-ceramide-serum",
    name: "Face Facts Ceramide Serum",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Face Facts",
    size: "30 ml",
    note: "Ceramide serum",
    description:
      "Face Facts Ceramide Serum, 30 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Face Facts packaging is shown.",
    priceNaira: 4500,
    priceSource: "reference",
    image: "/products/processed/skincare/face-facts-ceramide-serum.jpg",
    imageAlt: "Face Facts Ceramide Serum — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "face-facts-oil-control-gel-cream",
    name: "Face Facts Oil Control Moisturising Gel Cream",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Face Facts",
    size: "50 ml",
    note: "Oil-control gel cream",
    description:
      "Face Facts Oil Control Moisturising Gel Cream, 50 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Face Facts packaging is shown.",
    priceNaira: 5500,
    priceSource: "reference",
    image: "/products/processed/skincare/face-facts-oil-control-gel-cream.jpg",
    imageAlt: "Face Facts Oil Control Moisturising Gel Cream — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
  },
  {
    slug: "face-facts-oil-control-cleanser",
    name: "Face Facts Oil Control Foaming Cleanser",
    category: "skincare",
    ownership: "resale",
    manufacturer: "Face Facts",
    size: "200 ml",
    note: "Oil-control cleanser",
    description:
      "Face Facts Oil Control Foaming Cleanser, 200 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Face Facts packaging is shown.",
    priceNaira: 5500,
    priceSource: "reference",
    image: "/products/processed/skincare/face-facts-oil-control-cleanser.jpg",
    imageAlt: "Face Facts Oil Control Foaming Cleanser — range photo",
    imageNote: "Framing crop of the owner’s range photo; an individual product photo is pending.",
    position: "50% 35%",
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

/** Short badge text for a displayed price. */
export function priceLabel(product: Pick<CatalogueProduct, "priceSource">): string {
  if (product.priceSource === "owner_list") return "Confirmed price";
  if (product.priceSource === "reference") return "Reference price · to be confirmed";
  return "Preview price";
}

/** Longer explanation shown on the product page, or null when none is needed. */
export function priceDetail(product: Pick<CatalogueProduct, "priceSource">): string | null {
  if (product.priceSource === "owner_list") {
    return "Price taken from the owner's current price list.";
  }
  if (product.priceSource === "reference") {
    return "Researched from Nigerian retail listings in November 2026. This is a reference, not a confirmed selling price; the final price is confirmed on WhatsApp before payment.";
  }
  return null;
}
