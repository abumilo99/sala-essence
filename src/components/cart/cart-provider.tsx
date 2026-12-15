"use client";

import type { Ownership } from "@/lib/catalogue";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartItem = {
  slug: string;
  name: string;
  size?: string;
  ownership: Ownership;
  manufacturer?: string;
  priceNaira: number;
  image: string;
  imageAlt: string;
  quantity: number;
  /** Remaining stock when the owner tracks it; undefined means untracked. */
  stockAvailable?: number;
};

type CartContextValue = {
  items: CartItem[];
  ready: boolean;
  count: number;
  subtotalNaira: number;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "sala-cart-v1";
const MAX_QUANTITY = 99;

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.priceNaira === "number" &&
    Number.isFinite(item.priceNaira) &&
    item.priceNaira >= 0 &&
    typeof item.image === "string" &&
    typeof item.imageAlt === "string" &&
    (item.ownership === "own_brand" || item.ownership === "resale") &&
    (item.manufacturer === undefined || typeof item.manufacturer === "string") &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    (item.stockAvailable === undefined ||
      (typeof item.stockAvailable === "number" && item.stockAvailable >= 0))
  );
}

function clampQuantity(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)));
}

/** Quantity ceiling for a line: the tracked stock, otherwise the cart maximum. */
function quantityCap(available?: number): number {
  if (available === undefined) return MAX_QUANTITY;
  return Math.max(1, Math.min(MAX_QUANTITY, Math.floor(available)));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed.filter(isCartItem));
      }
    } catch {
      // Storage may be unavailable or hold stale data; start with an empty cart.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be full or blocked; the in-memory cart still works.
    }
  }, [items, ready]);

  const addItem = useCallback((item: Omit<CartItem, "quantity">, quantity = 1) => {
    if (item.stockAvailable !== undefined && item.stockAvailable <= 0) return;

    setItems((current) => {
      const existing = current.find((line) => line.slug === item.slug);
      if (existing) {
        const cap = quantityCap(item.stockAvailable ?? existing.stockAvailable);
        return current.map((line) =>
          line.slug === item.slug
            ? {
                ...line,
                stockAvailable: item.stockAvailable ?? line.stockAvailable,
                quantity: Math.min(cap, clampQuantity(line.quantity + quantity)),
              }
            : line,
        );
      }
      return [
        ...current,
        {
          ...item,
          quantity: Math.min(quantityCap(item.stockAvailable), clampQuantity(quantity)),
        },
      ];
    });
  }, []);

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setItems((current) =>
      current.map((line) =>
        line.slug === slug
          ? { ...line, quantity: Math.min(quantityCap(line.stockAvailable), clampQuantity(quantity)) }
          : line,
      ),
    );
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((current) => current.filter((line) => line.slug !== slug));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((total, line) => total + line.quantity, 0);
    const subtotalNaira = items.reduce(
      (total, line) => total + line.priceNaira * line.quantity,
      0,
    );
    return { items, ready, count, subtotalNaira, addItem, setQuantity, removeItem, clear };
  }, [items, ready, addItem, setQuantity, removeItem, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
