"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/guards";
import { slugify } from "@/lib/slug";
import { createServerSupabase } from "@/lib/supabase/server";

export type ProductFormState = { error?: string; ok?: boolean };

const categories = ["hair-care", "perfume", "skincare"] as const;
const ownerships = ["own_brand", "resale"] as const;
const priceSources = ["owner_list", "reference"] as const;

const categoryPaths: Record<string, string> = {
  "hair-care": "/hair-care",
  perfume: "/perfume",
  skincare: "/skincare",
};

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function integer(formData: FormData, key: string, fallback: number): number {
  const raw = text(formData, key).replace(/[^\d-]/g, "");
  if (!raw) return fallback;
  const value = Number.parseInt(raw, 10);
  return Number.isFinite(value) ? value : fallback;
}

function checkbox(formData: FormData, key: string): boolean {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

type ProductValues = {
  slug: string;
  name: string;
  category: (typeof categories)[number];
  ownership: (typeof ownerships)[number];
  manufacturer_name: string | null;
  size_label: string | null;
  size_note: string | null;
  short_description: string;
  description: string;
  price_kobo: number;
  price_source: (typeof priceSources)[number];
  track_stock: boolean;
  stock_quantity: number;
  low_stock_threshold: number;
  is_active: boolean;
  is_featured: boolean;
  sort_order: number;
};

function readProduct(formData: FormData, slugOverride?: string): { error: string } | { values: ProductValues } {
  const name = text(formData, "name");
  if (name.length < 2 || name.length > 120) return { error: "Enter a product name between 2 and 120 characters." };

  const category = text(formData, "category") as ProductValues["category"];
  if (!categories.includes(category)) return { error: "Choose a category." };

  const ownership = text(formData, "ownership") as ProductValues["ownership"];
  if (!ownerships.includes(ownership)) return { error: "Choose whether this is own brand or resale." };

  const manufacturerInput = text(formData, "manufacturer_name");
  const manufacturer =
    ownership === "own_brand" ? "SÀLÀ ESSENCE" : manufacturerInput.length ? manufacturerInput : null;
  if (ownership === "resale" && !manufacturer) {
    return { error: "Resale products must name the original manufacturer." };
  }
  if (manufacturer && manufacturer.length > 120) return { error: "Manufacturer name is too long." };

  const priceNaira = Number.parseInt(text(formData, "price_naira").replace(/[^\d]/g, ""), 10);
  if (!Number.isFinite(priceNaira) || priceNaira < 1) return { error: "Enter a price in naira." };
  if (priceNaira > 100_000_000) return { error: "That price looks too large. Check the amount." };

  const priceSourceInput = text(formData, "price_source") as ProductValues["price_source"];
  const priceSource = priceSources.includes(priceSourceInput)
    ? priceSourceInput
    : ownership === "own_brand"
      ? "owner_list"
      : "reference";

  const shortDescription = text(formData, "short_description");
  if (!shortDescription) return { error: "Add the short line shown on product cards." };
  if (shortDescription.length > 200) return { error: "The short line must be 200 characters or less." };

  const description = text(formData, "description");
  if (description.length < 10) return { error: "Add a description of at least 10 characters." };
  if (description.length > 5000) return { error: "The description must be 5000 characters or less." };

  const sizeLabel = text(formData, "size_label") || null;
  if (sizeLabel && sizeLabel.length > 40) return { error: "The pack size must be 40 characters or less." };

  const sizeNote = text(formData, "size_note") || null;
  if (sizeNote && sizeNote.length > 300) return { error: "The size note must be 300 characters or less." };

  const slug = slugOverride ?? text(formData, "slug") ?? "";
  const cleanSlug = slug ? slugify(slug) : slugify(name);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(cleanSlug)) {
    return { error: "The web address can only use lowercase letters, numbers and hyphens." };
  }

  const stockQuantity = integer(formData, "stock_quantity", 0);
  const lowThreshold = integer(formData, "low_stock_threshold", 3);
  if (stockQuantity < 0 || stockQuantity > 1_000_000) return { error: "Enter a stock quantity of zero or more." };
  if (lowThreshold < 0 || lowThreshold > 10_000) return { error: "Enter a low stock level of zero or more." };

  return {
    values: {
      slug: cleanSlug,
      name,
      category,
      ownership,
      manufacturer_name: manufacturer,
      size_label: sizeLabel,
      size_note: sizeNote,
      short_description: shortDescription,
      description,
      price_kobo: priceNaira * 100,
      price_source: priceSource,
      track_stock: checkbox(formData, "track_stock"),
      stock_quantity: stockQuantity,
      low_stock_threshold: lowThreshold,
      is_active: checkbox(formData, "is_active"),
      is_featured: checkbox(formData, "is_featured"),
      sort_order: Math.max(0, Math.min(999, integer(formData, "sort_order", 0))),
    },
  };
}

type StagedImage = {
  path: string;
  width: number;
  height: number;
  isCover: boolean;
};

/** Photos uploaded on the create screen, passed as JSON in the hidden "images" field. */
function readStagedImages(formData: FormData): StagedImage[] {
  const raw = text(formData, "images");
  if (!raw) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];

  const images: StagedImage[] = [];
  for (const item of parsed.slice(0, 12)) {
    if (!item || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;
    const path = typeof record.path === "string" ? record.path.trim() : "";
    const width = Math.round(Number(record.width));
    const height = Math.round(Number(record.height));

    if (!/^[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9._-]+$/.test(path)) continue;
    if (!Number.isFinite(width) || width < 1 || !Number.isFinite(height) || height < 1) continue;

    images.push({ path, width, height, isCover: record.isCover === true });
  }
  return images;
}

async function attachStagedImages(
  supabase: Awaited<ReturnType<typeof createServerSupabase>>,
  productId: string,
  productName: string,
  formData: FormData,
) {
  const staged = readStagedImages(formData);
  if (!staged.length) return;

  const coverIndex = Math.max(0, staged.findIndex((image) => image.isCover));
  const now = new Date().toISOString();
  const rows = staged.map((image, index) => ({
    product_id: productId,
    storage_path: image.path,
    kind: "original" as const,
    alt_text: `${productName} photo`.slice(0, 200),
    width: image.width,
    height: image.height,
    approval_status: "approved" as const,
    approved_at: now,
    sort_order: index,
    is_cover: index === coverIndex,
  }));

  const { error } = await supabase.from("product_images").insert(rows);
  if (error) console.error("[admin] attach new product photos failed", error.message);
}

function revalidateCatalogue(slug: string, category: string) {
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath(categoryPaths[category] ?? "/shop");
  revalidatePath(`/product/${slug}`);
  revalidatePath("/admin/products");
  revalidatePath("/admin/stock");
}

function friendlyDatabaseError(message: string): string {
  if (message.includes("products_slug_key")) return "That web address is already used by another product.";
  if (message.includes("products_resale_needs_manufacturer")) return "Resale products must name the original manufacturer.";
  if (message.includes("row-level security")) return "The database refused the change. Sign in again with your authenticator code.";
  return "Could not save the product. Check the fields and try again.";
}

export async function createProductAction(
  _previous: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();

  const parsed = readProduct(formData);
  if ("error" in parsed) return { error: parsed.error };
  const { values } = parsed;
  const { category: categorySlug, ...productFields } = values;

  const supabase = await createServerSupabase();
  const { data: categoryRow } = await supabase
    .from("categories")
    .select("id")
    .eq("slug", categorySlug)
    .maybeSingle();

  if (!categoryRow?.id) return { error: "The category could not be found." };

  const { data: created, error } = await supabase
    .from("products")
    .insert({
      ...productFields,
      category_id: categoryRow.id,
    })
    .select("id")
    .single();

  if (error || !created?.id) {
    console.error("[admin] create product failed", error?.message);
    return { error: friendlyDatabaseError(error?.message ?? "") };
  }

  await attachStagedImages(supabase, created.id, values.name, formData);

  revalidateCatalogue(values.slug, categorySlug);
  redirect(`/admin/products/${values.slug}?created=1`);
}

export async function saveProductAction(
  _previous: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();

  const slug = slugify(text(formData, "slug"));
  if (!slug) return { error: "The product address is missing." };

  const parsed = readProduct(formData, slug);
  if ("error" in parsed) return { error: parsed.error };
  const { values } = parsed;
  const { category, ...productFields } = values;

  const supabase = await createServerSupabase();
  const { error } = await supabase.from("products").update(productFields).eq("slug", slug);

  if (error) {
    console.error("[admin] save product failed", error.message);
    return { error: friendlyDatabaseError(error.message) };
  }

  revalidateCatalogue(slug, category);
  return { ok: true };
}

export async function archiveProductAction(formData: FormData) {
  await requireAdmin();
  const slug = slugify(text(formData, "slug"));
  const category = text(formData, "category");
  if (!slug) return;

  const supabase = await createServerSupabase();
  const { error } = await supabase
    .from("products")
    .update({ archived_at: new Date().toISOString(), is_active: false })
    .eq("slug", slug);

  if (error) console.error("[admin] archive product failed", error.message);
  revalidateCatalogue(slug, category);
  redirect("/admin/products");
}

export async function restoreProductAction(formData: FormData) {
  await requireAdmin();
  const slug = slugify(text(formData, "slug"));
  const category = text(formData, "category");
  if (!slug) return;

  const supabase = await createServerSupabase();
  const { error } = await supabase
    .from("products")
    .update({ archived_at: null, is_active: true })
    .eq("slug", slug);

  if (error) console.error("[admin] restore product failed", error.message);
  revalidateCatalogue(slug, category);
  redirect(`/admin/products/${slug}`);
}

export async function updateStockAction(formData: FormData) {
  await requireAdmin();
  const slug = slugify(text(formData, "slug"));
  if (!slug) return;

  const quantity = Math.max(0, Math.min(1_000_000, integer(formData, "stock_quantity", 0)));
  const threshold = Math.max(0, Math.min(10_000, integer(formData, "low_stock_threshold", 3)));
  const tracked = checkbox(formData, "track_stock");
  const category = text(formData, "category");

  const supabase = await createServerSupabase();
  const { error } = await supabase
    .from("products")
    .update({ stock_quantity: quantity, low_stock_threshold: threshold, track_stock: tracked })
    .eq("slug", slug);

  if (error) console.error("[admin] update stock failed", error.message);
  revalidateCatalogue(slug, category);
  revalidatePath("/admin/stock");
}

export async function registerImageAction(input: {
  slug: string;
  path: string;
  alt: string;
  width: number;
  height: number;
  setCover?: boolean;
}): Promise<{ error?: string }> {
  await requireAdmin();

  const slug = slugify(input.slug);
  const path = input.path.trim();
  const alt = input.alt.trim().slice(0, 200);
  const width = Math.round(Number(input.width));
  const height = Math.round(Number(input.height));

  if (!slug || !path) return { error: "The upload did not finish. Try again." };
  if (!/^[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9._-]+$/.test(path)) {
    return { error: "That file location is not allowed." };
  }
  if (!Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1) {
    return { error: "The image size could not be read. Try a different photo." };
  }

  const supabase = await createServerSupabase();
  const { data: product, error: productError } = await supabase
    .from("products")
    .select("id,categories!inner(slug)")
    .eq("slug", slug)
    .maybeSingle();

  if (productError || !product) return { error: "The product could not be found." };

  const { data: existing } = await supabase
    .from("product_images")
    .select("id")
    .eq("product_id", product.id);

  const { error } = await supabase.from("product_images").insert({
    product_id: product.id,
    storage_path: path,
    kind: "original",
    alt_text: alt || slug,
    width,
    height,
    approval_status: "approved",
    approved_at: new Date().toISOString(),
    sort_order: existing?.length ?? 0,
    is_cover: Boolean(input.setCover) || !existing?.length,
  });

  if (error) {
    console.error("[admin] register image failed", error.message);
    return { error: "The photo uploaded but could not be attached. Try again." };
  }

  if (input.setCover) {
    await supabase
      .from("product_images")
      .update({ is_cover: false })
      .eq("product_id", product.id)
      .neq("storage_path", path);
  }

  revalidateCatalogue(slug, "");
  revalidatePath(`/admin/products/${slug}`);
  return {};
}

export async function setCoverImageAction(formData: FormData) {
  await requireAdmin();
  const slug = slugify(text(formData, "slug"));
  const imageId = text(formData, "image_id");
  const productId = text(formData, "product_id");
  if (!slug || !imageId || !productId) return;

  const supabase = await createServerSupabase();
  await supabase.from("product_images").update({ is_cover: false }).eq("product_id", productId);
  const { error } = await supabase
    .from("product_images")
    .update({ is_cover: true, approval_status: "approved" })
    .eq("id", imageId)
    .eq("product_id", productId);

  if (error) console.error("[admin] set cover failed", error.message);
  revalidateCatalogue(slug, "");
  revalidatePath(`/admin/products/${slug}`);
}

export async function updateImageAltAction(formData: FormData) {
  await requireAdmin();
  const slug = slugify(text(formData, "slug"));
  const imageId = text(formData, "image_id");
  const alt = text(formData, "alt_text").slice(0, 200);
  if (!slug || !imageId) return;

  const supabase = await createServerSupabase();
  const { error } = await supabase
    .from("product_images")
    .update({ alt_text: alt })
    .eq("id", imageId);

  if (error) console.error("[admin] update image alt failed", error.message);
  revalidateCatalogue(slug, "");
  revalidatePath(`/admin/products/${slug}`);
}

export async function setImageVisibilityAction(formData: FormData) {
  await requireAdmin();
  const slug = slugify(text(formData, "slug"));
  const imageId = text(formData, "image_id");
  const hidden = text(formData, "hidden") === "true";
  if (!slug || !imageId) return;

  const supabase = await createServerSupabase();
  const { error } = await supabase
    .from("product_images")
    .update({
      approval_status: hidden ? "rejected" : "approved",
      approved_at: hidden ? null : new Date().toISOString(),
    })
    .eq("id", imageId);

  if (error) console.error("[admin] image visibility failed", error.message);
  revalidateCatalogue(slug, "");
  revalidatePath(`/admin/products/${slug}`);
}
