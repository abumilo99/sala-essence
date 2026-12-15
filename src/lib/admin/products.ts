import "server-only";

import { createServerSupabase } from "@/lib/supabase/server";

export type AdminProductImage = {
  id: string;
  storage_path: string;
  alt_text: string;
  is_cover: boolean;
  approval_status: string;
  sort_order: number;
};

export type AdminProduct = {
  id: string;
  slug: string;
  name: string;
  category: "hair-care" | "perfume" | "skincare";
  ownership: "own_brand" | "resale";
  manufacturer_name: string | null;
  size_label: string | null;
  size_note: string | null;
  short_description: string;
  description: string;
  price_kobo: number;
  price_source: "owner_list" | "reference";
  track_stock: boolean;
  stock_quantity: number;
  low_stock_threshold: number;
  is_active: boolean;
  is_featured: boolean;
  sort_order: number;
  archived_at: string | null;
  images: AdminProductImage[];
};

type Row = Omit<AdminProduct, "category" | "images"> & {
  categories: { slug: string } | { slug: string }[] | null;
  product_images: AdminProductImage[] | null;
};

const columns = [
  "id",
  "slug",
  "name",
  "ownership",
  "manufacturer_name",
  "size_label",
  "size_note",
  "short_description",
  "description",
  "price_kobo",
  "price_source",
  "track_stock",
  "stock_quantity",
  "low_stock_threshold",
  "is_active",
  "is_featured",
  "sort_order",
  "archived_at",
  "categories!inner(slug)",
  "product_images(id,storage_path,alt_text,is_cover,approval_status,sort_order)",
].join(",");

function mapRow(row: Row): AdminProduct {
  const category = Array.isArray(row.categories) ? row.categories[0] : row.categories;
  const images = [...(row.product_images ?? [])].sort((a, b) => {
    if (a.is_cover !== b.is_cover) return a.is_cover ? -1 : 1;
    return a.sort_order - b.sort_order;
  });

  return {
    ...row,
    category: (category?.slug ?? "hair-care") as AdminProduct["category"],
    images,
  };
}

export async function loadAdminProducts(): Promise<AdminProduct[]> {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("products")
    .select(columns)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    console.error("[admin] could not load products", error.message);
    return [];
  }

  return (data as unknown as Row[]).map(mapRow);
}

export async function loadAdminProduct(slug: string): Promise<AdminProduct | null> {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("products")
    .select(columns)
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) {
    if (error) console.error("[admin] could not load product", error.message);
    return null;
  }

  return mapRow(data as unknown as Row);
}

export type AdminOrder = {
  id: string;
  reference: string;
  customer_name: string;
  phone: string;
  address: string;
  city: string;
  state: string | null;
  notes: string | null;
  owner_note: string | null;
  items: Array<{
    slug: string;
    name: string;
    size?: string | null;
    unit_price_kobo: number;
    quantity: number;
    ownership?: string;
    manufacturer?: string | null;
  }>;
  subtotal_kobo: number;
  delivery_fee_kobo: number | null;
  total_kobo: number;
  status: string;
  payment_status: string;
  stock_committed: boolean;
  is_preview: boolean;
  created_at: string;
  updated_at: string;
};

const orderColumns =
  "id,reference,customer_name,phone,address,city,state,notes,owner_note,items,subtotal_kobo,delivery_fee_kobo,total_kobo,status,payment_status,stock_committed,is_preview,created_at,updated_at";

export async function loadAdminOrders(status?: string): Promise<AdminOrder[]> {
  const supabase = await createServerSupabase();
  let query = supabase
    .from("orders")
    .select(orderColumns)
    .order("created_at", { ascending: false })
    .limit(100);

  if (status) query = query.eq("status", status);

  const { data, error } = await query;
  if (error) {
    console.error("[admin] could not load orders", error.message);
    return [];
  }
  return (data ?? []) as unknown as AdminOrder[];
}

export async function loadAdminOrder(reference: string): Promise<AdminOrder | null> {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("orders")
    .select(orderColumns)
    .eq("reference", reference)
    .maybeSingle();

  if (error || !data) {
    if (error) console.error("[admin] could not load order", error.message);
    return null;
  }
  return data as unknown as AdminOrder;
}

export type AdminOrderEvent = {
  id: number;
  action: string;
  note: string | null;
  actor_email: string | null;
  created_at: string;
};

export async function loadAdminOrderEvents(orderId: string): Promise<AdminOrderEvent[]> {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("order_events")
    .select("id,action,note,actor_email,created_at")
    .eq("order_id", orderId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[admin] could not load order events", error.message);
    return [];
  }
  return (data ?? []) as AdminOrderEvent[];
}
