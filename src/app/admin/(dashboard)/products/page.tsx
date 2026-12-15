import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { loadAdminProducts, type AdminProduct } from "@/lib/admin/products";
import { formatNaira } from "@/lib/catalogue";
import { publicStorageUrl } from "@/lib/image-url";
import { cn } from "@/lib/cn";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products",
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams: Promise<{ category?: string; status?: string; q?: string }>;
};

const categoryLabels: Record<string, string> = {
  "hair-care": "Hair care",
  perfume: "Perfume",
  skincare: "Skincare",
};

const statusFilters = [
  { value: "live", label: "Live" },
  { value: "hidden", label: "Hidden" },
  { value: "archived", label: "Archived" },
  { value: "all", label: "All" },
] as const;

function productStatus(product: AdminProduct): "archived" | "hidden" | "live" {
  if (product.archived_at) return "archived";
  return product.is_active ? "live" : "hidden";
}

function matches(product: AdminProduct, query: string): boolean {
  if (!query) return true;
  const needle = query.toLowerCase();
  return (
    product.name.toLowerCase().includes(needle) || product.slug.toLowerCase().includes(needle)
  );
}

function buildHref(params: { category?: string; status?: string; q?: string }): string {
  const search = new URLSearchParams();
  if (params.category && params.category !== "all") search.set("category", params.category);
  if (params.status && params.status !== "live") search.set("status", params.status);
  if (params.q) search.set("q", params.q);
  const query = search.toString();
  return query ? `/admin/products?${query}` : "/admin/products";
}

export default async function AdminProductsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const category = params.category && categoryLabels[params.category] ? params.category : "all";
  const status = statusFilters.some((item) => item.value === params.status)
    ? params.status!
    : "live";
  const query = (params.q ?? "").trim().slice(0, 80);

  const products = await loadAdminProducts();
  const visible = products.filter((product) => {
    if (category !== "all" && product.category !== category) return false;
    if (status !== "all" && productStatus(product) !== status) return false;
    return matches(product, query);
  });

  const counts = {
    live: products.filter((product) => productStatus(product) === "live").length,
    hidden: products.filter((product) => productStatus(product) === "hidden").length,
    archived: products.filter((product) => productStatus(product) === "archived").length,
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-muted">Catalogue</p>
          <h1 className="mt-3 font-display text-4xl leading-[1.05] md:text-5xl">Products</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Edit copy, prices, sizes and photos, or hide a product from the storefront. Products
            are published as soon as they are live with an approved cover photo.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex min-h-11 items-center justify-center rounded-sm bg-black px-5 text-xs font-semibold uppercase tracking-wide text-cream transition-colors hover:bg-brand hover:text-black"
        >
          New product
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-cream p-4">
          <span className="text-xs uppercase tracking-[0.12em] text-muted">Live</span>
          <span className="mt-1 block font-display text-3xl">{counts.live}</span>
        </div>
        <div className="rounded-2xl border border-line bg-cream p-4">
          <span className="text-xs uppercase tracking-[0.12em] text-muted">Hidden</span>
          <span className="mt-1 block font-display text-3xl">{counts.hidden}</span>
        </div>
        <div className="rounded-2xl border border-line bg-cream p-4">
          <span className="text-xs uppercase tracking-[0.12em] text-muted">Archived</span>
          <span className="mt-1 block font-display text-3xl">{counts.archived}</span>
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-line bg-cream p-4 md:p-5">
        <form method="get" className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {category !== "all" ? <input type="hidden" name="category" value={category} /> : null}
          {status !== "live" ? <input type="hidden" name="status" value={status} /> : null}
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <input
            id="product-search"
            name="q"
            defaultValue={query}
            placeholder="Search by name or web address"
            className="min-h-11 w-full rounded-md border border-line bg-white px-3 text-sm outline-none focus:border-black"
          />
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-black/25 px-5 text-xs font-semibold uppercase tracking-wide transition-colors hover:border-black hover:bg-black hover:text-cream"
          >
            Search
          </button>
          {query ? (
            <Link
              href={buildHref({ category, status })}
              className="text-xs text-muted underline underline-offset-4 hover:text-black"
            >
              Clear
            </Link>
          ) : null}
        </form>

        <div className="flex flex-col gap-3 border-t border-line pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
              Category
            </span>
            {[{ value: "all", label: "All" }, ...Object.entries(categoryLabels).map(([value, label]) => ({ value, label }))].map(
              (item) => (
                <Link
                  key={item.value}
                  href={buildHref({ category: item.value, status, q: query })}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs transition-colors",
                    category === item.value
                      ? "border-black bg-black text-cream"
                      : "border-line bg-white hover:border-black",
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
              Status
            </span>
            {statusFilters.map((item) => (
              <Link
                key={item.value}
                href={buildHref({ category, status: item.value, q: query })}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs transition-colors",
                  status === item.value
                    ? "border-black bg-black text-cream"
                    : "border-line bg-white hover:border-black",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-line bg-cream p-8 text-center">
          <p className="font-display text-2xl">No products here</p>
          <p className="mt-2 text-sm text-muted">
            {products.length === 0
              ? "The catalogue is empty. Apply the database files, or create the first product."
              : "Try another category, status or search."}
          </p>
          {products.length === 0 ? (
            <Link
              href="/admin/products/new"
              className="mt-5 inline-flex min-h-11 items-center rounded-sm bg-black px-5 text-xs font-semibold uppercase tracking-wide text-cream"
            >
              Create a product
            </Link>
          ) : null}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-line bg-cream">
          <div className="hidden grid-cols-[minmax(0,2.4fr)_1fr_1fr_0.8fr_auto] gap-4 border-b border-line px-5 py-3 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted lg:grid">
            <span>Product</span>
            <span>Category</span>
            <span>Price</span>
            <span>Stock</span>
            <span className="text-right">Open</span>
          </div>

          <ul className="divide-y divide-line">
            {visible.map((product) => {
              const cover =
                product.images.find((image) => image.is_cover && image.approval_status === "approved") ??
                product.images.find((image) => image.approval_status === "approved") ??
                null;
              const meta = productStatus(product);
              const published = meta === "live" && Boolean(cover);

              return (
                <li key={product.id}>
                  <Link
                    href={`/admin/products/${product.slug}`}
                    className="grid gap-4 px-4 py-4 transition-colors hover:bg-white/60 sm:px-5 lg:grid-cols-[minmax(0,2.4fr)_1fr_1fr_0.8fr_auto] lg:items-center"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-sand">
                        {cover ? (
                          <Image
                            src={publicStorageUrl(cover.storage_path)}
                            alt=""
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        ) : (
                          <span className="grid h-full place-items-center px-1 text-center text-[0.5625rem] uppercase tracking-wide text-muted">
                            No photo
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium">{product.name}</p>
                        <p className="truncate font-mono text-[0.6875rem] text-muted">
                          {product.slug}
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {meta === "archived" ? (
                            <Badge className="bg-red-100 text-red-800">Archived</Badge>
                          ) : meta === "hidden" ? (
                            <Badge className="bg-sand text-muted">Hidden</Badge>
                          ) : (
                            <Badge className="bg-green-100 text-green-900">Live</Badge>
                          )}
                          {!published && meta === "live" ? (
                            <Badge className="bg-brand text-black">Needs photo</Badge>
                          ) : null}
                          <Badge className="bg-white text-muted">
                            {product.ownership === "own_brand" ? "Own brand" : "Resale"}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <span className="text-sm text-muted lg:text-black">
                      {categoryLabels[product.category]}
                    </span>
                    <span className="text-sm">
                      {formatNaira(Math.round(product.price_kobo / 100))}
                      <span className="mt-0.5 block text-[0.6875rem] text-muted">
                        {product.price_source === "owner_list" ? "Confirmed" : "Reference"}
                      </span>
                    </span>
                    <span className="text-sm">
                      {product.track_stock ? (
                        <>
                          {product.stock_quantity}
                          <span className="mt-0.5 block text-[0.6875rem] text-muted">Tracked</span>
                        </>
                      ) : (
                        <span className="text-muted">Not tracked</span>
                      )}
                    </span>
                    <span className="justify-self-start text-xs font-semibold uppercase tracking-wide underline underline-offset-4 lg:justify-self-end">
                      Edit
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

function Badge({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2 py-0.5 text-[0.5625rem] font-semibold uppercase tracking-[0.1em]",
        className,
      )}
    >
      {children}
    </span>
  );
}
