import "server-only";

import { cache } from "react";
import {
  categories,
  products as staticProducts,
  type CatalogueProduct,
  type CategorySlug,
} from "@/lib/catalogue";

/**
 * Catalogue source.
 *
 * Once the owner's approved products exist in Supabase, this module serves them.
 * Until then (or if Supabase is unavailable) it falls back to the static catalogue
 * that mirrors the owner-supplied data. It never invents a product or a price.
 *
 * Only server components import this file; the publishable key is never used to write.
 */

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "") ?? "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

const knownCategories = new Set<string>(categories.map((category) => category.slug));

type ImageRow = {
  storage_path: string;
  alt_text: string;
  is_cover: boolean;
  sort_order: number;
  approval_status: string;
  focal_point: string | null;
  note: string | null;
};

type ProductRow = {
  slug: string;
  name: string;
  ownership: "own_brand" | "resale";
  manufacturer_name: string | null;
  size_label: string | null;
  size_note: string | null;
  short_description: string;
  description: string;
  price_kobo: number;
  price_source: "owner_list" | "reference";
  sort_order: number;
  categories: { slug: string } | { slug: string }[] | null;
  product_images: ImageRow[] | null;
};

function publicImageUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("/")) {
    return path;
  }
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  return `${supabaseUrl}/storage/v1/object/public/product-images/${encoded}`;
}

function mapRow(row: ProductRow): CatalogueProduct | null {
  const category = Array.isArray(row.categories) ? row.categories[0] : row.categories;
  const categorySlug = category?.slug;
  if (!categorySlug || !knownCategories.has(categorySlug)) return null;

  const approvedImages = (row.product_images ?? []).filter(
    (image) => image.approval_status === "approved",
  );
  if (!approvedImages.length) return null;

  const cover =
    approvedImages.find((image) => image.is_cover) ??
    [...approvedImages].sort((a, b) => a.sort_order - b.sort_order)[0];

  if (!cover?.storage_path) return null;

  return {
    slug: row.slug,
    name: row.name,
    category: categorySlug as CategorySlug,
    ownership: row.ownership,
    manufacturer: row.manufacturer_name ?? undefined,
    size: row.size_label ?? undefined,
    sizeNote: row.size_note ?? undefined,
    note: row.short_description,
    description: row.description,
    priceNaira: Math.round(row.price_kobo / 100),
    priceSource: row.price_source === "owner_list" ? "owner_list" : "reference",
    image: publicImageUrl(cover.storage_path),
    imageAlt: cover.alt_text || row.name,
    imageNote: cover.note ?? undefined,
    position: cover.focal_point ?? undefined,
  };
}

async function fetchCatalogueRows(): Promise<ProductRow[] | null> {
  if (!supabaseUrl || !supabaseKey) return null;

  const params = new URLSearchParams({
    select: [
      "slug",
      "name",
      "ownership",
      "manufacturer_name",
      "size_label",
      "size_note",
      "short_description",
      "description",
      "price_kobo",
      "price_source",
      "sort_order",
      "categories!inner(slug)",
      "product_images(storage_path,alt_text,is_cover,sort_order,approval_status,focal_point,note)",
    ].join(","),
    is_active: "eq.true",
    archived_at: "is.null",
    order: "sort_order.asc,name.asc",
  });

  const endpoint = `${supabaseUrl}/rest/v1/products?${params}`;

  // The first request after a cold start can take a couple of seconds while DNS and TLS are
  // set up, so one timeout is retried before falling back to the static catalogue.
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(endpoint, {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(8000),
      });

      if (!response.ok) {
        console.error(
          `[catalogue] Supabase responded ${response.status}; using the static catalogue.`,
        );
        return null;
      }

      const rows: unknown = await response.json();
      return Array.isArray(rows) ? (rows as ProductRow[]) : null;
    } catch (error) {
      if (attempt === 1) {
        console.error("[catalogue] Supabase unavailable; using the static catalogue.", error);
        return null;
      }
      console.warn("[catalogue] Supabase fetch timed out; retrying once.");
    }
  }

  return null;
}

/** Published products, or the static catalogue while the database is empty. */
export const loadShopProducts = cache(async (): Promise<CatalogueProduct[]> => {
  const rows = await fetchCatalogueRows();
  if (!rows?.length) return staticProducts;

  const products = rows
    .map(mapRow)
    .filter((product): product is CatalogueProduct => product !== null);

  if (products.length) {
    console.info(`[catalogue] served ${products.length} products from Supabase.`);
    return products;
  }

  console.info("[catalogue] no published products in Supabase; using the static catalogue.");
  return staticProducts;
});

export async function loadProduct(slug: string): Promise<CatalogueProduct | undefined> {
  const products = await loadShopProducts();
  return products.find((product) => product.slug === slug);
}
