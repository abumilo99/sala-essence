import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin/session";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();

  if (session.user && session.isAllowed) {
    redirect(session.isVerified ? "/admin" : "/admin/mfa");
  }

  return (
    <main id="main" className="flex min-h-screen items-center justify-center bg-sand px-4 py-16">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-line bg-cream p-8 shadow-[var(--shadow-lift)] md:p-10">
          <p className="eyebrow text-muted">SÀLÀ ESSENCE</p>
          <h1 className="mt-3 font-display text-4xl leading-[1.05]">Admin sign in</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            For the store owner and her administrators. Sign in with your dashboard email and
            password. Accounts protected by an authenticator app then ask for the six digit code.
          </p>
          <LoginForm />
        </div>
        <p className="mt-6 text-center text-xs text-muted">
          Storefront customers do not need an account. Orders are placed on WhatsApp.
        </p>
      </div>
    </main>
  );
}
