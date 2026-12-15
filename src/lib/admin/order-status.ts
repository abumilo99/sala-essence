export const orderStatuses = [
  "pending_confirmation",
  "confirmed",
  "processing",
  "fulfilled",
  "cancelled",
] as const;

export type OrderStatus = (typeof orderStatuses)[number];

export const orderStatusMeta: Record<
  OrderStatus,
  { label: string; description: string; badge: string }
> = {
  pending_confirmation: {
    label: "Pending confirmation",
    description: "New order. Confirm it once you have agreed the details on WhatsApp.",
    badge: "bg-brand text-black",
  },
  confirmed: {
    label: "Confirmed",
    description: "The order is agreed. Stock is reduced the first time you confirm.",
    badge: "bg-black text-cream",
  },
  processing: {
    label: "Processing",
    description: "Packing or arranging delivery.",
    badge: "bg-sand text-black",
  },
  fulfilled: {
    label: "Fulfilled",
    description: "Delivered or handed over.",
    badge: "bg-green-100 text-green-900",
  },
  cancelled: {
    label: "Cancelled",
    description: "Cancelled. Stock is put back if it had been reduced.",
    badge: "bg-red-100 text-red-800",
  },
};

export function isOrderStatus(value: string): value is OrderStatus {
  return (orderStatuses as readonly string[]).includes(value);
}

export function orderStatusLabel(value: string): string {
  return isOrderStatus(value) ? orderStatusMeta[value].label : value;
}

export function orderStatusBadge(value: string): string {
  return isOrderStatus(value) ? orderStatusMeta[value].badge : "bg-sand text-black";
}

/** Next step in the normal flow, for the primary button on an order. */
export function nextOrderStatus(value: string): OrderStatus | null {
  switch (value) {
    case "pending_confirmation":
      return "confirmed";
    case "confirmed":
      return "processing";
    case "processing":
      return "fulfilled";
    default:
      return null;
  }
}
