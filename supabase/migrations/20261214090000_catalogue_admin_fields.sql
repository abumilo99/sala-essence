-- Phase 5 step 1: fields needed when the catalogue moves into the database.
--
-- sort_order      keeps the owner-approved display order on the shop and home pages.
-- price_source    keeps the public "confirmed price" / "reference price" labels honest.
-- size_note       carries the owner note about other sizes (for example the 100 ml oil).
-- focal_point     keeps the crop position for the cover image.
-- note            carries the image provenance note shown on the product page.

alter table public.products
  add column if not exists sort_order smallint not null default 0,
  add column if not exists price_source text not null default 'reference',
  add column if not exists size_note text;

alter table public.products
  drop constraint if exists products_price_source_check;

alter table public.products
  add constraint products_price_source_check
  check (price_source in ('owner_list', 'reference'));

alter table public.product_images
  add column if not exists focal_point text,
  add column if not exists note text;

create unique index if not exists product_images_product_path_idx
  on public.product_images (product_id, storage_path);

create index if not exists products_sort_order_idx
  on public.products (sort_order, name)
  where archived_at is null;

notify pgrst, 'reload schema';
