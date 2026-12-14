import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin/session";
import { signOutAction } from "../actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getAdminSession();

  if (!session.user) redirect("/admin/login");
  if (!session.isAdmin) redirect("/admin/mfa");

  return (
    <div className="min-h-screen bg-sand">
      <header className="border-b border-black/10 bg-black text-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="font-display text-2xl leading-none">
              SÀLÀ ESSENCE
            </Link>
            <span className="rounded-full bg-brand px-3 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-black">
              Dashboard
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <Link href="/" className="text-cream/70 underline-offset-4 hover:text-brand hover:underline">
              View store
            </Link>
            <span className="hidden text-cream/50 sm:inline">{session.user.email}</span>
            <form action={signOutAction}>
              <button
                type="submit"
                className="rounded-sm border border-cream/30 px-3 py-1.5 font-semibold uppercase tracking-wide transition-colors hover:border-brand hover:text-brand"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>

        <nav aria-label="Dashboard" className="border-t border-cream/10">
          <div className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4 text-xs uppercase tracking-wide sm:px-6">
            <Link href="/admin" className="border-b-2 border-brand py-3 font-semibold text-brand">
              Overview
            </Link>
            <span className="cursor-default py-3 text-cream/40">Products</span>
            <span className="cursor-default py-3 text-cream/40">Orders</span>
            <span className="cursor-default py-3 text-cream/40">Website content</span>
            <span className="cursor-default py-3 text-cream/40">Stock</span>
          </div>
        </nav>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
        {children}
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-10 text-xs text-muted sm:px-6">
        Signed in with two-step verification. Every change is made with your own account, so the
        database records who changed what.
      </footer>
    </div>
  );
}
