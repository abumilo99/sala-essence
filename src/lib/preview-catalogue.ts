/**
 * PREVIEW CATALOGUE — NOT PRODUCTION DATA.
 *
 * Phase 1 has no database. This file exists so the owner can see how the
 * curated perfume and skincare collections will look. Every entry is marked
 * as preview data:
 *   - perfume names are read from the owner's photographs; prices are placeholders
 *   - skincare entries are sample data with licensed lifestyle imagery
 *
 * Nothing here may be published as a real product. Phase 3 replaces this file
 * with database-driven products that the owner enters and approves.
 */

export type PreviewProduct = {
  id: string;
  name: string;
  brand?: string;
  note: string;
  priceNaira: number;
  image: string;
  imageAlt: string;
  position?: string;
  placeholder?: boolean;
};

export const previewPerfumes: PreviewProduct[] = [
  {
    id: "qaed-al-fursan-unlimited",
    name: "Qaed Al Fursan Unlimited",
    brand: "Lattafa",
    note: "Eau de parfum",
    priceNaira: 38500,
    image: "/products/original/perfume/IMG-20261119-WA0047.jpg",
    imageAlt: "Qaed Al Fursan Unlimited perfume bottle and box",
    position: "50% 45%",
  },
  {
    id: "fakhar",
    name: "Fakhar",
    brand: "Lattafa",
    note: "Eau de parfum",
    priceNaira: 42000,
    image: "/products/original/perfume/IMG-20261119-WA0057.jpg",
    imageAlt: "Fakhar perfume bottle and gold box",
    position: "50% 40%",
  },
  {
    id: "badee-al-oud-sublime",
    name: "Bade'e Al Oud Sublime",
    brand: "Lattafa",
    note: "Eau de parfum",
    priceNaira: 35000,
    image: "/products/processed/perfume/badee-al-oud-sublime-crop.jpg",
    imageAlt: "Bade'e Al Oud Sublime perfume bottle",
    position: "50% 50%",
  },
];

export const previewSkincare: PreviewProduct[] = [
  {
    id: "sample-serum",
    name: "Facial serum — sample",
    note: "Placeholder product",
    priceNaira: 12500,
    image: "/products/placeholder/skincare/LRSAT4NCLS.jpg",
    imageAlt: "Placeholder skincare lifestyle image",
    placeholder: true,
  },
  {
    id: "sample-moisturiser",
    name: "Moisturiser — sample",
    note: "Placeholder product",
    priceNaira: 15000,
    image: "/products/placeholder/skincare/U5MEPX1OVV.jpg",
    imageAlt: "Placeholder skincare lifestyle image",
    placeholder: true,
  },
  {
    id: "sample-cleanser",
    name: "Cleanser — sample",
    note: "Placeholder product",
    priceNaira: 9800,
    image: "/products/placeholder/skincare/PBIACLTCLJ.jpg",
    imageAlt: "Placeholder skincare lifestyle image",
    placeholder: true,
  },
  {
    id: "sample-body-oil",
    name: "Body oil — sample",
    note: "Placeholder product",
    priceNaira: 18000,
    image: "/products/placeholder/skincare/0Q23V7QFR8.jpg",
    imageAlt: "Placeholder skincare lifestyle image",
    placeholder: true,
  },
  {
    id: "sample-sun-care",
    name: "Sun care — sample",
    note: "Placeholder product",
    priceNaira: 14500,
    image: "/products/placeholder/skincare/QGRV9ZQ8U6.jpg",
    imageAlt: "Placeholder skincare lifestyle image",
    placeholder: true,
  },
];

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}
