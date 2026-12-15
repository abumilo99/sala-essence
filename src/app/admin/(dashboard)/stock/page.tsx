import type { Metadata } from "next";
import Link from "next/link";
import { SubmitButton } from "@/components/admin/submit-button";
import { checkboxClass, inputClass, labelClass } from "@/components/admin/form-styles";
import { loadAdminProducts, type AdminProduct } from "@/lib/admin/products";
import { cn } from "@/lib/cn";
import { updateStockAction } from "../products/actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Stock",
  robots: { index: false, follow: false },
};

export default async function AdminStockPage() {
  const products = (await loadAdminProducts()).filter((product) => !product.archived_at);

  const tracked = products.filter((product) => product.track_stock);
  const soldOut = tracked.filter((product) => product.stock_quantity <= 0);
  const low = tracked.filter(
    (product) => product.stock_quantity > 0 && product.stock_quantity <= product.low_stock_threshold,
  );

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-muted">Inventory</p>
        <h1 className="mt-3 font-display text-4xl leading-[1.05] md:text-5xl">Stock</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Stock is optional per product. When it is on, the storefront shows the quantity, a sold
          out product cannot be added to the cart, and confirming an order reduces the quantity
          once. When it is off, availability is agreed on WhatsApp as before.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Tracked products" value={tracked.length} note="Showing live quantities" />
        <Stat label="Low stock" value={low.length} note="At or below the warning level" accent />
        <Stat label="Sold out" value={soldOut.length} note="Blocked from the cart" />
      </div>

      {products.length === 0 ? (
        <p className="rounded-2xl border border-line bg-cream px-5 py-6 text-sm text-muted">
          No products yet. Create a product first, then set its stock here.
        </p>
      ) : (
        <div className="space-y-3">
          {products.map((product) => (
            <StockRow key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

function StockRow({ product }: { product: AdminProduct }) {
  const state = !product.track_stock
    ? { label: "Not tracked", className: "bg-sand text-muted" }
    : product.stock_quantity <= 0
      ? { label: "Sold out", className: "bg-black text-cream" }
      : product.stock_quantity <= product.low_stock_threshold
        ? { label: `Low: ${product.stock_quantity} left`, className: "bg-brand text-black" }
        : { label: "In stock", className: "bg-green-100 text-green-900" };

  return (
    <form
      action={updateStockAction}
      className="grid gap-4 rounded-2xl border border-line bg-cream p-4 md:grid-cols-[minmax(0,1.6fr)_auto_120px_120px_auto] md:items-end md:p-5"
    >
      <input type="hidden" name="slug" value={product.slug} />
      <input type="hidden" name="category" value={product.category} />

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/admin/products/${product.slug}`}
            className="font-medium underline-offset-4 hover:underline"
          >
            {product.name}
          </Link>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-[0.5625rem] font-semibold uppercase tracking-[0.1em]",
              state.className,
            )}
          >
            {state.label}
          </span>
        </div>
        <p className="mt-1 font-mono text-[0.6875rem] text-muted">
          {product.category} · {product.slug}
        </p>
      </div>

      <label className="flex items-center gap-2.5 pb-1 text-sm">
        <input
          type="checkbox"
          name="track_stock"
          defaultChecked={product.track_stock}
          className={checkboxClass}
        />
        Track stock
      </label>

      <div>
        <label htmlFor={`qty-${product.id}`} className={labelClass}>
          Quantity
        </label>
        <input
          id={`qty-${product.id}`}
          name="stock_quantity"
          type="number"
          min={0}
          max={1000000}
          defaultValue={product.stock_quantity}
          className={`${inputClass} mt-1.5`}
        />
      </div>

      <div>
        <label htmlFor={`low-${product.id}`} className={labelClass}>
          Warn at
        </label>
        <input
          id={`low-${product.id}`}
          name="low_stock_threshold"
          type="number"
          min={0}
          max={10000}
          defaultValue={product.low_stock_threshold}
          className={`${inputClass} mt-1.5`}
        />
      </div>

      <SubmitButton size="sm" pendingText="Saving...">
        Save
      </SubmitButton>
    </form>
  );
}

function Stat({
  label,
  value,
  note,
  accent = false,
}: {
  label: string;
  value: number;
  note: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-5",
        accent ? "border-black bg-brand text-black" : "border-line bg-cream",
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{label}</p>
      <p className="mt-2 font-display text-4xl leading-none">{value}</p>
      <p className="mt-2 text-xs text-muted">{note}</p>
    </div>
  );
}
