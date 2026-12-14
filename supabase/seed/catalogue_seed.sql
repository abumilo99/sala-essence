-- Catalogue seed generated from src/lib/catalogue.ts on 2026-12-14.
-- Do not edit by hand: change the source file and re-run scripts/export-catalogue-seed.ts.
-- Transcribes 23 products with their current prices, sizes, notes and images.
-- Stock is left at 0 (not tracked yet); the storefront stock display arrives later in Phase 5.

insert into public.products (
  slug,
  name,
  category_id,
  ownership,
  manufacturer_name,
  size_label,
  short_description,
  description,
  price_kobo,
  price_source,
  stock_quantity,
  low_stock_threshold,
  is_active,
  is_featured,
  sort_order,
  size_note
)
select
  v.slug,
  v.name,
  c.id,
  v.ownership::public.product_ownership,
  v.manufacturer,
  v.size_label,
  v.short_description,
  v.description,
  v.price_kobo::integer,
  v.price_source,
  0,
  3,
  true,
  false,
  v.sort_order::smallint,
  v.size_note
from (values
  ('hair-shampoo', 'Hair Shampoo', 'hair-care', 'own_brand', 'SÀLÀ ESSENCE', '250 ml', 'Cleanse · Nourish · Care', 'SÀLÀ ESSENCE Hair Shampoo, 250 ml. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.', 350000, 'owner_list', 0, null::text),
  ('leave-in-conditioner', 'Leave-In Conditioner', 'hair-care', 'own_brand', 'SÀLÀ ESSENCE', '250 ml', 'Detangle · Protect · Moisturize', 'SÀLÀ ESSENCE Leave-In Conditioner, 250 ml. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.', 550000, 'owner_list', 1, null::text),
  ('deep-conditioner', 'Deep Conditioner', 'hair-care', 'own_brand', 'SÀLÀ ESSENCE', '250 g', 'Repair · Strengthen · Nourish', 'SÀLÀ ESSENCE Deep Conditioner, 250 g. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.', 350000, 'owner_list', 2, null::text),
  ('hair-growth-spray', 'Hair Growth Spray', 'hair-care', 'own_brand', 'SÀLÀ ESSENCE', '100 ml', 'Moisturize · Refresh · Nourish', 'SÀLÀ ESSENCE Hair Growth Spray, 100 ml. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.', 400000, 'owner_list', 3, null::text),
  ('hair-growth-oil', 'Hair Growth Oil', 'hair-care', 'own_brand', 'SÀLÀ ESSENCE', '50 ml', 'Nourish · Straighten · Promote growth', 'SÀLÀ ESSENCE Hair Growth Oil, 50 ml. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.', 350000, 'owner_list', 4, 'A 100 ml size is also on the owner''s price list at ₦7,000; ask on WhatsApp.'),
  ('hair-growth-butter', 'Hair Growth Butter', 'hair-care', 'own_brand', 'SÀLÀ ESSENCE', '250 g', 'For all hair types · Made for HIM & HER', 'SÀLÀ ESSENCE Hair Growth Butter, 250 g. Part of our own hair care line, made for HIM & HER and for all hair types. See the pack for directions and ingredients.', 600000, 'owner_list', 5, 'Weight as printed on the pack.'),
  ('qaed-al-fursan-unlimited', 'Qaed Al Fursan Unlimited', 'perfume', 'resale', 'Lattafa', null::text, 'Eau de parfum', 'Qaed Al Fursan Unlimited by Lattafa. Sourced for resale; SÀLÀ ESSENCE does not manufacture this perfume. Original bottle and packaging are shown.', 2500000, 'reference', 6, null::text),
  ('fakhar', 'Fakhar', 'perfume', 'resale', 'Lattafa', null::text, 'Eau de parfum', 'Fakhar by Lattafa. Sourced for resale; SÀLÀ ESSENCE does not manufacture this perfume. Original bottle and packaging are shown.', 3450000, 'reference', 7, null::text),
  ('badee-al-oud-sublime', 'Bade''e Al Oud Sublime', 'perfume', 'resale', 'Lattafa', null::text, 'Eau de parfum', 'Bade''e Al Oud Sublime by Lattafa. Sourced for resale; SÀLÀ ESSENCE does not manufacture this perfume. Original bottle and packaging are shown.', 3600000, 'reference', 8, null::text),
  ('estelin-turmeric-vitamin-c-toner', 'Estelin Turmeric + Vitamin C Brightening Toner', 'skincare', 'resale', 'Estelin', '400 ml', 'Brightening toner', 'Estelin Turmeric + Vitamin C Brightening Toner. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.', 550000, 'reference', 9, null::text),
  ('estelin-turmeric-vitamin-c-cream', 'Estelin Turmeric + Vitamin C Brightening Cream', 'skincare', 'resale', 'Estelin', '200 g', 'Brightening cream', 'Estelin Turmeric + Vitamin C Brightening Cream, 200 g. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.', 500000, 'reference', 10, null::text),
  ('estelin-turmeric-vitamin-c-serum', 'Estelin Turmeric + Vitamin C Brightening Face Serum', 'skincare', 'resale', 'Estelin', '30 ml', 'Brightening serum', 'Estelin Turmeric + Vitamin C Brightening Face Serum, 30 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.', 250000, 'reference', 11, null::text),
  ('estelin-ceramide-centella-toner', 'Estelin B5 Ceramide + Centella Repair Toner', 'skincare', 'resale', 'Estelin', null::text, 'Repair toner', 'Estelin B5 Ceramide + Centella Repair Toner. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.', 550000, 'reference', 12, null::text),
  ('estelin-ceramide-centella-cream', 'Estelin Ceramide + Centella Repair Cream', 'skincare', 'resale', 'Estelin', '200 g', 'Repair cream', 'Estelin Ceramide + Centella Repair Cream, 200 g. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.', 500000, 'reference', 13, null::text),
  ('estelin-b5-ceramide-serum', 'Estelin B5 Ceramide Repairing Face Serum', 'skincare', 'resale', 'Estelin', '30 ml', 'Repairing serum', 'Estelin B5 Ceramide Repairing Face Serum, 30 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.', 350000, 'reference', 14, null::text),
  ('estelin-retinol-fullerene-toner', 'Estelin Retinol + Fullerene Age-Defying Toner', 'skincare', 'resale', 'Estelin', null::text, 'Age-defying toner', 'Estelin Retinol + Fullerene Age-Defying Toner. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.', 550000, 'reference', 15, null::text),
  ('estelin-retinol-fullerene-cream', 'Estelin Retinol + Fullerene Age-Defying Cream', 'skincare', 'resale', 'Estelin', '200 g', 'Age-defying cream', 'Estelin Retinol + Fullerene Age-Defying Cream, 200 g. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.', 500000, 'reference', 16, null::text),
  ('estelin-retinol-fullerene-serum', 'Estelin Retinol + Fullerene Age-Defying Face Serum', 'skincare', 'resale', 'Estelin', '30 ml', 'Age-defying serum', 'Estelin Retinol + Fullerene Age-Defying Face Serum, 30 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Estelin packaging is shown.', 400000, 'reference', 17, null::text),
  ('advanced-korean-skin-body-wash', 'Advanced Korean Skin Bright & Clean Body Gel Wash', 'skincare', 'resale', 'Advanced Korean Skin', '1200 ml', 'Body gel wash', 'Advanced Korean Skin Bright & Clean Body Gel Wash, 1200 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Advanced Korean Skin packaging is shown.', 1450000, 'reference', 18, null::text),
  ('advanced-korean-skin-body-lotion', 'Advanced Korean Skin Bright & Smooth Body Lotion', 'skincare', 'resale', 'Advanced Korean Skin', null::text, 'Body lotion', 'Advanced Korean Skin Bright & Smooth Body Lotion. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Advanced Korean Skin packaging is shown. Size is not printed clearly in the photo; confirm it on WhatsApp.', 1550000, 'reference', 19, null::text),
  ('face-facts-ceramide-serum', 'Face Facts Ceramide Serum', 'skincare', 'resale', 'Face Facts', '30 ml', 'Ceramide serum', 'Face Facts Ceramide Serum, 30 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Face Facts packaging is shown.', 450000, 'reference', 20, null::text),
  ('face-facts-oil-control-gel-cream', 'Face Facts Oil Control Moisturising Gel Cream', 'skincare', 'resale', 'Face Facts', '50 ml', 'Oil-control gel cream', 'Face Facts Oil Control Moisturising Gel Cream, 50 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Face Facts packaging is shown.', 550000, 'reference', 21, null::text),
  ('face-facts-oil-control-cleanser', 'Face Facts Oil Control Foaming Cleanser', 'skincare', 'resale', 'Face Facts', '200 ml', 'Oil-control cleanser', 'Face Facts Oil Control Foaming Cleanser, 200 ml. Sourced for resale; SÀLÀ ESSENCE does not manufacture this product. Original Face Facts packaging is shown.', 550000, 'reference', 22, null::text)
) as v(
  slug,
  name,
  category_slug,
  ownership,
  manufacturer,
  size_label,
  short_description,
  description,
  price_kobo,
  price_source,
  sort_order,
  size_note
)
join public.categories c on c.slug = v.category_slug
on conflict (slug) do update set
  name = excluded.name,
  category_id = excluded.category_id,
  ownership = excluded.ownership,
  manufacturer_name = excluded.manufacturer_name,
  size_label = excluded.size_label,
  short_description = excluded.short_description,
  description = excluded.description,
  price_kobo = excluded.price_kobo,
  price_source = excluded.price_source,
  size_note = excluded.size_note,
  sort_order = excluded.sort_order;

insert into public.product_images (
  product_id,
  storage_path,
  kind,
  alt_text,
  width,
  height,
  sha256,
  approval_status,
  approved_at,
  sort_order,
  is_cover,
  focal_point,
  note
)
select
  p.id,
  v.storage_path,
  v.kind::public.product_image_kind,
  v.alt_text,
  v.width::integer,
  v.height::integer,
  v.sha256,
  'approved'::public.image_approval_status,
  now(),
  0::smallint,
  true,
  v.focal_point,
  v.note
from (values
  ('hair-shampoo', '/products/original/hair-care/IMG-20261119-WA0005.jpg', 'original', 'SÀLÀ ESSENCE Hair Shampoo, 250 ml bottle', 720, 1280, 'e39222f53fc38c0d1ce6650405775e9005a3f125ce388e83bb73ff3929ed3ff6', '50% 35%', null::text),
  ('leave-in-conditioner', '/products/original/hair-care/IMG-20261119-WA0012.jpg', 'original', 'SÀLÀ ESSENCE Leave-In Conditioner, 250 ml bottle', 720, 1280, '14ee2ef0aa22e49c9ba86097160d4577556af6b357a6cabc8ed536e2608aeed9', '50% 35%', null::text),
  ('deep-conditioner', '/products/processed/hair-care/deep-conditioner-front.jpg', 'processed', 'SÀLÀ ESSENCE Deep Conditioner, 250 g jar, front label', 390, 460, '6984f5939d5a3064a10d7a017d3c33d97e9f92babee7a59a85872363426338bc', '50% 50%', null::text),
  ('hair-growth-spray', '/products/original/hair-care/IMG-20261119-WA0011.jpg', 'original', 'SÀLÀ ESSENCE Hair Growth Spray, 250 ml bottle', 720, 1280, '2184365b533d512305fc528ceb6bed90d4be933502f60dda34e4739224a2235a', '50% 35%', null::text),
  ('hair-growth-oil', '/products/original/hair-care/IMG-20261119-WA0015.jpg', 'original', 'SÀLÀ ESSENCE Hair Growth Oil dropper bottle', 720, 1280, 'd5813ca1515bbcbf92fb082bb27443f928cd66ab0f2c339a3563bab27dd5e545', '50% 30%', null::text),
  ('hair-growth-butter', '/products/processed/hair-care/hair-growth-butter-crop.jpg', 'processed', 'SÀLÀ ESSENCE Hair Growth Butter, 250 ml jar', 360, 485, '4e163dd87ff828c7e5abee01462c820eed3b6f5d1c757f080a3aef15dd9a4329', '50% 45%', null::text),
  ('qaed-al-fursan-unlimited', '/products/original/perfume/IMG-20261119-WA0047.jpg', 'original', 'Qaed Al Fursan Unlimited perfume bottle and box', 960, 1280, '69a04a57a966472dff663c70dc767b61da21fdbed6e857b422a4053732ca302c', '50% 45%', null::text),
  ('fakhar', '/products/original/perfume/IMG-20261119-WA0057.jpg', 'original', 'Fakhar perfume bottle and gold box', 960, 1280, 'b54d7996d3f6360e7d6c17368a35ed725a43f1a259dd747a5ee929bb98db9581', '50% 40%', null::text),
  ('badee-al-oud-sublime', '/products/processed/perfume/badee-al-oud-sublime-crop.jpg', 'processed', 'Bade''e Al Oud Sublime perfume bottle', 460, 660, '78b266b44bd3159e4ed30ee5cfdca013280643d29b8f73782c47f5f28c8e47fe', '50% 50%', null::text),
  ('estelin-turmeric-vitamin-c-toner', '/products/processed/skincare/estelin-turmeric-vitamin-c-toner.jpg', 'processed', 'Estelin Turmeric + Vitamin C Brightening Toner, range photo', 600, 1000, '850baf5da18ae652d69c54fb3b9e7d465eab329dd4734023ea77c853a6da9e44', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('estelin-turmeric-vitamin-c-cream', '/products/processed/skincare/estelin-turmeric-vitamin-c-cream.jpg', 'processed', 'Estelin Turmeric + Vitamin C Brightening Cream, range photo', 600, 1000, '2987d7f3a3e4df5dce0173a1bd2b7f7ef1e7b98b4e1c12711b529388a4252a76', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('estelin-turmeric-vitamin-c-serum', '/products/processed/skincare/estelin-turmeric-vitamin-c-serum.jpg', 'processed', 'Estelin Turmeric + Vitamin C Brightening Face Serum, range photo', 600, 1000, '472c3f540b9f9fc82e5cecbbe81030d472af8e7e2332a05c9f2731dac4b533e6', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('estelin-ceramide-centella-toner', '/products/processed/skincare/estelin-ceramide-centella-toner.jpg', 'processed', 'Estelin B5 Ceramide + Centella Repair Toner, range photo', 600, 1000, '49506fbcf82605a6403c72e9ec72a189d42acc8d060edde01d15e70d44b94d99', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('estelin-ceramide-centella-cream', '/products/processed/skincare/estelin-ceramide-centella-cream.jpg', 'processed', 'Estelin Ceramide + Centella Repair Cream, range photo', 600, 1000, '55e8714c31a2442dd5d233bdb2fa56c93866a5d685ab4107ce62c6788ab1cc97', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('estelin-b5-ceramide-serum', '/products/processed/skincare/estelin-b5-ceramide-serum.jpg', 'processed', 'Estelin B5 Ceramide Repairing Face Serum, range photo', 600, 1000, '4b15b6aa170512ec098398e70aa8e2f755c32402a42afb61d65512930a345e76', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('estelin-retinol-fullerene-toner', '/products/processed/skincare/estelin-retinol-fullerene-toner.jpg', 'processed', 'Estelin Retinol + Fullerene Age-Defying Toner, range photo', 600, 1000, 'cb74875fb316721c2aae61daf819b9fc147bb5d71f186bb12f90b7dc6e2ddbb4', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('estelin-retinol-fullerene-cream', '/products/processed/skincare/estelin-retinol-fullerene-cream.jpg', 'processed', 'Estelin Retinol + Fullerene Age-Defying Cream, range photo', 600, 1000, '1de2160d87bb22c693f90ccea5f08aa3928021d7dc82eab68fec2bd4bd226779', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('estelin-retinol-fullerene-serum', '/products/processed/skincare/estelin-retinol-fullerene-serum.jpg', 'processed', 'Estelin Retinol + Fullerene Age-Defying Face Serum, range photo', 600, 1000, '84b44cc53e06c996732b5241fd421871efa8825a543a7cfa1badfdf537bfbeab', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('advanced-korean-skin-body-wash', '/products/processed/skincare/advanced-korean-skin-body-wash.jpg', 'processed', 'Advanced Korean Skin Bright & Clean Body Gel Wash, range photo', 600, 1000, '22477f6b762b1d4fe875a65098f675d95caa496f7dfa802e319af389f9c455d3', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('advanced-korean-skin-body-lotion', '/products/processed/skincare/advanced-korean-skin-body-lotion.jpg', 'processed', 'Advanced Korean Skin Bright & Smooth Body Lotion, range photo', 600, 1000, 'b78b20df5505918c7a2ebda73e30a8fdb30f09f381964fc6d286dd6330a50fb3', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('face-facts-ceramide-serum', '/products/processed/skincare/face-facts-ceramide-serum.jpg', 'processed', 'Face Facts Ceramide Serum, range photo', 600, 1000, '8b85e2ec39d96a3fc57939fd26133f7ec10173433dc71da7f3f12c1fc71cc770', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('face-facts-oil-control-gel-cream', '/products/processed/skincare/face-facts-oil-control-gel-cream.jpg', 'processed', 'Face Facts Oil Control Moisturising Gel Cream, range photo', 600, 1000, '47a82260b2b548e9c8b8a9be1b0a2356106c5dda1b3b824dd9f766e0b2044f19', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.'),
  ('face-facts-oil-control-cleanser', '/products/processed/skincare/face-facts-oil-control-cleanser.jpg', 'processed', 'Face Facts Oil Control Foaming Cleanser, range photo', 600, 1000, 'a7b1d6ab9a9bbb2eac9c214500e6b19d6536f27087a4a4430a451402c9b303b6', '50% 35%', 'Framing crop of the owner’s range photo; an individual product photo is pending.')
) as v(
  slug,
  storage_path,
  kind,
  alt_text,
  width,
  height,
  sha256,
  focal_point,
  note
)
join public.products p on p.slug = v.slug
on conflict (product_id, storage_path) do update set
  kind = excluded.kind,
  alt_text = excluded.alt_text,
  width = excluded.width,
  height = excluded.height,
  sha256 = excluded.sha256,
  approval_status = excluded.approval_status,
  approved_at = excluded.approved_at,
  focal_point = excluded.focal_point,
  note = excluded.note,
  sort_order = excluded.sort_order,
  is_cover = excluded.is_cover;

select
  (select count(*) from public.products) as products,
  (select count(*) from public.product_images) as images;
