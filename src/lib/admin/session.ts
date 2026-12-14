import "server-only";

import { cache } from "react";
import { createServerSupabase } from "@/lib/supabase/server";

export type AdminSession = {
  user: { id: string; email: string } | null;
  /** Signed-in email is on the admin allowlist. */
  isAllowed: boolean;
  /** Session has a verified TOTP factor (aal2). */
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

/**
 * Reads the current session and checks it against the admin allowlist.
 *
 * The database is the source of truth: admin_users is readable only for the signed-in
 * email, and aal2 comes from the verified authenticator factor. `cache` keeps this to one
 * lookup per request across the layout and page.
 */
export const getAdminSession = cache(async (): Promise<AdminSession> => {
  const supabase = await createServerSupabase();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) return NO_ADMIN_SESSION;

  const { data: level } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  const isVerified = level?.currentLevel === "aal2";

  const { data: allowlist } = await supabase
    .from("admin_users")
    .select("email,is_active")
    .eq("email", user.email.toLowerCase())
    .maybeSingle();

  const isAllowed = Boolean(allowlist?.is_active);

  return {
    user: { id: user.id, email: user.email },
    isAllowed,
    isVerified,
    isAdmin: isAllowed && isVerified,
  };
});
