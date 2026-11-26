"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { Button, ButtonLink } from "@/components/ui/button";
import { formatNaira, ownershipLabel } from "@/lib/catalogue";

type Fields = {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  notes: string;
};

type FieldName = keyof Fields;
type Errors = Partial<Record<FieldName, string>>;

type PreparedOrder = {
  reference: string;
  link: string;
  status: string;
  subtotalNaira: number;
};

const emptyFields: Fields = {
  name: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  notes: "",
};

const inputClass =
  "h-11 w-full rounded-sm border border-line bg-cream px-3 text-sm outline-none transition-colors focus:border-black";

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  const phoneDigits = fields.phone.replace(/\D/g, "");

  if (fields.name.trim().length < 2) errors.name = "Enter your full name.";
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = "Enter a phone number with 10 to 15 digits.";
  }
  if (fields.address.trim().length < 5) errors.address = "Enter your delivery address.";
  if (fields.city.trim().length < 2) errors.city = "Enter your city.";
  return errors;
}

export function CheckoutForm() {
  const { items, ready, subtotalNaira, clear } = useCart();
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [prepared, setPrepared] = useState<PreparedOrder | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  function updateField(name: FieldName, value: string) {
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setServerError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validate(fields);
    setErrors(nextErrors);
    setPrepared(null);
    setServerError(null);

    const firstError = Object.keys(nextErrors)[0] as FieldName | undefined;
    if (firstError) {
      document.getElementById(`checkout-${firstError}`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({ slug: item.slug, quantity: item.quantity })),
          customer: {
            name: fields.name.trim(),
            phone: fields.phone.trim(),
            address: fields.address.trim(),
            city: fields.city.trim(),
            state: fields.state.trim(),
            notes: fields.notes.trim(),
          },
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        reference?: string;
        status?: string;
        subtotalNaira?: number;
        whatsappUrl?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.reference || !data.whatsappUrl) {
        setServerError(data?.error ?? "We could not create the order. Please try again.");
        return;
      }

      setPrepared({
        reference: data.reference,
        link: data.whatsappUrl,
        status: data.status ?? "pending_confirmation",
        subtotalNaira: data.subtotalNaira ?? subtotalNaira,
      });
      window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
    } catch {
      setServerError(
        "We could not reach the order service. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (!ready) {
    return <p className="mt-10 text-sm text-muted">Loading your cart…</p>;
  }

  if (!items.length) {
    return (
      <div className="mt-10 max-w-xl rounded-sm border border-line bg-white/40 p-8">
        <p className="font-display text-3xl">Nothing to check out yet</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Add a product to your cart first, then come back to send the order on WhatsApp.
        </p>
        <ButtonLink href="/shop" className="mt-6">
          Browse the shop
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
      <form onSubmit={handleSubmit} noValidate>
        <fieldset className="space-y-5">
          <legend className="font-display text-2xl">Delivery details</legend>

          <div>
            <label htmlFor="checkout-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em]">
              Full name
            </label>
            <input
              id="checkout-name"
              name="name"
              autoComplete="name"
              value={fields.name}
              onChange={(event) => updateField("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "checkout-name-error" : undefined}
              className={inputClass}
            />
            {errors.name ? (
              <p id="checkout-name-error" className="mt-1.5 text-xs text-red-700">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="checkout-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em]">
              Phone number
            </label>
            <input
              id="checkout-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="e.g. 0803 123 4567"
              value={fields.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "checkout-phone-error" : undefined}
              className={inputClass}
            />
            {errors.phone ? (
              <p id="checkout-phone-error" className="mt-1.5 text-xs text-red-700">
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="checkout-address" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em]">
              Delivery address
            </label>
            <input
              id="checkout-address"
              name="address"
              autoComplete="street-address"
              value={fields.address}
              onChange={(event) => updateField("address", event.target.value)}
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? "checkout-address-error" : undefined}
              className={inputClass}
            />
            {errors.address ? (
              <p id="checkout-address-error" className="mt-1.5 text-xs text-red-700">
                {errors.address}
              </p>
            ) : null}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="checkout-city" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em]">
                City
              </label>
              <input
                id="checkout-city"
                name="city"
                autoComplete="address-level2"
                value={fields.city}
                onChange={(event) => updateField("city", event.target.value)}
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? "checkout-city-error" : undefined}
                className={inputClass}
              />
              {errors.city ? (
                <p id="checkout-city-error" className="mt-1.5 text-xs text-red-700">
                  {errors.city}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="checkout-state" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em]">
                State <span className="font-normal text-muted">(optional)</span>
              </label>
              <input
                id="checkout-state"
                name="state"
                autoComplete="address-level1"
                value={fields.state}
                onChange={(event) => updateField("state", event.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="checkout-notes" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em]">
              Delivery notes <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea
              id="checkout-notes"
              name="notes"
              rows={3}
              value={fields.notes}
              onChange={(event) => updateField("notes", event.target.value)}
              className="w-full rounded-sm border border-line bg-cream px-3 py-2 text-sm outline-none transition-colors focus:border-black"
            />
          </div>
        </fieldset>

        {serverError ? (
          <p role="alert" className="mt-6 rounded-sm border border-red-300 bg-red-50 p-3 text-sm text-red-800">
            {serverError}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={submitting || Boolean(prepared)}
          className="mt-7 w-full sm:w-auto"
        >
          {submitting
            ? "Creating order…"
            : prepared
              ? "Order created"
              : "Send order on WhatsApp"}
        </Button>

        {prepared ? (
          <p className="mt-3 max-w-md text-xs leading-relaxed text-muted">
            This order has already been created. Use “Open WhatsApp again”, or clear the cart to
            start a new order.
          </p>
        ) : null}

        <p className="mt-4 max-w-md text-xs leading-relaxed text-muted">
          Your order record is created here, then your details open in WhatsApp for confirmation.
          No payment is taken on this site. Some prices are researched references; the final
          total is confirmed with the owner on WhatsApp.
        </p>
      </form>

      <aside className="h-fit rounded-sm border border-line bg-white/40 p-6">
        <h2 className="font-display text-2xl">Your order</h2>
        <ul className="mt-4 space-y-3 border-t border-line pt-4 text-sm">
          {items.map((item) => (
            <li key={item.slug} className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-xs text-muted">
                  {item.size ? `${item.size} · ` : ""}×{item.quantity}
                </p>
                <p className="text-[0.625rem] uppercase tracking-[0.12em] text-muted">
                  {ownershipLabel(item)}
                </p>
              </div>
              <p className="shrink-0 font-medium">
                {formatNaira(item.priceNaira * item.quantity)}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4 text-sm">
          <p className="text-muted">Subtotal</p>
          <p className="text-base font-semibold">{formatNaira(subtotalNaira)}</p>
        </div>
        <p className="mt-2 text-xs text-muted">Delivery is confirmed on WhatsApp.</p>

        <Link
          href="/cart"
          className="mt-5 inline-block text-[0.6875rem] font-semibold uppercase tracking-[0.14em] underline underline-offset-4"
        >
          Edit cart
        </Link>

        {prepared ? (
          <div className="mt-6 border-t border-line pt-5">
            <p className="text-xs uppercase tracking-[0.14em] text-muted">Status</p>
            <p className="mt-1 text-sm font-semibold">Order created, awaiting confirmation</p>
            <p className="mt-3 text-xs uppercase tracking-[0.14em] text-muted">Order reference</p>
            <p className="mt-1 font-mono text-sm font-semibold">{prepared.reference}</p>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {prepared.subtotalNaira !== subtotalNaira
                ? `The order total was refreshed to ${formatNaira(prepared.subtotalNaira)}. `
                : ""}
              If WhatsApp did not open, use the link below. Keep this reference for your records.
              The order is confirmed only when SÀLÀ ESSENCE replies.
            </p>
            <a
              href={prepared.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-10 items-center justify-center rounded-sm bg-brand px-4 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-black"
            >
              Open WhatsApp again
            </a>
            <div className="mt-4">
              <button
                type="button"
                onClick={() => {
                  clear();
                  setFields(emptyFields);
                  setPrepared(null);
                }}
                className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted underline underline-offset-4 hover:text-black"
              >
                Clear cart and start again
              </button>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
