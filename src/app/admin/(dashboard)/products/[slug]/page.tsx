import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";
import { SubmitButton } from "@/components/admin/submit-button";
import { loadAdminProduct } from "@/lib/admin/products";
import { ProductEditor } from "../product-editor";
import { archiveProductAction, restoreProductAction, saveProductAction } from "../actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Edit product",
  robots: { index: false, follow: false },
};

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ created?: string }>;
};

export default async function EditProductPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { created } = await searchParams;
  const product = await loadAdminProduct(slug);

  if (!product) notFound();

  const archived = Boolean(product.archived_at);

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/admin/products"
          className="text-xs font-semibold uppercase tracking-wide text-muted underline underline-offset-4 hover:text-black"
        >
          Back to products
        </Link>
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl leading-[1.05] md:text-5xl">{product.name}</h1>
            <p className="mt-2 font-mono text-xs text-muted">/product/{product.slug}</p>
          </div>
          <Link
            href={`/product/${product.slug}`}
            target="_blank"
            className="inline-flex min-h-10 items-center rounded-sm border border-black/25 px-4 text-[0.6875rem] font-semibold uppercase tracking-wide transition-colors hover:border-black hover:bg-black hover:text-cream"
          >
            View on storefront
          </Link>
        </div>
      </div>

      {archived ? (
        <div className="rounded-2xl border border-red-300 bg-red-50 p-5 text-sm text-red-900">
          <p className="font-semibold">This product is archived.</p>
          <p className="mt-1 leading-relaxed">
            It is hidden from the storefront and removed from the shop. Restore it to make it
            visible again, then check its photos and stock.
          </p>
          <form action={restoreProductAction} className="mt-4">
            <input type="hidden" name="slug" value={product.slug} />
            <input type="hidden" name="category" value={product.category} />
            <SubmitButton size="sm" pendingText="Restoring...">
              Restore product
            </SubmitButton>
          </form>
        </div>
      ) : null}

      <ProductEditor
        product={product}
        action={saveProductAction}
        created={created === "1"}
      />

      {!archived ? (
        <section className="rounded-2xl border border-line bg-cream p-5 md:p-6">
          <h2 className="font-display text-2xl">Archive</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Archiving hides the product from the storefront without deleting it. Orders that
            already contain it keep their record. You can restore it at any time.
          </p>
          <form action={archiveProductAction} className="mt-4">
            <input type="hidden" name="slug" value={product.slug} />
            <input type="hidden" name="category" value={product.category} />
            <ConfirmSubmit
              variant="outline"
              size="sm"
              message={`Archive ${product.name}? It will be hidden from the storefront.`}
            >
              Archive product
            </ConfirmSubmit>
          </form>
        </section>
      ) : null}
    </div>
  );
}
