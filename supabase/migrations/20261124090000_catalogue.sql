-- Phase 3 catalogue foundation.
--
-- Scope: categories, products, variants and images only. Orders, reviews and testimonials
-- arrive in their own phases.
--
-- This migration seeds category names and nothing else. No product, price, stock, review or
-- testimonial is seeded: those must come from the owner's approved sheet.
--
-- Status: written 24 Nov 2026, NOT YET APPLIED OR TESTED against a live Postgres instance.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------

create type public.product_ownership as enum ('own_brand', 'resale');
create type public.product_image_kind as enum ('original', 'processed', 'thumbnail');
create type public.image_approval_status as enum ('pending', 'approved', 'rejected');

-- ---------------------------------------------------------------------------
-- Shared trigger
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- categories
-- ---------------------------------------------------------------------------

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (length(btrim(name)) > 0),
  intro text,
  hero_image_path text,
  sort_order smallint not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger categories_set_updated_at
before update on public.categories
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- products
-- ---------------------------------------------------------------------------

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (length(btrim(name)) > 0),
  category_id uuid not null references public.categories (id) on delete restrict,
  ownership public.product_ownership not null default 'own_brand',
  manufacturer_name text,
  short_description text not null default '',
  description text not null default '',
  details text,
  ingredients text,
  usage_instructions text,
  size_label text,
  price_kobo integer not null check (price_kobo > 0),
  compare_at_price_kobo integer check (
    compare_at_price_kobo is null or compare_at_price_kobo > price_kobo
  ),
  sku text unique,
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  low_stock_threshold integer not null default 3 check (low_stock_threshold >= 0),
  is_active boolean not null default true,
  is_featured boolean not null default false,
  archived_at timestamptz,
  search_vector tsvector generated always as (
    to_tsvector(
      'simple',
      coalesce(name, '') || ' ' ||
      coalesce(short_description, '') || ' ' ||
      coalesce(description, '')
    )
  ) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_resale_needs_manufacturer check (
    ownership = 'own_brand' or length(btrim(coalesce(manufacturer_name, ''))) > 0
  )
);

create index products_category_active_idx
  on public.products (category_id, is_active)
  where archived_at is null;

create index products_featured_idx
  on public.products (is_featured)
  where is_active and archived_at is null;

create index products_search_idx on public.products using gin (search_vector);

create trigger products_set_updated_at
before update on public.products
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- product_variants
-- ---------------------------------------------------------------------------

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  name text not null check (length(btrim(name)) > 0),
  sku text unique,
  price_kobo integer check (price_kobo is null or price_kobo > 0),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  is_active boolean not null default true,
  sort_order smallint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index product_variants_product_idx on public.product_variants (product_id, sort_order);

create trigger product_variants_set_updated_at
before update on public.product_variants
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- product_images
-- ---------------------------------------------------------------------------

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  storage_path text not null check (length(btrim(storage_path)) > 0),
  kind public.product_image_kind not null default 'processed',
  alt_text text not null check (length(btrim(alt_text)) > 0),
  width integer check (width is null or width > 0),
  height integer check (height is null or height > 0),
  sha256 text check (sha256 is null or sha256 ~ '^[a-f0-9]{64}$'),
  source_image_id uuid references public.product_images (id) on delete set null,
  approval_status public.image_approval_status not null default 'pending',
  approved_at timestamptz,
  sort_order smallint not null default 0,
  is_cover boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint product_images_approved_needs_date check (
    approval_status <> 'approved' or approved_at is not null
  )
);

create index product_images_product_idx on public.product_images (product_id, sort_order);

create unique index product_images_one_cover_idx
  on public.product_images (product_id)
  where is_cover;

create trigger product_images_set_updated_at
before update on public.product_images
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security: public read-only, writes only through the service role
-- ---------------------------------------------------------------------------

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;

create policy "Active categories are publicly readable"
on public.categories for select
to anon, authenticated
using (is_active);

create policy "Active products are publicly readable"
on public.products for select
to anon, authenticated
using (is_active and archived_at is null);

create policy "Active variants of visible products are publicly readable"
on public.product_variants for select
to anon, authenticated
using (
  is_active
  and exists (
    select 1
    from public.products p
    where p.id = product_variants.product_id
      and p.is_active
      and p.archived_at is null
  )
);

create policy "Approved images of visible products are publicly readable"
on public.product_images for select
to anon, authenticated
using (
  approval_status = 'approved'
  and exists (
    select 1
    from public.products p
    where p.id = product_images.product_id
      and p.is_active
      and p.archived_at is null
  )
);

grant select on public.categories to anon, authenticated;
grant select on public.products to anon, authenticated;
grant select on public.product_variants to anon, authenticated;
grant select on public.product_images to anon, authenticated;

grant all on public.categories to service_role;
grant all on public.products to service_role;
grant all on public.product_variants to service_role;
grant all on public.product_images to service_role;

-- ---------------------------------------------------------------------------
-- Storage bucket for approved product imagery
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Product images are publicly readable"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'product-images');

-- ---------------------------------------------------------------------------
-- Seed: category names only. Copy, products, prices and stock are not seeded.
-- ---------------------------------------------------------------------------

insert into public.categories (slug, name, sort_order)
values
  ('hair-care', 'Hair care', 1),
  ('perfume', 'Perfume', 2),
  ('skincare', 'Skincare', 3)
on conflict (slug) do nothing;
