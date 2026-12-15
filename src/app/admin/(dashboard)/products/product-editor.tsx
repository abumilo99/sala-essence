"use client";

import Image from "next/image";
import { useActionState, useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { SubmitButton } from "@/components/admin/submit-button";
import {
  checkboxClass,
  helpClass,
  inputClass,
  labelClass,
  panelClass,
  selectClass,
  textareaClass,
} from "@/components/admin/form-styles";
import type { AdminProduct, AdminProductImage } from "@/lib/admin/products";
import { publicStorageUrl } from "@/lib/image-url";
import { slugify } from "@/lib/slug";
import { createBrowserSupabase } from "@/lib/supabase/client";
import {
  registerImageAction,
  setCoverImageAction,
  setImageVisibilityAction,
  updateImageAltAction,
  type ProductFormState,
} from "./actions";

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint ? <p className={helpClass}>{hint}</p> : null}
    </div>
  );
}

export function ProductEditor({
  product,
  action,
  created = false,
}: {
  product?: AdminProduct;
  action: (state: ProductFormState, formData: FormData) => Promise<ProductFormState>;
  created?: boolean;
}) {
  const [state, formAction] = useActionState(action, {} as ProductFormState);
  const isEdit = Boolean(product);

  return (
    <div className="space-y-8">
      <form action={formAction} className="space-y-6">
        {isEdit ? <input type="hidden" name="slug" value={product!.slug} /> : null}

        {state.error ? (
          <p role="alert" className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
            {state.error}
          </p>
        ) : null}
        {state.ok || created ? (
          <p role="status" className="rounded-md border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-900">
            {state.ok
              ? "Product saved. The storefront has been refreshed."
              : "Product created. Add more photos below if you need them."}
          </p>
        ) : null}

        <section className={panelClass}>
          <h2 className="font-display text-2xl">Basics</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <Field label="Product name" htmlFor="name">
              <input id="name" name="name" required defaultValue={product?.name ?? ""} className={inputClass} />
            </Field>

            <Field label="Category" htmlFor="category">
              <select id="category" name="category" defaultValue={product?.category ?? "hair-care"} className={selectClass}>
                <option value="hair-care">Hair care (own brand)</option>
                <option value="perfume">Perfume (resale)</option>
                <option value="skincare">Skincare (resale)</option>
              </select>
            </Field>

            <Field label="Ownership" htmlFor="ownership" hint="Hair care is SÀLÀ ESSENCE's own brand. Perfume and skincare are resale and keep their original branding.">
              <select id="ownership" name="ownership" defaultValue={product?.ownership ?? "own_brand"} className={selectClass}>
                <option value="own_brand">Own brand (made by SÀLÀ ESSENCE)</option>
                <option value="resale">Curated resale (external brand)</option>
              </select>
            </Field>

            <Field label="Manufacturer" htmlFor="manufacturer_name" hint="Required for resale. Own brand is always recorded as SÀLÀ ESSENCE.">
              <input
                id="manufacturer_name"
                name="manufacturer_name"
                defaultValue={product?.ownership === "resale" ? (product?.manufacturer_name ?? "") : ""}
                className={inputClass}
                placeholder="e.g. Lattafa, Estelin, Face Facts"
              />
            </Field>

            {isEdit ? (
              <Field label="Web address" htmlFor="slug_display" hint="Fixed after creation so existing links keep working.">
                <input id="slug_display" value={product!.slug} disabled className={inputClass} />
              </Field>
            ) : (
              <Field label="Web address (optional)" htmlFor="slug" hint="Leave blank to build it from the product name.">
                <input id="slug" name="slug" className={inputClass} placeholder="hair-shampoo" />
              </Field>
            )}

            <Field label="Display order" htmlFor="sort_order" hint="Lower numbers appear first in the shop and on the home page.">
              <input
                id="sort_order"
                name="sort_order"
                type="number"
                min={0}
                max={999}
                defaultValue={product?.sort_order ?? 50}
                className={inputClass}
              />
            </Field>
          </div>
        </section>

        <section className={panelClass}>
          <h2 className="font-display text-2xl">Copy, size and price</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <Field label="Short line on cards" htmlFor="short_description" hint="One short phrase, up to 200 characters.">
              <input
                id="short_description"
                name="short_description"
                required
                maxLength={200}
                defaultValue={product?.short_description ?? ""}
                className={inputClass}
              />
            </Field>

            <Field label="Size on pack" htmlFor="size_label" hint="Leave empty for perfume (sizes are never shown for perfume).">
              <input
                id="size_label"
                name="size_label"
                defaultValue={product?.size_label ?? ""}
                className={inputClass}
                placeholder="e.g. 250 ml, 250 g"
              />
            </Field>

            <Field label="Size note" htmlFor="size_note" hint="Optional note shown on the product page.">
              <textarea
                id="size_note"
                name="size_note"
                rows={2}
                defaultValue={product?.size_note ?? ""}
                className={textareaClass}
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Price (naira)" htmlFor="price_naira">
                <input
                  id="price_naira"
                  name="price_naira"
                  required
                  inputMode="numeric"
                  defaultValue={product ? String(Math.round(product.price_kobo / 100)) : ""}
                  className={inputClass}
                  placeholder="3500"
                />
              </Field>
              <Field label="Price label" htmlFor="price_source" hint="Owner list = confirmed. Reference = to be confirmed.">
                <select
                  id="price_source"
                  name="price_source"
                  defaultValue={product?.price_source ?? "owner_list"}
                  className={selectClass}
                >
                  <option value="owner_list">Confirmed price</option>
                  <option value="reference">Reference price</option>
                </select>
              </Field>
            </div>

            <div className="md:col-span-2">
              <Field label="Description" htmlFor="description" hint="Shown on the product page. Use only facts from the pack or the owner.">
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={5}
                  defaultValue={product?.description ?? ""}
                  className={textareaClass}
                />
              </Field>
            </div>
          </div>
        </section>

        <section className={panelClass}>
          <h2 className="font-display text-2xl">Stock and visibility</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            <label className="flex items-start gap-3 rounded-md border border-line bg-white p-4 md:col-span-3">
              <input
                type="checkbox"
                name="track_stock"
                defaultChecked={product?.track_stock ?? false}
                className={`${checkboxClass} mt-0.5`}
              />
              <span className="text-sm">
                <span className="font-semibold">Track stock for this product</span>
                <span className="mt-1 block text-xs leading-relaxed text-muted">
                  When on, the storefront shows the quantity, sold out products cannot be added to
                  the cart, and confirming an order reduces the quantity. Leave off to keep the
                  current behaviour where stock is agreed on WhatsApp.
                </span>
              </span>
            </label>

            <Field label="Quantity in stock" htmlFor="stock_quantity" hint="Used only when stock tracking is on.">
              <input
                id="stock_quantity"
                name="stock_quantity"
                type="number"
                min={0}
                max={1000000}
                defaultValue={product?.stock_quantity ?? 0}
                className={inputClass}
              />
            </Field>

            <Field label="Low stock level" htmlFor="low_stock_threshold" hint="Shows 'Only N left' at or below this number.">
              <input
                id="low_stock_threshold"
                name="low_stock_threshold"
                type="number"
                min={0}
                max={10000}
                defaultValue={product?.low_stock_threshold ?? 3}
                className={inputClass}
              />
            </Field>
          </div>

          <div className="mt-5 flex flex-wrap gap-6">
            <label className="flex items-center gap-2.5 text-sm">
              <input type="checkbox" name="is_active" defaultChecked={product?.is_active ?? true} className={checkboxClass} />
              Visible on the storefront
            </label>
            <label className="flex items-center gap-2.5 text-sm">
              <input type="checkbox" name="is_featured" defaultChecked={product?.is_featured ?? false} className={checkboxClass} />
              Featured
            </label>
          </div>
        </section>

        {!isEdit ? <NewImages /> : null}

        <div className="flex flex-wrap items-center gap-3">
          <SubmitButton pendingText="Saving...">{isEdit ? "Save changes" : "Create product"}</SubmitButton>
          <span className="text-xs text-muted">
            Changes go live as soon as you save.
          </span>
        </div>
      </form>

      {isEdit && product ? <ImageManager product={product} /> : null}
    </div>
  );
}

const categorySlugs = ["hair-care", "perfume", "skincare"] as const;

type StagedImage = {
  path: string;
  width: number;
  height: number;
  isCover: boolean;
};

/**
 * Photos while a product is being created. Each photo is uploaded to storage right away and
 * listed in a hidden field; the create action attaches them to the new product in one step.
 */
function NewImages() {
  const fileInput = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<StagedImage[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    const form = event.currentTarget.form;
    if (!file || !form) return;

    setError(null);

    const data = new FormData(form);
    const category = String(data.get("category") ?? "");
    const name = String(data.get("name") ?? "").trim();
    const slug = slugify(String(data.get("slug") ?? "") || name);

    if (!categorySlugs.includes(category as (typeof categorySlugs)[number])) {
      setError("Choose a category first, then add photos.");
      return;
    }
    if (!slug) {
      setError("Type the product name first, then add photos.");
      return;
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Use a JPG, PNG or WebP photo.");
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setError("That photo is larger than 8 MB. Resize it and try again.");
      return;
    }

    setBusy(true);
    try {
      const dims = await readDimensions(file);
      const extension =
        file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
      const path = `${category}/${slug}/${crypto.randomUUID()}.${extension}`;

      const supabase = createBrowserSupabase();
      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(path, file, { contentType: file.type, upsert: false });

      if (uploadError) {
        setError(
          uploadError.message.toLowerCase().includes("policy") ||
            uploadError.message.toLowerCase().includes("row-level")
            ? "The upload was refused. Sign in again with your authenticator code and retry."
            : "Could not upload the photo. Check your connection and try again.",
        );
        return;
      }

      setImages((current) => [
        ...current,
        { path, width: dims.width, height: dims.height, isCover: current.length === 0 },
      ]);
      if (fileInput.current) fileInput.current.value = "";
    } catch (uploadFailure) {
      setError(
        uploadFailure instanceof Error ? uploadFailure.message : "Could not upload the photo.",
      );
    } finally {
      setBusy(false);
    }
  }

  function makeCover(index: number) {
    setImages((current) =>
      current.map((image, position) => ({ ...image, isCover: position === index })),
    );
  }

  function remove(index: number) {
    setImages((current) => {
      const next = current.filter((_, position) => position !== index);
      if (next.some((image) => image.isCover)) return next;
      return next.map((image, position) =>
        position === 0 ? { ...image, isCover: true } : image,
      );
    });
  }

  return (
    <section className={panelClass}>
      <h2 className="font-display text-2xl">Photos</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Add photos now and they are attached when you create the product. The first photo becomes
        the cover shown on the shop and home page. Original files are never overwritten.
      </p>

      <input
        type="hidden"
        name="images"
        value={JSON.stringify(
          images.map(({ path, width, height, isCover }) => ({ path, width, height, isCover })),
        )}
      />

      <div className="mt-5 rounded-xl border border-dashed border-line bg-white/60 p-5">
        <label htmlFor="new-photo-upload" className={labelClass}>
          Add a photo
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            ref={fileInput}
            id="new-photo-upload"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleUpload}
            disabled={busy}
            className="block w-full text-sm text-muted file:mr-4 file:rounded-sm file:border-0 file:bg-black file:px-4 file:py-2.5 file:text-xs file:font-semibold file:uppercase file:tracking-wide file:text-cream hover:file:bg-brand hover:file:text-black"
          />
          {busy ? <span className="text-xs text-muted">Uploading...</span> : null}
        </div>
        <p className={helpClass}>
          JPG, PNG or WebP, up to 8 MB. You can add more photos after saving.
        </p>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </p>
      ) : null}

      {images.length ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image, index) => (
            <div key={image.path} className="rounded-xl border border-line bg-white p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-sand">
                <Image
                  src={publicStorageUrl(image.path)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 200px, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {image.isCover ? (
                  <span className="rounded-full bg-brand px-2.5 py-1 text-[0.5625rem] font-semibold uppercase tracking-[0.1em] text-black">
                    Cover photo
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => makeCover(index)}
                    className="rounded-sm border border-black/25 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-wide hover:border-black"
                  >
                    Make cover
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="text-[0.625rem] font-semibold uppercase tracking-wide text-muted underline underline-offset-4 hover:text-black"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-5 text-sm text-muted">
          No photos yet. The product stays hidden from the storefront until it has a cover photo.
        </p>
      )}
    </section>
  );
}

function readDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new window.Image();
    image.onload = () => {
      const size = { width: image.naturalWidth, height: image.naturalHeight };
      URL.revokeObjectURL(url);
      resolve(size);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("The image could not be read."));
    };
    image.src = url;
  });
}

function ImageManager({ product }: { product: AdminProduct }) {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    setNotice(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Use a JPG, PNG or WebP photo.");
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setError("That photo is larger than 8 MB. Resize it and try again.");
      return;
    }

    setBusy(true);
    try {
      const dims = await readDimensions(file);
      const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
      const path = `${product.category}/${product.slug}/${crypto.randomUUID()}.${extension}`;

      const supabase = createBrowserSupabase();
      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(path, file, { contentType: file.type, upsert: false });

      if (uploadError) {
        setError(
          uploadError.message.toLowerCase().includes("policy") || uploadError.message.toLowerCase().includes("row-level")
            ? "The upload was refused. Sign in again with your authenticator code and retry."
            : "Could not upload the photo. Check your connection and try again.",
        );
        return;
      }

      const result = await registerImageAction({
        slug: product.slug,
        path,
        alt: `${product.name} photo`,
        width: dims.width,
        height: dims.height,
        setCover: false,
      });

      if (result.error) {
        setError(result.error);
        return;
      }

      setNotice("Photo added. Use 'Make cover' to show it on cards and the product page.");
      if (fileInput.current) fileInput.current.value = "";
      router.refresh();
    } catch (uploadFailure) {
      setError(uploadFailure instanceof Error ? uploadFailure.message : "Could not upload the photo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={panelClass}>
      <h2 className="font-display text-2xl">Photos</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Original photos are never overwritten. Each upload is a new file in storage, kept with its
        own record. Hide a photo to remove it from the storefront without losing the file.
      </p>

      <div className="mt-5 rounded-xl border border-dashed border-line bg-white/60 p-5">
        <label htmlFor="photo-upload" className={labelClass}>
          Add a photo
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            ref={fileInput}
            id="photo-upload"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleUpload}
            disabled={busy}
            className="block w-full text-sm text-muted file:mr-4 file:rounded-sm file:border-0 file:bg-black file:px-4 file:py-2.5 file:text-xs file:font-semibold file:uppercase file:tracking-wide file:text-cream hover:file:bg-brand hover:file:text-black"
          />
          {busy ? <span className="text-xs text-muted">Uploading...</span> : null}
        </div>
        <p className={helpClass}>JPG, PNG or WebP, up to 8 MB. Photos are approved as soon as you upload them.</p>
      </div>

      {error ? (
        <p role="alert" className="mt-4 rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      ) : null}
      {notice ? (
        <p role="status" className="mt-4 rounded-md border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-900">
          {notice}
        </p>
      ) : null}

      <div className="mt-6 space-y-4">
        {product.images.length === 0 ? (
          <p className="text-sm text-muted">
            No photos yet. The product is hidden from the storefront until it has an approved
            cover photo.
          </p>
        ) : (
          product.images.map((image) => <ImageRow key={image.id} image={image} product={product} />)
        )}
      </div>
    </section>
  );
}

function ImageRow({ image, product }: { image: AdminProductImage; product: AdminProduct }) {
  const hidden = image.approval_status !== "approved";
  const url = publicStorageUrl(image.storage_path);

  return (
    <div className="grid gap-4 rounded-xl border border-line bg-white p-4 sm:grid-cols-[120px_1fr]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-sand">
        <Image src={url} alt={image.alt_text || product.name} fill sizes="120px" className="object-cover" />
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-[0.625rem] font-semibold uppercase tracking-[0.12em]">
          {image.is_cover ? (
            <span className="rounded-full bg-brand px-2.5 py-1 text-black">Cover photo</span>
          ) : null}
          {hidden ? (
            <span className="rounded-full bg-black px-2.5 py-1 text-cream">Hidden from storefront</span>
          ) : (
            <span className="rounded-full bg-sand px-2.5 py-1 text-muted">Visible</span>
          )}
        </div>

        <form action={updateImageAltAction} className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <input type="hidden" name="slug" value={product.slug} />
          <input type="hidden" name="image_id" value={image.id} />
          <div className="flex-1">
            <label htmlFor={`alt-${image.id}`} className={labelClass}>
              Image description (alt text)
            </label>
            <input
              id={`alt-${image.id}`}
              name="alt_text"
              defaultValue={image.alt_text}
              maxLength={200}
              className={`${inputClass} mt-1.5`}
            />
          </div>
          <SubmitButton variant="outline" size="sm" pendingText="Saving...">
            Save text
          </SubmitButton>
        </form>

        <div className="flex flex-wrap gap-2">
          {!image.is_cover ? (
            <form action={setCoverImageAction}>
              <input type="hidden" name="slug" value={product.slug} />
              <input type="hidden" name="product_id" value={product.id} />
              <input type="hidden" name="image_id" value={image.id} />
              <SubmitButton variant="outline" size="sm" pendingText="Updating...">
                Make cover
              </SubmitButton>
            </form>
          ) : null}

          {!image.is_cover ? (
            <form action={setImageVisibilityAction}>
              <input type="hidden" name="slug" value={product.slug} />
              <input type="hidden" name="image_id" value={image.id} />
              <input type="hidden" name="hidden" value={hidden ? "false" : "true"} />
              <SubmitButton variant="outline" size="sm" pendingText="Updating...">
                {hidden ? "Show on storefront" : "Hide photo"}
              </SubmitButton>
            </form>
          ) : (
            <span className="text-xs text-muted">
              The cover photo cannot be hidden. Choose another cover first.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
