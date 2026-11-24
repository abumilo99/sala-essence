import { formatNaira, ownershipLabel } from "@/lib/catalogue";
import type { CartItem } from "@/components/cart/cart-provider";

export type OrderCustomer = {
  name: string;
  phone: string;
  address: string;
  city: string;
  state?: string;
  notes?: string;
};

function lineTotal(item: CartItem): number {
  return item.priceNaira * item.quantity;
}

export function buildOrderMessage({
  reference,
  items,
  customer,
  subtotalNaira,
}: {
  reference: string;
  items: CartItem[];
  customer: OrderCustomer;
  subtotalNaira: number;
}): string {
  const lines = [
    "Hello SÀLÀ ESSENCE, I would like to order:",
    "",
    `Ref: ${reference}`,
    "",
    ...items.map((item, index) => {
      const size = item.size ? ` — ${item.size}` : "";
      return `${index + 1}. ${item.name}${size} — ×${item.quantity} — ${formatNaira(
        lineTotal(item),
      )} (${ownershipLabel(item)})`;
    }),
    "",
    `Subtotal: ${formatNaira(subtotalNaira)}`,
    "Delivery: confirmed by SÀLÀ ESSENCE",
    "",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}`,
    `City: ${customer.city}`,
  ];

  if (customer.state) lines.push(`State: ${customer.state}`);
  if (customer.notes) lines.push(`Notes: ${customer.notes}`);

  lines.push("", "Please confirm availability, delivery cost and payment. Thank you.");

  return lines.join("\n");
}
