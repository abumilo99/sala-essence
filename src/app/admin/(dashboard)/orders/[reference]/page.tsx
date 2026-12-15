import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadAdminOrder, loadAdminOrderEvents } from "@/lib/admin/products";
import {
  orderStatusBadge,
  orderStatusLabel,
  type OrderStatus,
} from "@/lib/admin/order-status";
import { formatNaira } from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import { OrderStatusForm } from "../order-status-form";
import { OwnerNoteForm } from "../owner-note-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Order",
  robots: { index: false, follow: false },
};

type PageProps = { params: Promise<{ reference: string }> };

const dateFormat = new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Lagos",
});

const paymentLabels: Record<string, string> = {
  unpaid: "Unpaid",
  paid_on_delivery: "Paid on delivery",
  paid_transfer: "Paid by transfer",
};

function customerChat(phone: string, name: string, reference: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `234${digits.slice(1)}`;
  else if (digits.length === 10) digits = `234${digits}`;
  const message = `Hello ${name}, this is SÀLÀ ESSENCE about your order ${reference}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function eventLabel(action: string): string {
  if (action.startsWith("status:")) {
    const status = action.slice("status:".length);
    return `Status set to ${orderStatusLabel(status).toLowerCase()}`;
  }
  return action.replace(/[_-]/g, " ");
}

export default async function AdminOrderPage({ params }: PageProps) {
  const { reference } = await params;
  const order = await loadAdminOrder(reference);
  if (!order) notFound();

  const events = await loadAdminOrderEvents(order.id);

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/admin/orders"
          className="text-xs font-semibold uppercase tracking-wide text-muted underline underline-offset-4 hover:text-black"
        >
          Back to orders
        </Link>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-sm text-muted">{order.reference}</p>
            <h1 className="mt-1 font-display text-4xl leading-[1.05] md:text-5xl">
              {order.customer_name}
            </h1>
            <p className="mt-2 text-sm text-muted">
              Placed {dateFormat.format(new Date(order.created_at))}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em]",
                orderStatusBadge(order.status),
              )}
            >
              {orderStatusLabel(order.status)}
            </span>
            {order.is_preview ? (
              <span className="inline-flex rounded-full bg-sand px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                Test order
              </span>
            ) : null}
            {order.stock_committed ? (
              <span className="inline-flex rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-green-900">
                Stock taken
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-line bg-cream p-5 md:p-6">
            <h2 className="font-display text-2xl">Delivery details</h2>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-muted">Phone</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-3">
                  <a href={`tel:${order.phone}`} className="font-medium underline-offset-4 hover:underline">
                    {order.phone}
                  </a>
                  <a
                    href={customerChat(order.phone, order.customer_name, order.reference)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-black px-2.5 py-1 text-[0.5625rem] font-semibold uppercase tracking-[0.1em] text-cream hover:bg-brand hover:text-black"
                  >
                    WhatsApp customer
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-muted">City</dt>
                <dd className="mt-1 font-medium">
                  {order.city}
                  {order.state ? `, ${order.state}` : ""}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
                  Delivery address
                </dt>
                <dd className="mt-1 whitespace-pre-line font-medium">{order.address}</dd>
              </div>
              {order.notes ? (
                <div className="sm:col-span-2">
                  <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
                    Customer note
                  </dt>
                  <dd className="mt-1 whitespace-pre-line text-sm leading-relaxed">{order.notes}</dd>
                </div>
              ) : null}
            </dl>
          </section>

          <section className="overflow-hidden rounded-2xl border border-line bg-cream">
            <h2 className="px-5 pt-5 font-display text-2xl md:px-6">Items</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="border-y border-line text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
                  <tr>
                    <th scope="col" className="px-5 py-2.5 font-semibold">Product</th>
                    <th scope="col" className="px-5 py-2.5 font-semibold">Qty</th>
                    <th scope="col" className="px-5 py-2.5 font-semibold">Unit</th>
                    <th scope="col" className="px-5 py-2.5 text-right font-semibold">Line</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item, index) => (
                    <tr key={`${item.slug}-${index}`} className="border-b border-line/70 last:border-0">
                      <td className="px-5 py-3">
                        <Link
                          href={`/product/${item.slug}`}
                          target="_blank"
                          className="font-medium underline-offset-4 hover:underline"
                        >
                          {item.name}
                        </Link>
                        <span className="mt-0.5 block text-xs text-muted">
                          {item.size ? `${item.size} · ` : ""}
                          {item.ownership === "own_brand"
                            ? "Own brand"
                            : item.manufacturer
                              ? `Resale · ${item.manufacturer}`
                              : "Resale"}
                        </span>
                      </td>
                      <td className="px-5 py-3">{item.quantity}</td>
                      <td className="px-5 py-3">
                        {formatNaira(Math.round(item.unit_price_kobo / 100))}
                      </td>
                      <td className="px-5 py-3 text-right">
                        {formatNaira(Math.round((item.unit_price_kobo * item.quantity) / 100))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <dl className="space-y-2 border-t border-line px-5 py-4 text-sm md:px-6">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Subtotal</dt>
                <dd>{formatNaira(Math.round(order.subtotal_kobo / 100))}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Delivery</dt>
                <dd className="text-right text-xs text-muted">
                  {order.delivery_fee_kobo === null
                    ? "Confirmed on WhatsApp"
                    : formatNaira(Math.round(order.delivery_fee_kobo / 100))}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-line pt-2 font-semibold">
                <dt>Total</dt>
                <dd>{formatNaira(Math.round(order.total_kobo / 100))}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Payment</dt>
                <dd className="text-xs text-muted">
                  {paymentLabels[order.payment_status] ?? order.payment_status}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border border-line bg-cream p-5 md:p-6">
            <h2 className="font-display text-2xl">History</h2>
            <ol className="mt-4 space-y-4">
              <li className="border-l-2 border-brand pl-4">
                <p className="text-sm font-medium">Order created</p>
                <p className="text-xs text-muted">
                  {dateFormat.format(new Date(order.created_at))}
                </p>
              </li>
              {events.map((event) => (
                <li key={event.id} className="border-l-2 border-line pl-4">
                  <p className="text-sm font-medium capitalize">{eventLabel(event.action)}</p>
                  {event.note ? (
                    <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-muted">
                      {event.note}
                    </p>
                  ) : null}
                  <p className="mt-1 text-xs text-muted">
                    {dateFormat.format(new Date(event.created_at))}
                    {event.actor_email ? ` · ${event.actor_email}` : ""}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-line bg-cream p-5">
            <h2 className="font-display text-xl">Update this order</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Current status: <strong>{orderStatusLabel(order.status)}</strong>.
            </p>
            <div className="mt-4">
              <OrderStatusForm reference={order.reference} status={order.status as OrderStatus} />
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-cream p-5">
            <h2 className="font-display text-xl">Private note</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Only the dashboard sees this. It is never sent to the customer.
            </p>
            <div className="mt-4">
              <OwnerNoteForm reference={order.reference} note={order.owner_note} />
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
