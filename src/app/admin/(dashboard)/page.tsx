import Link from "next/link";
import { getAdminSession } from "@/lib/admin/session";
import { formatNaira } from "@/lib/catalogue";
import { createServerSupabase } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type OrderRow = {
  reference: string;
  customer_name: string;
  city: string;
  total_kobo: number;
  status: string;
  created_at: string;
};

const statusLabels: Record<string, string> = {
  pending_confirmation: "Pending confirmation",
  confirmed: "Confirmed",
  processing: "Processing",
  fulfilled: "Fulfilled",
  cancelled: "Cancelled",
};

const dateFormat = new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Lagos",
});

async function countOrders(statuses?: string[]): Promise<number | null> {
  const supabase = await createServerSupabase();
  let query = supabase.from("orders").select("reference", { count: "exact", head: true });
  if (statuses?.length) query = query.in("status", statuses);
  const { count, error } = await query;
  return error ? null : (count ?? 0);
}

export default async function AdminOverviewPage() {
  const session = await getAdminSession();
  const supabase = await createServerSupabase();

  const [products, images, settings, pending, inProgress, completed, recent] = await Promise.all([
    supabase.from("products").select("slug", { count: "exact", head: true }),
    supabase.from("product_images").select("id", { count: "exact", head: true }),
    supabase.from("site_settings").select("key", { count: "exact", head: true }),
    countOrders(["pending_confirmation"]),
    countOrders(["confirmed", "processing"]),
    countOrders(["fulfilled"]),
    supabase
      .from("orders")
      .select("reference,customer_name,city,total_kobo,status,created_at")
      .order("created_at", { ascending: false })
      .limit(6),
  ]);

  const ordersUnavailable = pending === null || recent.error !== null;
  const recentOrders = (recent.data ?? []) as OrderRow[];

  return (
    <div className="space-y-10">
      <div>
        <p className="eyebrow text-muted">Overview</p>
        <h1 className="mt-3 font-display text-4xl leading-[1.05] md:text-5xl">
          Welcome back, {session.user?.email.split("@")[0]}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          The storefront is live and its catalogue now comes from this database. Anything you
          change here appears on the website.
        </p>
      </div>

      <section aria-labelledby="numbers" className="space-y-4">
        <h2 id="numbers" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          At a glance
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Products published"
            value={products.count ?? 0}
            note={`${images.count ?? 0} approved photos`}
          />
          <StatCard label="Orders to confirm" value={pending} note="Waiting on you" accent />
          <StatCard label="In progress" value={inProgress} note="Confirmed or processing" />
          <StatCard label="Fulfilled" value={completed} note="Completed orders" />
        </div>
      </section>

      <section aria-labelledby="orders" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="orders" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Latest orders
          </h2>
          <span className="text-xs text-muted">{settings.count ?? 0} website settings saved</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line bg-cream">
          {ordersUnavailable ? (
            <p className="px-5 py-6 text-sm text-muted">
              Orders are not readable yet. Apply the step 2 database file so the admin policies
              exist, then reload.
            </p>
          ) : recentOrders.length === 0 ? (
            <p className="px-5 py-6 text-sm text-muted">
              No orders yet. New WhatsApp orders will appear here.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-line text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">Reference</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Customer</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Total</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Status</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Received</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.reference} className="border-b border-line/70 last:border-0">
                      <td className="px-5 py-3 font-mono text-xs">
                        <Link
                          href={`/admin/orders/${order.reference}`}
                          className="underline-offset-4 hover:underline"
                        >
                          {order.reference}
                        </Link>
                      </td>
                      <td className="px-5 py-3">
                        <span className="font-medium">{order.customer_name}</span>
                        <span className="block text-xs text-muted">{order.city}</span>
                      </td>
                      <td className="px-5 py-3">{formatNaira(Math.round(order.total_kobo / 100))}</td>
                      <td className="px-5 py-3">
                        <span className="inline-flex rounded-full bg-sand px-3 py-1 text-xs">
                          {statusLabels[order.status] ?? order.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-xs text-muted">
                        {dateFormat.format(new Date(order.created_at))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="manage" className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-cream p-6">
          <h2 id="manage" className="font-display text-2xl">Manage the shop</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/admin/products" className="font-medium underline-offset-4 hover:underline">
                Products
              </Link>
              <span className="block text-xs text-muted">
                Copy, prices, sizes, photos and visibility.
              </span>
            </li>
            <li>
              <Link href="/admin/orders" className="font-medium underline-offset-4 hover:underline">
                Orders
              </Link>
              <span className="block text-xs text-muted">
                Confirm, progress and complete an order.
              </span>
            </li>
            <li>
              <Link href="/admin/stock" className="font-medium underline-offset-4 hover:underline">
                Stock
              </Link>
              <span className="block text-xs text-muted">
                Quantities, low stock warnings and sold out handling.
              </span>
            </li>
            <li>
              <Link href="/admin/content" className="font-medium underline-offset-4 hover:underline">
                Website content
              </Link>
              <span className="block text-xs text-muted">
                Homepage copy, category intros, photos, contact links and the announcement.
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-cream p-6">
          <h2 className="font-display text-2xl">Security</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>Two-step verification is on for this account.</li>
            <li>Only allowlisted emails can reach this dashboard.</li>
            <li>The database checks the allowlist and the verified code on every write.</li>
          </ul>
          <p className="mt-5 text-xs text-muted">
            Storefront customers still never create an account.{" "}
            <Link href="/" className="underline underline-offset-4">
              Open the live site
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  note,
  accent = false,
}: {
  label: string;
  value: number | null;
  note: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        accent ? "border-black bg-brand text-black" : "border-line bg-cream"
      }`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{label}</p>
      <p className="mt-2 font-display text-4xl leading-none">{value ?? "?"}</p>
      <p className="mt-2 text-xs text-muted">{note}</p>
    </div>
  );
}
