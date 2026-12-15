"use client";

import { useActionState } from "react";
import { SubmitButton } from "@/components/admin/submit-button";
import { labelClass, textareaClass } from "@/components/admin/form-styles";
import { saveOwnerNoteAction, type OrderActionState } from "./actions";

export function OwnerNoteForm({
  reference,
  note,
}: {
  reference: string;
  note: string | null;
}) {
  const [state, formAction] = useActionState(saveOwnerNoteAction, {} as OrderActionState);

  return (
    <form action={formAction} className="space-y-3 rounded-xl border border-line bg-white p-4">
      <input type="hidden" name="reference" value={reference} />
      <div>
        <label htmlFor="owner-note" className={labelClass}>
          Private note
        </label>
        <textarea
          id="owner-note"
          name="note"
          rows={3}
          maxLength={500}
          defaultValue={note ?? ""}
          placeholder="Anything you want to remember about this order. The customer never sees this."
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
          Note saved.
        </p>
      ) : null}

      <SubmitButton variant="outline" size="sm" pendingText="Saving...">
        Save note
      </SubmitButton>
    </form>
  );
}
