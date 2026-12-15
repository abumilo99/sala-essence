import type { Metadata } from "next";
import Link from "next/link";
import { loadAdminOrders, type AdminOrder } from "@/lib/admin/products";
import {
  orderStatusBadge,
  orderStatusLabel,
  orderStatuses,
  type OrderStatus,
} from "@/lib/admin/order-status";
import { formatNaira } from "@/lib/catalogue";
import { cn } from "@/lib/cn";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Orders",
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams: Promise<{ status?: string }>;
};

const dateFormat = new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Lagos",
});

function itemCount(order: AdminOrder): number {
  return order.items.reduce((total, item) => total + item.quantity, 0);
}

export default async function AdminOrdersPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const filter = orderStatuses.includes(params.status as OrderStatus)
    ? (params.status as OrderStatus)
    : null;

  const orders = await loadAdminOrders();
  const visible = filter ? orders.filter((order) => order.status === filter) : orders;

  const counts = {
    pending: orders.filter((order) => order.status === "pending_confirmation").length,
    working: orders.filter((order) => order.status === "confirmed" || order.status === "processing")
      .length,
    fulfilled: orders.filter((order) => order.status === "fulfilled").length,
    cancelled: orders.filter((order) => order.status === "cancelled").length,
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-muted">WhatsApp orders</p>
        <h1 className="mt-3 font-display text-4xl leading-[1.05] md:text-5xl">Orders</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          An order is created when a customer sends their cart to WhatsApp. Confirm it after you
          agree the details. Confirming reduces tracked stock once, and cancelling a confirmed
          order puts it back.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Summary label="To confirm" value={counts.pending} href="/admin/orders?status=pending_confirmation" accent />
        <Summary label="In progress" value={counts.working} href="/admin/orders?status=confirmed" />
        <Summary label="Fulfilled" value={counts.fulfilled} href="/admin/orders?status=fulfilled" />
        <Summary label="Cancelled" value={counts.cancelled} href="/admin/orders?status=cancelled" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Link
          href="/admin/orders"
          className={cn(
            "rounded-full border px-3 py-1.5 text-xs transition-colors",
            filter === null ? "border-black bg-black text-cream" : "border-line bg-cream hover:border-black",
          )}
        >
          All ({orders.length})
        </Link>
        {orderStatuses.map((status) => (
          <Link
            key={status}
            href={`/admin/orders?status=${status}`}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs transition-colors",
              filter === status
                ? "border-black bg-black text-cream"
                : "border-line bg-cream hover:border-black",
            )}
          >
            {orderStatusLabel(status)}
          </Link>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-line bg-cream px-5 py-6 text-sm text-muted">
          {orders.length === 0
            ? "No orders yet. Orders appear here as soon as a customer sends a cart to WhatsApp."
            : "No orders with this status."}
        </p>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-line bg-cream">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-line text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Reference</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Customer</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Items</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Total</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Received</th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    <span className="sr-only">Open</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visible.map((order) => (
                  <tr key={order.id} className="border-b border-line/70 last:border-0">
                    <td className="px-5 py-3 align-top">
                      <Link
                        href={`/admin/orders/${order.reference}`}
                        className="font-mono text-xs underline-offset-4 hover:underline"
                      >
                        {order.reference}
                      </Link>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {order.is_preview ? (
                          <span className="rounded-full bg-sand px-2 py-0.5 text-[0.5625rem] font-semibold uppercase tracking-[0.1em] text-muted">
                            Test order
                          </span>
                        ) : null}
                        {order.stock_committed ? (
                          <span className="rounded-full bg-green-100 px-2 py-0.5 text-[0.5625rem] font-semibold uppercase tracking-[0.1em] text-green-900">
                            Stock taken
                          </span>
                        ) : null}
                      </div>
                    </td>
                    <td className="px-5 py-3 align-top">
                      <span className="font-medium">{order.customer_name}</span>
                      <span className="block text-xs text-muted">
                        {order.city}
                        {order.state ? `, ${order.state}` : ""}
                      </span>
                    </td>
                    <td className="px-5 py-3 align-top">{itemCount(order)}</td>
                    <td className="px-5 py-3 align-top">
                      {formatNaira(Math.round(order.total_kobo / 100))}
                    </td>
                    <td className="px-5 py-3 align-top">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.08em]",
                          orderStatusBadge(order.status),
                        )}
                      >
                        {orderStatusLabel(order.status)}
                      </span>
                    </td>
                    <td className="px-5 py-3 align-top text-xs text-muted">
                      {dateFormat.format(new Date(order.created_at))}
                    </td>
                    <td className="px-5 py-3 text-right align-top">
                      <Link
                        href={`/admin/orders/${order.reference}`}
                        className="text-[0.6875rem] font-semibold uppercase tracking-wide underline underline-offset-4 hover:text-black"
                      >
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function Summary({
  label,
  value,
  href,
  accent = false,
}: {
  label: string;
  value: number;
  href: string;
  accent?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-2xl border p-5 transition-colors",
        accent ? "border-black bg-brand text-black hover:bg-brand/90" : "border-line bg-cream hover:border-black",
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{label}</p>
      <p className="mt-2 font-display text-4xl leading-none">{value}</p>
    </Link>
  );
}
