"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/guards";
import { isOrderStatus } from "@/lib/admin/order-status";
import { createServerSupabase } from "@/lib/supabase/server";

export type OrderActionState = { error?: string; ok?: boolean };

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function friendlyError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("not authorised") || lower.includes("permission denied")) {
    return "The database refused the change. Sign in again with your authenticator code.";
  }
  if (lower.includes("order not found")) return "That order no longer exists.";
  if (lower.includes("unknown order status")) return "Choose a valid status.";
  return "Could not update the order. Try again.";
}

export async function setOrderStatusAction(
  _previous: OrderActionState,
  formData: FormData,
): Promise<OrderActionState> {
  await requireAdmin();

  const reference = text(formData, "reference");
  const status = text(formData, "status");
  const note = text(formData, "note");

  if (!reference) return { error: "The order reference is missing." };
  if (!isOrderStatus(status)) return { error: "Choose a status." };
  if (note.length > 500) return { error: "The note must be 500 characters or less." };

  const supabase = await createServerSupabase();
  const { error } = await supabase.rpc("admin_set_order_status", {
    p_reference: reference,
    p_status: status,
    p_note: note || null,
  });

  if (error) {
    console.error("[admin] set order status failed", error.message);
    return { error: friendlyError(error.message) };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${reference}`);
  revalidatePath("/admin/stock");
  revalidatePath("/admin/products");
  revalidatePath("/", "layout");

  return { ok: true };
}

/** One-click status change used by the primary button on an order. */
export async function quickOrderStatusAction(formData: FormData): Promise<void> {
  await requireAdmin();

  const reference = text(formData, "reference");
  const status = text(formData, "status");
  if (!reference || !isOrderStatus(status)) return;

  const supabase = await createServerSupabase();
  const { error } = await supabase.rpc("admin_set_order_status", {
    p_reference: reference,
    p_status: status,
    p_note: null,
  });

  if (error) console.error("[admin] quick order status failed", error.message);

  revalidatePath("/admin");
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${reference}`);
  revalidatePath("/admin/stock");
  revalidatePath("/admin/products");
  revalidatePath("/", "layout");
}

export async function saveOwnerNoteAction(
  _previous: OrderActionState,
  formData: FormData,
): Promise<OrderActionState> {
  await requireAdmin();

  const reference = text(formData, "reference");
  const note = text(formData, "note");

  if (!reference) return { error: "The order reference is missing." };
  if (note.length > 500) return { error: "The note must be 500 characters or less." };

  const supabase = await createServerSupabase();
  const { error } = await supabase
    .from("orders")
    .update({ owner_note: note || null })
    .eq("reference", reference);

  if (error) {
    console.error("[admin] save owner note failed", error.message);
    return { error: friendlyError(error.message) };
  }

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${reference}`);
  return { ok: true };
}
