-- Phase 5 step 3: admin write access, photo storage, stock tracking and order workflow.
-- Run this once in the Supabase SQL editor for project bejcsivuktweczfqmuri.
-- Run phase5_step2.sql first if you have not already.
-- Safe to re-run: columns and tables use IF NOT EXISTS, policies are replaced.

begin;

-- Phase 5 step 3: full admin write access, photo storage, stock tracking and order workflow.
--
-- Adds everything the dashboard needs after sign-in:
--   * admin write policies on the catalogue tables and on both image buckets
--   * products.track_stock so stock is only shown and enforced for products the owner tracks
--   * order status changes through admin_set_order_status(), which reduces stock once on
--     confirmation and puts it back if a confirmed order is cancelled
--   * an order_events audit trail of every status change
--
-- Safe to re-run: columns and tables use IF NOT EXISTS, policies are dropped first.

-- ---------------------------------------------------------------------------
-- Stock tracking
-- ---------------------------------------------------------------------------

alter table public.products
  add column if not exists track_stock boolean not null default false;

comment on column public.products.track_stock is
  'When true the storefront shows stock from stock_quantity, sold out products cannot be added to the cart, and confirming an order reduces the quantity. Products seeded at 0 stay untracked until the owner sets a real quantity.';

-- ---------------------------------------------------------------------------
-- Order workflow fields and audit trail
-- ---------------------------------------------------------------------------

alter table public.orders
  add column if not exists stock_committed boolean not null default false,
  add column if not exists owner_note text;

do $$
begin
  alter table public.orders
    add constraint orders_owner_note_length
    check (owner_note is null or char_length(owner_note) <= 500);
exception
  when duplicate_object then null;
end $$;

create table if not exists public.order_events (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders (id) on delete cascade,
  action text not null check (char_length(action) between 1 and 80),
  note text check (note is null or char_length(note) <= 500),
  actor_email text,
  created_at timestamptz not null default now()
);

create index if not exists order_events_order_idx
  on public.order_events (order_id, created_at desc);

alter table public.order_events enable row level security;

drop policy if exists order_events_admin_select on public.order_events;
create policy order_events_admin_select
on public.order_events for select
to authenticated
using (public.is_admin());

revoke all on public.order_events from anon, authenticated;
grant select on public.order_events to authenticated;
grant all on public.order_events to service_role;

-- ---------------------------------------------------------------------------
-- Admin write access to the catalogue
--
-- The public read policies stay as they are; these "for all" policies let an
-- aal2 allowlisted admin read inactive and archived rows and change them.
-- ---------------------------------------------------------------------------

drop policy if exists "Admins manage categories" on public.categories;
create policy "Admins manage categories"
on public.categories for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products"
on public.products for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admins manage product variants" on public.product_variants;
create policy "Admins manage product variants"
on public.product_variants for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admins manage product images" on public.product_images;
create policy "Admins manage product images"
on public.product_images for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

grant insert, update, delete on public.categories to authenticated;
grant insert, update, delete on public.products to authenticated;
grant insert, update, delete on public.product_variants to authenticated;
grant insert, update, delete on public.product_images to authenticated;

-- Orders: admins may only edit their own private note directly. Status changes go through
-- admin_set_order_status() so stock and the audit trail stay in step.
revoke update on public.orders from authenticated;
grant update (owner_note) on public.orders to authenticated;

-- ---------------------------------------------------------------------------
-- Image storage
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do nothing;

drop policy if exists "Admins manage product images bucket" on storage.objects;
create policy "Admins manage product images bucket"
on storage.objects for all
to authenticated
using (bucket_id = 'product-images' and public.is_admin())
with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "Site images are publicly readable" on storage.objects;
create policy "Site images are publicly readable"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'site-images');

drop policy if exists "Admins manage site images bucket" on storage.objects;
create policy "Admins manage site images bucket"
on storage.objects for all
to authenticated
using (bucket_id = 'site-images' and public.is_admin())
with check (bucket_id = 'site-images' and public.is_admin());

-- ---------------------------------------------------------------------------
-- Order status workflow
-- ---------------------------------------------------------------------------

create or replace function public.admin_set_order_status(
  p_reference text,
  p_status text,
  p_note text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_order public.orders%rowtype;
  v_status public.order_status;
  v_item jsonb;
  v_qty integer;
  v_slug text;
  v_actor text;
begin
  if not public.is_admin() then
    raise exception 'Not authorised.' using errcode = '42501';
  end if;

  begin
    v_status := p_status::public.order_status;
  exception
    when invalid_text_representation then
      raise exception 'Unknown order status.';
  end;

  select * into v_order
    from public.orders
   where reference = p_reference
   for update;

  if not found then
    raise exception 'Order not found.';
  end if;

  if v_order.status = v_status then
    return jsonb_build_object(
      'reference', v_order.reference,
      'status', v_order.status::text,
      'stock_committed', v_order.stock_committed,
      'changed', false
    );
  end if;

  -- Confirming (or advancing) an order takes stock once for tracked products.
  if not v_order.stock_committed and v_status in ('confirmed', 'processing', 'fulfilled') then
    for v_item in select value from jsonb_array_elements(v_order.items) loop
      v_slug := v_item ->> 'slug';
      v_qty := coalesce((v_item ->> 'quantity')::integer, 0);
      if v_slug is not null and v_qty > 0 then
        update public.products
           set stock_quantity = greatest(stock_quantity - v_qty, 0)
         where slug = v_slug
           and track_stock;
      end if;
    end loop;
    v_order.stock_committed := true;
  end if;

  -- Cancelling a confirmed order puts its stock back.
  if v_order.stock_committed and v_status = 'cancelled' then
    for v_item in select value from jsonb_array_elements(v_order.items) loop
      v_slug := v_item ->> 'slug';
      v_qty := coalesce((v_item ->> 'quantity')::integer, 0);
      if v_slug is not null and v_qty > 0 then
        update public.products
           set stock_quantity = stock_quantity + v_qty
         where slug = v_slug
           and track_stock;
      end if;
    end loop;
    v_order.stock_committed := false;
  end if;

  update public.orders
     set status = v_status,
         stock_committed = v_order.stock_committed
   where id = v_order.id;

  v_actor := auth.jwt() ->> 'email';

  insert into public.order_events (order_id, action, note, actor_email)
  values (
    v_order.id,
    'status:' || v_status::text,
    nullif(btrim(coalesce(p_note, '')), ''),
    v_actor
  );

  return jsonb_build_object(
    'reference', v_order.reference,
    'status', v_status::text,
    'stock_committed', v_order.stock_committed,
    'changed', true
  );
end;
$$;

revoke all on function public.admin_set_order_status(text, text, text) from public;
grant execute on function public.admin_set_order_status(text, text, text) to authenticated;

notify pgrst, 'reload schema';

select
  (select count(*) from public.products) as products,
  (select count(*) from public.order_events) as order_events;

commit;

-- Confirmation
select column_name from information_schema.columns
 where table_schema = 'public' and table_name = 'products' and column_name = 'track_stock';
