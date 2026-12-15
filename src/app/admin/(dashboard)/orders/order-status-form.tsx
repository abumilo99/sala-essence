"use client";

import { useActionState } from "react";
import { SubmitButton } from "@/components/admin/submit-button";
import { labelClass, selectClass, textareaClass } from "@/components/admin/form-styles";
import {
  nextOrderStatus,
  orderStatusLabel,
  orderStatusMeta,
  orderStatuses,
} from "@/lib/admin/order-status";
import {
  quickOrderStatusAction,
  setOrderStatusAction,
  type OrderActionState,
} from "./actions";

export function OrderStatusForm({
  reference,
  status,
}: {
  reference: string;
  status: string;
}) {
  const [state, formAction] = useActionState(setOrderStatusAction, {} as OrderActionState);
  const next = nextOrderStatus(status);

  return (
    <div className="space-y-5">
      {next ? (
        <form action={quickOrderStatusAction} className="rounded-xl border border-black bg-brand p-4">
          <input type="hidden" name="reference" value={reference} />
          <input type="hidden" name="status" value={next} />
          <p className="text-sm font-semibold text-black">
            {next === "confirmed"
              ? "Confirm this order after you agree the details on WhatsApp."
              : `Move this order to ${orderStatusLabel(next).toLowerCase()}.`}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-black/65">
            {next === "confirmed"
              ? "Confirming reduces tracked stock once. Cancelling afterwards puts it back."
              : orderStatusMeta[next].description}
          </p>
          <div className="mt-4">
            <SubmitButton pendingText="Updating...">
              Mark as {orderStatusLabel(next).toLowerCase()}
            </SubmitButton>
          </div>
        </form>
      ) : null}

      <form action={formAction} className="space-y-4 rounded-xl border border-line bg-white p-4">
        <input type="hidden" name="reference" value={reference} />

        <div>
          <label htmlFor="order-status" className={labelClass}>
            Change status
          </label>
          <select
            id="order-status"
            name="status"
            defaultValue={status}
            className={`${selectClass} mt-1.5`}
          >
            {orderStatuses.map((option) => (
              <option key={option} value={option}>
                {orderStatusMeta[option].label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            Every change is recorded with your email and the time.
          </p>
        </div>

        <div>
          <label htmlFor="order-note" className={labelClass}>
            Note for this change (optional)
          </label>
          <textarea
            id="order-note"
            name="note"
            rows={2}
            maxLength={500}
            placeholder="e.g. Customer paid on delivery"
            className={`${textareaClass} mt-1.5`}
          />
        </div>

        {state.error ? (
          <p role="alert" className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
            {state.error}
          </p>
        ) : null}
        {state.ok ? (
          <p role="status" className="rounded-md border border-green-300 bg-green-50 px-3 py-2 text-sm text-green-900">
            Status updated.
          </p>
        ) : null}

        <SubmitButton variant="outline" size="sm" pendingText="Updating...">
          Update status
        </SubmitButton>
      </form>
    </div>
  );
}
