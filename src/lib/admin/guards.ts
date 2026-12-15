import "server-only";

import { getAdminSession } from "@/lib/admin/session";

/** Throws unless the current request belongs to a verified, allowlisted admin. */
export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session.isAdmin) {
    throw new Error("You do not have dashboard access.");
  }
  return session;
}
