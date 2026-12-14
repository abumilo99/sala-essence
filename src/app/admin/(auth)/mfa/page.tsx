import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getAdminSession } from "@/lib/admin/session";
import { signOutAction } from "../../actions";
import { MfaForm } from "./mfa-form";

export const metadata: Metadata = {
  title: "Two-step verification",
  robots: { index: false, follow: false },
};

export default async function AdminMfaPage() {
  const session = await getAdminSession();

  if (!session.user) redirect("/admin/login");
  if (session.isVerified) redirect("/admin");

  if (!session.isAllowed) {
    return (
      <main id="main" className="flex min-h-screen items-center justify-center bg-sand px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-line bg-cream p-8 shadow-[var(--shadow-lift)]">
          <p className="eyebrow text-muted">SÀLÀ ESSENCE</p>
          <h1 className="mt-3 font-display text-4xl leading-[1.05]">No dashboard access</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            The account {session.user.email} is not on the admin allowlist. Sign out and use the
            owner email instead.
          </p>
          <form action={signOutAction} className="mt-8">
            <Button type="submit" variant="outline" className="w-full">
              Sign out
            </Button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main id="main" className="flex min-h-screen items-center justify-center bg-sand px-4 py-16">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-line bg-cream p-8 shadow-[var(--shadow-lift)] md:p-10">
          <p className="eyebrow text-muted">Step 2 of 2</p>
          <h1 className="mt-3 font-display text-4xl leading-[1.05]">Authenticator code</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {session.isVerified
              ? "Verified."
              : "Open your authenticator app and enter the six digit code for SÀLÀ ESSENCE admin."}
          </p>
          <MfaForm email={session.user.email} />
        </div>
        <form action={signOutAction} className="mt-6 text-center">
          <button type="submit" className="text-xs text-muted underline underline-offset-4">
            Sign out
          </button>
        </form>
      </div>
    </main>
  );
}
