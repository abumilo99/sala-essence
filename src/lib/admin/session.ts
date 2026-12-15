import "server-only";

import { cache } from "react";
import { createServerSupabase } from "@/lib/supabase/server";

export type AdminSession = {
  user: { id: string; email: string } | null;
  /** Signed-in email is on the admin allowlist. */
  isAllowed: boolean;
  /** Session meets the verification rule: aal2, or an email exempted from the authenticator. */
  isVerified: boolean;
  /** Both conditions above; this is what the dashboard requires. */
  isAdmin: boolean;
};

export const NO_ADMIN_SESSION: AdminSession = {
  user: null,
  isAllowed: false,
  isVerified: false,
  isAdmin: false,
};

type AllowlistRow = {
  email: string;
  is_active: boolean;
  mfa_required: boolean;
};

/**
 * Reads the allowlist row for one email.
 *
 * `mfa_required` arrives with phase5_step4.sql. Until that runs the column is missing, so the
 * second query keeps sign-in working and treats the account as requiring the authenticator.
 */
async function loadAllowlist(
  supabase: Awaited<ReturnType<typeof createServerSupabase>>,
  email: string,
): Promise<AllowlistRow | null> {
  const { data, error } = await supabase
    .from("admin_users")
    .select("email,is_active,mfa_required")
    .eq("email", email)
    .maybeSingle();

  if (!error) return (data as AllowlistRow | null) ?? null;

  const { data: fallback } = await supabase
    .from("admin_users")
    .select("email,is_active")
    .eq("email", email)
    .maybeSingle();

  return fallback ? { ...(fallback as Omit<AllowlistRow, "mfa_required">), mfa_required: true } : null;
}

/**
 * Reads the current session and checks it against the admin allowlist.
 *
 * The database is the source of truth: admin_users is readable only for the signed-in
 * email. Verification normally means aal2, which comes from a verified authenticator factor;
 * an account marked `mfa_required = false` is exempt and needs only its password. `cache`
 * keeps this to one lookup per request across the layout and page.
 */
export const getAdminSession = cache(async (): Promise<AdminSession> => {
  const supabase = await createServerSupabase();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) return NO_ADMIN_SESSION;

  const email = user.email.toLowerCase();
  const { data: level } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  const allowlist = await loadAllowlist(supabase, email);

  const isAllowed = Boolean(allowlist?.is_active);
  const isVerified = level?.currentLevel === "aal2" || allowlist?.mfa_required === false;

  return {
    user: { id: user.id, email },
    isAllowed,
    isVerified,
    isAdmin: isAllowed && isVerified,
  };
});
