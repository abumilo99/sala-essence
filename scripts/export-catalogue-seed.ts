/**
 * Exports the current static catalogue to SQL so the 23 live products can be
 * loaded into Supabase exactly as they are: same names, prices, sizes, notes,
 * image paths and prices sources. No product, price or description is
 * invented here; this script only transcribes `src/lib/catalogue.ts`.
 *
 * Usage: npx tsx scripts/export-catalogue-seed.ts
 * Writes:
 *   supabase/seed/catalogue_seed.sql
 *   supabase/apply/phase5_step1.sql  (migration + seed, for the SQL editor)
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { products } from "../src/lib/catalogue";

const root = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(root, "public");

function sqlText(value: string | null | undefined): string {
  if (value === null || value === undefined) return "null::text";
  return `'${value.replace(/'/g, "''")}'`;
}

function jpegSize(bytes: Buffer, file: string): { width: number; height: number } {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    throw new Error(`Not a JPEG: ${file}`);
  }
  let offset = 2;
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = bytes[offset + 1];
    if (
      marker !== undefined &&
      marker >= 0xc0 &&
      marker <= 0xcf &&
      marker !== 0xc4 &&
      marker !== 0xc8 &&
      marker !== 0xcc
    ) {
      return {
        height: bytes.readUInt16BE(offset + 5),
        width: bytes.readUInt16BE(offset + 7),
      };
    }
    const length = bytes.readUInt16BE(offset + 2);
    offset += 2 + length;
  }
  throw new Error(`Could not read JPEG size: ${file}`);
}

type ImageFacts = { width: number; height: number; sha256: string };

function imageFacts(imagePath: string): ImageFacts {
  const file = path.join(publicDir, imagePath.replace(/^\/+/, ""));
  const bytes = fs.readFileSync(file);
  const size = jpegSize(bytes, file);
  return {
    ...size,
    sha256: crypto.createHash("sha256").update(bytes).digest("hex"),
  };
}

const productLines: string[] = [];
const imageLines: string[] = [];

products.forEach((product, index) => {
  const manufacturer = product.manufacturer ?? (product.ownership === "own_brand" ? "SÀLÀ ESSENCE" : null);
  const priceSource =
    product.priceSource ?? (product.ownership === "own_brand" ? "owner_list" : "reference");
  const facts = imageFacts(product.image);
  const imageKind = product.image.includes("/processed/") ? "processed" : "original";

  productLines.push(
    [
      sqlText(product.slug),
      sqlText(product.name),
      sqlText(product.category),
      sqlText(product.ownership),
      sqlText(manufacturer),
      sqlText(product.size),
      sqlText(product.note),
      sqlText(product.description),
      String(product.priceNaira * 100),
      sqlText(priceSource),
      String(index),
      sqlText(product.sizeNote),
    ].join(", "),
  );

  imageLines.push(
    [
      sqlText(product.slug),
      sqlText(product.image),
      sqlText(imageKind),
      sqlText(product.imageAlt),
      String(facts.width),
      String(facts.height),
      sqlText(facts.sha256),
      sqlText(product.position),
      sqlText(product.imageNote),
    ].join(", "),
  );
});

const seed = `-- Catalogue seed generated from src/lib/catalogue.ts on ${new Date().toISOString().slice(0, 10)}.
-- Do not edit by hand: change the source file and re-run scripts/export-catalogue-seed.ts.
-- Transcribes ${products.length} products with their current prices, sizes, notes and images.
-- Stock is left at 0 (not tracked yet); the storefront stock display arrives later in Phase 5.

insert into public.products (
  slug,
  name,
  category_id,
  ownership,
  manufacturer_name,
  size_label,
  short_description,
  description,
  price_kobo,
  price_source,
  stock_quantity,
  low_stock_threshold,
  is_active,
  is_featured,
  sort_order,
  size_note
)
select
  v.slug,
  v.name,
  c.id,
  v.ownership::public.product_ownership,
  v.manufacturer,
  v.size_label,
  v.short_description,
  v.description,
  v.price_kobo::integer,
  v.price_source,
  0,
  3,
  true,
  false,
  v.sort_order::smallint,
  v.size_note
from (values
${productLines.map((line) => `  (${line})`).join(",\n")}
) as v(
  slug,
  name,
  category_slug,
  ownership,
  manufacturer,
  size_label,
  short_description,
  description,
  price_kobo,
  price_source,
  sort_order,
  size_note
)
join public.categories c on c.slug = v.category_slug
on conflict (slug) do update set
  name = excluded.name,
  category_id = excluded.category_id,
  ownership = excluded.ownership,
  manufacturer_name = excluded.manufacturer_name,
  size_label = excluded.size_label,
  short_description = excluded.short_description,
  description = excluded.description,
  price_kobo = excluded.price_kobo,
  price_source = excluded.price_source,
  size_note = excluded.size_note,
  sort_order = excluded.sort_order;

insert into public.product_images (
  product_id,
  storage_path,
  kind,
  alt_text,
  width,
  height,
  sha256,
  approval_status,
  approved_at,
  sort_order,
  is_cover,
  focal_point,
  note
)
select
  p.id,
  v.storage_path,
  v.kind::public.product_image_kind,
  v.alt_text,
  v.width::integer,
  v.height::integer,
  v.sha256,
  'approved'::public.image_approval_status,
  now(),
  0::smallint,
  true,
  v.focal_point,
  v.note
from (values
${imageLines.map((line) => `  (${line})`).join(",\n")}
) as v(
  slug,
  storage_path,
  kind,
  alt_text,
  width,
  height,
  sha256,
  focal_point,
  note
)
join public.products p on p.slug = v.slug
on conflict (product_id, storage_path) do update set
  kind = excluded.kind,
  alt_text = excluded.alt_text,
  width = excluded.width,
  height = excluded.height,
  sha256 = excluded.sha256,
  approval_status = excluded.approval_status,
  approved_at = excluded.approved_at,
  focal_point = excluded.focal_point,
  note = excluded.note,
  sort_order = excluded.sort_order,
  is_cover = excluded.is_cover;

select
  (select count(*) from public.products) as products,
  (select count(*) from public.product_images) as images;
`;

const seedDir = path.join(root, "supabase", "seed");
fs.mkdirSync(seedDir, { recursive: true });
fs.writeFileSync(path.join(seedDir, "catalogue_seed.sql"), seed);

const migration = fs.readFileSync(
  path.join(root, "supabase", "migrations", "20261214090000_catalogue_admin_fields.sql"),
  "utf8",
);
const applyDir = path.join(root, "supabase", "apply");
fs.mkdirSync(applyDir, { recursive: true });
fs.writeFileSync(
  path.join(applyDir, "phase5_step1.sql"),
  `-- Phase 5 step 1: catalogue fields and seed. Generated by scripts/export-catalogue-seed.ts.
-- Run this once in the Supabase SQL editor for project bejcsivuktweczfqmuri.
-- Safe to re-run: columns use IF NOT EXISTS and rows upsert on slug.

begin;

${migration.trim()}

${seed.trim()}

commit;
`,
);

console.log(`Wrote ${products.length} products to supabase/seed/catalogue_seed.sql`);
console.log("Wrote supabase/apply/phase5_step1.sql");
