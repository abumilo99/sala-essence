import { NextResponse } from "next/server";
import type { CartItem } from "@/components/cart/cart-provider";
import { loadShopProducts } from "@/lib/catalogue-source";
import { buildOrderMessage, type OrderCustomer } from "@/lib/order-message";
import { waLinkFor } from "@/lib/site";
import { loadSiteContent } from "@/lib/site-content";
import { normaliseWhatsApp } from "@/lib/site-content-types";

export const runtime = "nodejs";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "") ?? "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

type RequestBody = {
  items?: unknown;
  customer?: unknown;
};

type CleanCustomer = OrderCustomer & { state?: string; notes?: string };

function text(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) return null;
  return trimmed;
}

function optionalText(value: unknown, max: number): string | undefined | null {
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  if (trimmed.length > max) return null;
  return trimmed;
}

function readCustomer(value: unknown): CleanCustomer | null {
  if (!value || typeof value !== "object") return null;
  const customer = value as Record<string, unknown>;

  const name = text(customer.name, 120);
  const phone = text(customer.phone, 30);
  const address = text(customer.address, 300);
  const city = text(customer.city, 100);
  const state = optionalText(customer.state, 100);
  const notes = optionalText(customer.notes, 500);

  if (!name || name.length < 2) return null;
  if (!phone) return null;
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return null;
  if (!address || address.length < 5) return null;
  if (!city || city.length < 2) return null;
  if (state === null || notes === null) return null;

  return { name, phone, address, city, state, notes };
}

export async function POST(request: Request) {
  let body: RequestBody;
  try {
    body = (await request.json()) as RequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const customer = readCustomer(body.customer);
  if (!customer) {
    return NextResponse.json({ error: "Check your delivery details and try again." }, { status: 400 });
  }

  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 50) {
    return NextResponse.json({ error: "Your cart is empty or too large." }, { status: 400 });
  }

  const requested = new Map<string, number>();
  for (const raw of body.items) {
    if (!raw || typeof raw !== "object") {
      return NextResponse.json({ error: "Invalid cart item." }, { status: 400 });
    }
    const item = raw as Record<string, unknown>;
    const slug = typeof item.slug === "string" ? item.slug.trim() : "";
    const quantity = item.quantity;

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 100) {
      return NextResponse.json({ error: "Invalid cart item." }, { status: 400 });
    }
    if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return NextResponse.json({ error: "Invalid item quantity." }, { status: 400 });
    }

    requested.set(slug, Math.min(99, (requested.get(slug) ?? 0) + quantity));
  }

  const catalogue = await loadShopProducts();
  const lines: CartItem[] = [];

  for (const [slug, quantity] of requested) {
    const product = catalogue.find((item) => item.slug === slug);
    if (!product) {
      return NextResponse.json(
        { error: "One of your items is no longer available. Refresh your cart and try again." },
        { status: 400 },
      );
    }

    if (product.stock?.tracked && product.stock.quantity < quantity) {
      const message =
        product.stock.quantity <= 0
          ? `${product.name} is sold out. Please remove it from your cart.`
          : `Only ${product.stock.quantity} of ${product.name} left in stock. Update your cart and try again.`;
      return NextResponse.json({ error: message }, { status: 409 });
    }

    lines.push({
      slug: product.slug,
      name: product.name,
      size: product.size,
      ownership: product.ownership,
      manufacturer: product.manufacturer,
      priceNaira: product.priceNaira,
      image: product.image,
      imageAlt: product.imageAlt,
      quantity,
    });
  }

  if (!lines.length) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      { error: "Ordering is not connected yet. Please message us on WhatsApp." },
      { status: 503 },
    );
  }

  const content = await loadSiteContent();
  const whatsappNumber = normaliseWhatsApp(content.contact.whatsapp);
  if (!whatsappNumber) {
    return NextResponse.json(
      { error: "The WhatsApp line is not published yet." },
      { status: 503 },
    );
  }

  const subtotalNaira = lines.reduce(
    (total, line) => total + line.priceNaira * line.quantity,
    0,
  );

  const payload = {
    customer: {
      name: customer.name,
      phone: customer.phone,
      address: customer.address,
      city: customer.city,
      state: customer.state ?? null,
      notes: customer.notes ?? null,
    },
    items: lines.map((line) => ({
      slug: line.slug,
      name: line.name,
      size: line.size ?? null,
      unit_price_kobo: line.priceNaira * 100,
      quantity: line.quantity,
      ownership: line.ownership,
      manufacturer: line.manufacturer ?? null,
    })),
  };

  type RpcResult = {
    reference?: unknown;
    status?: unknown;
    subtotal_kobo?: unknown;
  };
  let result: RpcResult | null = null;

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/create_order`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ payload }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    result = (await response.json().catch(() => null)) as RpcResult | null;

    if (!response.ok || !result?.reference) {
      console.error("[orders] create_order failed", response.status, result);
      return NextResponse.json(
        { error: "We could not save the order. Please try again, or message us on WhatsApp." },
        { status: 503 },
      );
    }
  } catch (error) {
    console.error("[orders] create_order request failed", error);
    return NextResponse.json(
      { error: "We could not reach the order service. Check your connection and try again." },
      { status: 503 },
    );
  }

  if (!result || typeof result.reference !== "string") {
    return NextResponse.json(
      { error: "We could not save the order. Please try again, or message us on WhatsApp." },
      { status: 503 },
    );
  }

  const reference = result.reference;
  const storedSubtotal =
    typeof result.subtotal_kobo === "number"
      ? Math.round(result.subtotal_kobo / 100)
      : subtotalNaira;

  const message = buildOrderMessage({
    reference,
    items: lines,
    customer,
    subtotalNaira: storedSubtotal,
  });

  const link = waLinkFor(whatsappNumber, message);
  if (!link) {
    return NextResponse.json(
      { error: "The WhatsApp line is not published yet." },
      { status: 503 },
    );
  }

  return NextResponse.json({
    reference,
    status: "pending_confirmation",
    subtotalNaira: storedSubtotal,
    whatsappUrl: link,
  });
}
