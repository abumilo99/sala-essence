"use client";

import Image from "next/image";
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
  "h-11 w-full rounded-lg border border-line bg-cream px-3 text-sm outline-none transition-colors focus:border-black";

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

export function CartView() {
  const { items, ready, subtotalNaira, setQuantity, removeItem, clear } = useCart();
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
    if (submitting || prepared) return;

    const nextErrors = validate(fields);
    setErrors(nextErrors);
    setServerError(null);

    const firstError = Object.keys(nextErrors)[0] as FieldName | undefined;
    if (firstError) {
      document.getElementById(`order-${firstError}`)?.focus();
      return;
    }

    const blocked = items.some(
      (item) =>
        item.stockAvailable !== undefined &&
        (item.stockAvailable <= 0 || item.quantity > item.stockAvailable),
    );
    if (blocked) {
      setServerError(
        "Some items are sold out or exceed the available stock. Update your cart to continue.",
      );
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
      setServerError("We could not reach the order service. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!ready) {
    return <p className="mt-10 text-sm text-muted">Loading your cart…</p>;
  }

  if (!items.length) {
    return (
      <div className="mt-10 max-w-xl rounded-2xl border border-line bg-white/70 p-8">
        <p className="font-display text-3xl">Your cart is empty</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Browse the catalogue and add what you would like. Nothing is charged online. Orders are
          confirmed on WhatsApp.
        </p>
        <ButtonLink href="/shop" className="mt-6">
          Browse the shop
        </ButtonLink>
      </div>
    );
  }

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const stockBlocked = items.some(
    (item) =>
      item.stockAvailable !== undefined &&
      (item.stockAvailable <= 0 || item.quantity > item.stockAvailable),
  );

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14">
      <div>
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
          <h2 className="font-display text-2xl">Your items</h2>
          <p className="text-xs uppercase tracking-[0.14em] text-muted">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </p>
        </div>

        <ul className="divide-y divide-line border-b border-line">
          {items.map((item) => (
            <li
              key={item.slug}
              className="grid grid-cols-[84px_1fr] gap-4 py-5 sm:grid-cols-[104px_1fr]"
            >
              <Link
                href={`/product/${item.slug}`}
                className="relative aspect-[4/5] overflow-hidden rounded-xl bg-sand"
                aria-label={`View ${item.name}`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="104px"
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link
                      href={`/product/${item.slug}`}
                      className="font-display text-lg leading-tight underline-offset-4 hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs text-muted">
                      {item.size ? `${item.size} · ` : ""}
                      {formatNaira(item.priceNaira)} each
                    </p>
                    <p className="mt-1 text-[0.625rem] uppercase tracking-[0.12em] text-muted">
                      {ownershipLabel(item)}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold">
                    {formatNaira(item.priceNaira * item.quantity)}
                  </p>
                </div>

                {prepared ? (
                  <p className="text-xs text-muted">Quantity: {item.quantity}</p>
                ) : (
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center rounded-lg border border-line bg-cream">
                      <button
                        type="button"
                        onClick={() => setQuantity(item.slug, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="grid size-9 place-items-center rounded-l-lg transition-colors hover:text-black disabled:opacity-35"
                      >
                        −
                      </button>
                      <span className="w-7 text-center text-sm font-semibold" aria-live="polite">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(item.slug, item.quantity + 1)}
                        disabled={
                          item.quantity >= 99 ||
                          (item.stockAvailable !== undefined &&
                            item.quantity >= item.stockAvailable)
                        }
                        aria-label={`Increase quantity of ${item.name}`}
                        className="grid size-9 place-items-center rounded-r-lg transition-colors hover:text-black disabled:opacity-35"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.slug)}
                      className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted underline underline-offset-4 hover:text-black"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {item.stockAvailable !== undefined && item.stockAvailable <= 0 ? (
                  <p className="text-xs text-red-700">
                    Sold out. Remove this item to continue.
                  </p>
                ) : item.stockAvailable !== undefined &&
                  item.quantity > item.stockAvailable ? (
                  <p className="text-xs text-red-700">
                    Only {item.stockAvailable} left. Reduce the quantity to continue.
                  </p>
                ) : item.stockAvailable !== undefined && item.stockAvailable <= 5 ? (
                  <p className="text-xs text-muted">Only {item.stockAvailable} left in stock.</p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>

        <Link
          href="/shop"
          className="mt-6 inline-block text-[0.6875rem] font-semibold uppercase tracking-[0.14em] underline underline-offset-4 hover:text-black"
        >
          Continue shopping
        </Link>

        <div className="mt-10 rounded-2xl border border-line bg-sand/40 p-5">
          <h3 className="font-display text-lg">How ordering works</h3>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted">
            <li>Nothing is paid on this site. There is no online checkout and no account.</li>
            <li>
              Your order and delivery details go straight to SÀLÀ ESSENCE on WhatsApp.
            </li>
            <li>
              Stock, the final total and delivery are confirmed in the chat before payment.{" "}
              <Link
                href="/#delivery"
                className="underline underline-offset-4 hover:text-black"
              >
                Delivery and ordering
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <aside className="h-fit rounded-2xl border border-line bg-white/70 p-6 lg:sticky lg:top-24">
        <h2 className="font-display text-2xl">Order summary</h2>

        <dl className="mt-4 space-y-3 border-t border-line pt-4 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">Subtotal</dt>
            <dd className="font-semibold">{formatNaira(subtotalNaira)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">Delivery</dt>
            <dd className="text-right text-xs text-muted">Confirmed on WhatsApp</dd>
          </div>
        </dl>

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
              If WhatsApp did not open, use the link below. Keep this reference. The order is
              confirmed only when SÀLÀ ESSENCE replies.
            </p>

            <a
              href={prepared.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-brand px-4 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-black transition-opacity hover:opacity-85"
            >
              Open WhatsApp again
            </a>

            <button
              type="button"
              onClick={() => {
                clear();
                setFields(emptyFields);
                setPrepared(null);
              }}
              className="mt-4 w-full text-center text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted underline underline-offset-4 hover:text-black"
            >
              Clear cart and start again
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 border-t border-line pt-5">
            <fieldset className="space-y-4">
              <legend className="font-display text-xl">Delivery details</legend>

              <div>
                <label
                  htmlFor="order-name"
                  className="mb-1.5 block text-[0.6875rem] font-semibold uppercase tracking-[0.14em]"
                >
                  Full name
                </label>
                <input
                  id="order-name"
                  name="name"
                  autoComplete="name"
                  value={fields.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "order-name-error" : undefined}
                  className={inputClass}
                />
                {errors.name ? (
                  <p id="order-name-error" className="mt-1.5 text-xs text-red-700">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="order-phone"
                  className="mb-1.5 block text-[0.6875rem] font-semibold uppercase tracking-[0.14em]"
                >
                  Phone number
                </label>
                <input
                  id="order-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="e.g. 0803 123 4567"
                  value={fields.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "order-phone-error" : undefined}
                  className={inputClass}
                />
                {errors.phone ? (
                  <p id="order-phone-error" className="mt-1.5 text-xs text-red-700">
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="order-address"
                  className="mb-1.5 block text-[0.6875rem] font-semibold uppercase tracking-[0.14em]"
                >
                  Delivery address
                </label>
                <input
                  id="order-address"
                  name="address"
                  autoComplete="street-address"
                  value={fields.address}
                  onChange={(event) => updateField("address", event.target.value)}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? "order-address-error" : undefined}
                  className={inputClass}
                />
                {errors.address ? (
                  <p id="order-address-error" className="mt-1.5 text-xs text-red-700">
                    {errors.address}
                  </p>
                ) : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="order-city"
                    className="mb-1.5 block text-[0.6875rem] font-semibold uppercase tracking-[0.14em]"
                  >
                    City
                  </label>
                  <input
                    id="order-city"
                    name="city"
                    autoComplete="address-level2"
                    value={fields.city}
                    onChange={(event) => updateField("city", event.target.value)}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? "order-city-error" : undefined}
                    className={inputClass}
                  />
                  {errors.city ? (
                    <p id="order-city-error" className="mt-1.5 text-xs text-red-700">
                      {errors.city}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="order-state"
                    className="mb-1.5 block text-[0.6875rem] font-semibold uppercase tracking-[0.14em]"
                  >
                    State <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <input
                    id="order-state"
                    name="state"
                    autoComplete="address-level1"
                    value={fields.state}
                    onChange={(event) => updateField("state", event.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="order-notes"
                  className="mb-1.5 block text-[0.6875rem] font-semibold uppercase tracking-[0.14em]"
                >
                  Delivery notes <span className="font-normal text-muted">(optional)</span>
                </label>
                <textarea
                  id="order-notes"
                  name="notes"
                  rows={2}
                  value={fields.notes}
                  onChange={(event) => updateField("notes", event.target.value)}
                  className="w-full rounded-lg border border-line bg-cream px-3 py-2 text-sm outline-none transition-colors focus:border-black"
                />
              </div>
            </fieldset>

            {serverError ? (
              <p
                role="alert"
                className="mt-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800"
              >
                {serverError}
              </p>
            ) : null}

            {stockBlocked ? (
              <p className="mt-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-800">
                Some items are sold out or exceed the available stock. Update the quantities or
                remove the item to continue.
              </p>
            ) : null}

            <Button type="submit" disabled={submitting || stockBlocked} className="mt-5 w-full">
              {submitting ? "Creating order…" : "Send order on WhatsApp"}
            </Button>

            <p className="mt-3 text-xs leading-relaxed text-muted">
              No payment is taken online. Your order record is created first, then WhatsApp opens
              with your details. Hair care prices are confirmed by the owner; perfume and skincare
              prices are references. The final total and delivery cost are agreed on WhatsApp.
            </p>
          </form>
        )}
      </aside>
    </div>
  );
}
