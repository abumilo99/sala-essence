/**
 * Public URL for an object in Supabase Storage.
 *
 * Paths that are already absolute or site-relative (the original local photos) are returned
 * unchanged, so old and newly uploaded images can sit side by side on one product.
 */
export function publicStorageUrl(path: string, bucket = "product-images"): string {
  const clean = path.trim();
  if (!clean) return "";
  if (/^(https?:)?\/\//.test(clean) || clean.startsWith("/")) return clean;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "") ?? "";
  const encoded = clean.split("/").map(encodeURIComponent).join("/");
  return `${supabaseUrl}/storage/v1/object/public/${bucket}/${encoded}`;
}
