# SÀLÀ ESSENCE — Progress Log

Newest entries first. Every entry records what was actually done, what was verified, and what
remains open.

---

## 2026-12-15 — Second administrator without an authenticator

**State:** APPLIED, DEPLOYED AND CONFIRMED WORKING BY THE OWNER

### Completed

- Owner request: give `taiyeabubakar11@gmail.com` dashboard access without MFA. The old rule was
  hardcoded, so `public.is_admin()` and `getAdminSession()` now read a per-account
  `admin_users.mfa_required` switch instead of assuming every admin needs `aal2`.
- `supabase/apply/phase5_step4_admin_mfa_exempt.sql`: adds the column (default true), allowlists
  the new email with `mfa_required = false`, keeps the owner on the authenticator, and replaces
  `is_admin()` with `is_active and (not mfa_required or aal = 'aal2')`. Safe to re-run.
- `getAdminSession()` tolerates the column being absent, so sign-in keeps working until the SQL
  runs, and the sign-in copy no longer claims every account needs a code.
- Documented the exemption, its full-access consequence and the one-line way to turn it back on.

### Verified

- `npm run typecheck`, `npm run lint` and `npm run build` pass.
- Owner ran step 4, created the auth user and signed in at `/admin` as
  `taiyeabubakar11@gmail.com` with the password only; reported "IT work" (no QR, no code).
- `is_admin()` still returns false for an anonymous request after the change.
- Owner's account kept `mfa_required = true`, so her authenticator flow is unchanged.

### Open

- The exemption means a password alone controls prices, orders and customer details on that
  account; the owner accepted this on 2026-12-15. Turning it back on is documented in
  `docs/ADMIN_SETUP.md`.

---

## 2026-12-15 — Social icons on the contact section and footer

**State:** DEPLOYED AND VERIFIED LIVE

### Completed

- Added `src/components/ui/social-icons.tsx` with inline Instagram and TikTok glyphs drawn in the
  current text colour, so they work on the yellow contact panel and the black footer.
- The contact section now shows `@sala_essence_` (Instagram) and `@sala_essence` (TikTok) as
  rounded chips with icons, next to WhatsApp, email and locations.
- The footer contact list shows the same two icons before each handle.

### Verified

- `npm run typecheck`, `npm run lint` and `npm run build` pass.
- Live check at `https://sala-essence.vercel.app`: four social icons render (contact and footer),
  Instagram links to `https://www.instagram.com/sala_essence_/` and TikTok to
  `https://www.tiktok.com/@sala_essence`.

---

## 2026-12-15 — Phase 5 step 3b: real order list and photos while adding a product

**State:** CODE COMPLETE AND BUILT LOCALLY, WAITING ON THE CLEANUP SQL AND DEPLOY

### Completed

- Found and fixed a launch bug: `create_order()` stored every order with `is_preview = true`, so
  real customer orders would have shown a "Test order" badge. New orders are now stored as real.
- Added `supabase/migrations/20261215100000_admin_test_orders.sql` and
  `supabase/apply/phase5_step3b_test_orders.sql`: it removes the five sample orders
  (`SE-261124-3020`, `-4169`, `-8371`, `-9533`, `-4776`), marks any remaining row as real, and
  replaces `create_order()` with the corrected version. Safe to re-run.
- The New product screen now has a Photos section: upload up to twelve photos, choose the cover
  and remove a staged photo before creating. The photos are attached to the product in the same
  save, so the new product appears with its image immediately.
- Photos uploaded on the create screen go to the same `product-images` bucket and are approved
  on creation, like photos added after saving.

### Verified

- `npm run typecheck`, `npm run lint` and `npm run build` pass.
- The cleanup SQL is the existing, tested `create_order()` body with only the preview flag
  changed, plus a delete by explicit reference, so no other order can be matched.
- Deployed step 3 verified live: all storefront routes return 200, every admin route redirects
  to sign in, the catalogue still serves 23 products, and the home page keeps the approved copy
  with no long dashes.

### Open

- The owner must run `supabase/apply/phase5_step3b_test_orders.sql`, then reload the dashboard;
  the order list should be empty.
- Test creating a product with a photo, and check that the image appears on the shop and the
  product page.

---

## 2026-12-15 — Phase 5 step 3: product, stock, order and website content screens

**State:** APPLIED TO SUPABASE AND DEPLOYED; OWNER SCREEN CHECK IN PROGRESS

### Completed

- Added `supabase/migrations/20261214130000_admin_capabilities.sql` and the runnable
  `supabase/apply/phase5_step3.sql`:
  - admin write policies for categories, products, variants and images;
  - public `product-images` and `site-images` storage buckets with admin-only writes;
  - `products.track_stock` so stock display and enforcement are opt-in per product;
  - `orders.stock_committed` and `orders.owner_note`;
  - `order_events` audit trail and `admin_set_order_status()` which reduces tracked stock once
    on confirmation and restores it if a confirmed order is cancelled.
- Added the dashboard screens: products list with category/status/search filters, new product,
  product editor with photo uploads and cover/alt/visibility controls, stock, orders list and
  order detail with status workflow, private note and history.
- Added the website content manager: announcement bar, homepage hero, collections, featured
  section, story, contact links (WhatsApp, email, Instagram, TikTok, locations), collection
  photos and category introductions with optional banner photos.
- Wired the storefront to the saved content with the approved live copy as defaults, so the
  site does not change until the owner edits a field.
- Added storefront stock states: badges on cards and product pages, sold out blocking, cart
  quantity caps and server-side stock checks in `POST /api/orders`.
- Updated the dashboard navigation to the real screens.

### Verified

- Step 3 SQL applied twice against PGlite with mocked Supabase auth claims: idempotent.
- Policy behaviour: anonymous, aal1 and non-allowlisted users cannot write products, change an
  order status or upload to either bucket. An aal2 allowlisted admin can.
- Stock: confirmation reduces tracked stock once, repeat confirmation is idempotent, advancing
  to processing does not take stock again, cancelling a confirmed order restores it, cancelling
  a pending order leaves stock, quantities floor at zero and untracked products are untouched.
- Direct order status updates are denied; `owner_note` is the only directly editable order field.
- `npm run typecheck`, `npm run lint` and `npm run build` pass.
- Local production server: all storefront routes return 200; `/admin`, `/admin/products`,
  `/admin/orders` and `/admin/content` redirect to `/admin/login` without a session; the home
  page still renders the approved copy, contact email and TikTok link with no long dashes.

### Open

- The step 3 SQL was applied on 2026-12-15 and the code deployed; the owner is checking the
  product, stock, order and content screens in production.
- Still to verify end to end: a product edit, a photo upload, a stock change, an order
  confirmation and the stock reduction.

---

## 2026-12-14 — Phase 5 step 2: admin allowlist, TOTP sign-in and dashboard shell

**State:** CODE COMPLETE AND TESTED LOCALLY, WAITING ON THE STEP 2 SQL AND THE AUTH USER

### Completed

- Added `supabase/migrations/20261214110000_admin_auth.sql` and a runnable
  `supabase/apply/phase5_step2.sql`:
  - `admin_users` allowlist seeded with `orelopesalamat@gmail.com`.
  - `public.is_admin()` returns true only for an allowlisted email whose session is at `aal2`
    (verified TOTP factor).
  - `site_settings` for editable website content: public read, admin write.
  - Admin read and update access to orders; the public still cannot read orders.
- Added Supabase server and browser clients plus an admin session helper that checks the
  allowlist and the MFA level through Row Level Security.
- Added `/admin` (sign in), `/admin/mfa` (enrol or verify an authenticator) and a guarded
  `/admin` dashboard shell with an overview: product and photo counts, orders by state,
  latest orders and a phase checklist.
- Moved the storefront pages into an `(storefront)` route group so the admin pages no longer
  inherit the shop header, footer and cart.
- Added a middleware that refreshes admin session cookies and excluded `/admin` in robots.

### Verified

- Step 2 SQL ran twice against local PostgreSQL 16 (PGlite) with mocked Supabase auth claims:
  idempotent, allowlist seeded once, email shape check enforced.
- Policy behaviour: anonymous and aal1 sessions cannot write settings; a non-allowlisted
  authenticated user cannot read orders or admin rows; an aal2 allowlisted admin can write
  settings, read and update orders, and read only their own allowlist row.
- Local production server: `/admin` and `/admin/mfa` redirect to `/admin/login` without a
  session; the sign-in page renders on desktop and mobile; wrong credentials show
  "Email or password is not correct."; storefront pages still return 200.
- `npm run typecheck`, `npm run lint` and `npm run build` pass.

### Open

- The owner must run `supabase/apply/phase5_step2.sql` and create the auto-confirmed auth user
  for `Orelopesalamat@gmail.com`, then scan the QR code once (see `docs/ADMIN_SETUP.md`).
- Products, orders, website content and stock screens are the remaining Phase 5 steps.

---

## 2026-12-14 — Phase 5 step 1 applied to Supabase and verified

**State:** LIVE DATA SOURCE VERIFIED LOCALLY, READY TO DEPLOY

### Completed

- The owner ran `supabase/apply/phase5_step1.sql` in the Supabase SQL editor. Verified the
  project now has 23 products, 23 images, correct `sort_order` 0 to 22, correct `price_source`
  (`owner_list` for the 6 hair care products, `reference` for the 17 resale products) and all
  images approved.
- The catalogue loader now logs which source served the page, waits up to 8 seconds and retries
  once before falling back, so a slow cold start does not drop to the static file.

### Verified

- Local production server: cold start served 23 products from Supabase with no fallback warning.
- Local pages render from the database source: shop shows 23 products, hair care 6, perfume 3
  (no sizes shown, reference price labels, resale wording), skincare 14; home shows the 6 hair
  care Featured products and the perfume and skincare Curated selection.
- Product page for Fakhar shows Lattafa, "Curated resale", "Reference price · to be confirmed"
  and no size. Deep Conditioner shows 250 g and the confirmed price.
- `/cart` 200, `/checkout` 307 to `/cart`, invalid order payload rejected with 400 and no row
  created, orders table still not readable with the publishable key (401).
- `npm run typecheck`, `npm run lint` and `npm run build` pass; build logs contain no catalogue
  fallback warnings.

### Open

- Push and deploy, then confirm the live site reads the same data.
- Stock is stored at 0 and is not shown or enforced yet; the storefront stock display is a
  later step in this phase.

---

## 2026-12-14 — Phase 5 started: catalogue moved into the database (prepared)

**State:** SUPERSEDED BY THE ENTRY ABOVE; SQL APPLIED TO SUPABASE

### Completed

- Added the schema fields the catalogue move and the admin need: `products.sort_order`,
  `products.price_source` (with a CHECK for `owner_list` / `reference`), `products.size_note`,
  `product_images.focal_point` and `product_images.note`, plus a unique index on
  `(product_id, storage_path)`.
- Wrote `scripts/export-catalogue-seed.ts`, which transcribes the 23 products from
  `src/lib/catalogue.ts` into SQL with their real names, prices, sizes, notes, image paths,
  crop positions and SHA-256 checksums. Nothing is invented.
- Generated `supabase/seed/catalogue_seed.sql` and a single runnable file,
  `supabase/apply/phase5_step1.sql` (migration plus seed, wrapped in one transaction).
- Updated `src/lib/catalogue-source.ts` to read the new fields and keep the public price labels
  honest, and to order products by `sort_order`.
- Moved the home Featured hair care grid and the home Curated perfume and skincare selections
  from the static file to the database source, so admin edits will appear there too.
- The static catalogue remains as a fallback if the database is empty or unreachable, so the
  site cannot break while the SQL is not yet applied.

### Verified

- `npm run typecheck`, `npm run lint` and `npm run build` pass.
- The migration and seed were run twice against a local PostgreSQL 16 (PGlite) instance built
  from the real migrations: 23 products and 23 images, no duplicates on the second run.
- The `price_source` CHECK rejects an invalid value; `create_order()` still creates an order
  against the seeded catalogue.
- The public catalogue query returns 23 rows with the expected order, prices and labels.

### Open

- The SQL still has to be applied to Supabase project `bejcsivuktweczfqmuri`. The owner was
  asked to run `supabase/apply/phase5_step1.sql` in the SQL editor.
- Stock is seeded at 0 and is not shown or enforced yet; the storefront stock display is a
  later step in this phase.

---

## 2026-11-28 — Business email changed to Salaessence18@gmail.com

**State:** READY TO DEPLOY

### Completed

- Replaced the public contact email `Orelopesalamat@gmail.com` with
  `Salaessence18@gmail.com` in `NEXT_PUBLIC_CONTACT_EMAIL` for the local environment and for
  the Vercel production, preview and development environments.
- The footer, the contact section and the structured data pick the new address up from the
  environment variable, so no component code changed.
- Noted the current email in `docs/PHASE_0_DISCOVERY.md` and updated the contact copy in
  `docs/content/copy-deck-v1.md`.

### Verified

- `npm run typecheck`, `npm run lint` and `npm run build` pass.
- The built pages show `Salaessence18@gmail.com` in the footer and the contact section, with a
  `mailto:` link.

---

## 2026-11-28 — Rounded product boxes; cart becomes the WhatsApp order page

**State:** READY TO DEPLOY

### Completed

- Rounded every product box to a soft curve (`rounded-2xl`) with a light resting shadow and a
  deeper hover shadow. The ownership badge is now a pill (`rounded-full`).
- Applied the same rounded treatment to the home Featured grid, the home Curated perfume and
  skincare selections, the `/shop` catalogue, the category pages and the "More ..." section on
  product pages.
- The home Curated section now uses the same compact bordered card as the rest of the catalogue.
- Merged checkout into the cart. `/cart` now shows the items, the quantity controls, the
  delivery details form and the "Send order on WhatsApp" button on one page.
- The order record is still created through `/api/orders` before WhatsApp opens, with the same
  validation and the same guest order reference.
- After an order is created the form is replaced by the confirmation panel: status, reference,
  "Open WhatsApp again" and "Clear cart and start again".
- `/checkout` now redirects to `/cart` so old links keep working; the separate checkout form
  component was removed.

### Verified

- `npm run typecheck`, `npm run lint` and `npm run build` pass.
- The cart form validates the four required fields before submitting.
- A stubbed order submission posts the items and customer details, opens the WhatsApp link and
  shows the order reference.
- `/checkout` returns `307` to `/cart`.
- No horizontal overflow on `/cart` or `/shop` at 390 px.

---

## 2026-11-27 — Bordered product boxes across the catalogue; Deep Conditioner photo corrected

**State:** LIVE ON THE PUBLIC PREVIEW

### Completed

- The compact bordered product card now covers the home Featured grid, `/hair-care`, `/perfume`,
  `/skincare`, the `/shop` catalogue and the "More ..." related products on every product page.
- Replaced the Deep Conditioner image. The old image was the back label of a jar; the new image is
  a cropped front-label shot of the Deep Conditioner jar, recorded in `docs/ASSET_MANIFEST.json`
  with its source and crop box.
- Corrected the Deep Conditioner size to 250 g and the Leave-In Conditioner size to 250 ml to
  match the printed pack labels. The owner's typed price list shows the reverse; noted in
  `docs/PRICE_RESEARCH.md` for owner confirmation.

### Verified

- `npm run typecheck`, `npm run lint` and `npm run build` pass.
- `/hair-care` shows 6 bordered cards, `/perfume` 3, `/skincare` 14 and `/shop` 23.
- A product page shows the compact bordered cards in its "More ..." section.
- The Deep Conditioner page shows the front-label image and 250 g.

### Open

- The Hair Growth Spray photo shows a 250 ml bottle, but the owner's price list says 100 ml. A
  100 ml photo or owner confirmation is needed.
- The owner should confirm the Deep Conditioner and Leave-In sizes against the typed price list.

---

## 2026-11-27 — Home feedback teaser removed; compact catalogue grid

**State:** LIVE ON THE PUBLIC PREVIEW

### Completed

- Removed the buyer-feedback teaser from the home page at the owner's request. The `/feedback`
  page, the top navigation link and the footer link remain.
- Rebuilt the home "Featured" grid and the shop catalogue as compact bordered product boxes:
  two columns on mobile, three on tablet, four on desktop.
- Tightened the product card typography, price label and size, and kept the ownership badge.
- Deployed the change to the public Vercel preview.

### Verified

- `npm run typecheck`, `npm run lint` and `npm run build` pass.
- The home page no longer contains "In their own words"; the header "Feedback" link is present.
- The home and shop grids render 2/3/4 columns and the shop lists 23 products.
- No horizontal overflow at 390, 768 or 1280 px.
- The public preview returns `200` without authentication.

### Open

- The preview is public and indexable. Add `noindex` before the real launch if the owner wants
  to keep it out of search results.

---

## 2026-11-26 — Buyer feedback page

**State:** MANUAL FEEDBACK PAGE LIVE; PHASE 6 REVIEW SYSTEM STILL NOT BUILT

### Completed

- Cropped eight feedback derivatives from the owner-supplied WhatsApp screenshots. Every crop
  removes the chat header, phone number and profile photo. Two screenshots used a personal chat
  wallpaper that showed a person, so those crops were tightened to remove the wallpaper as well.
  The screenshot that mentions lice treatment and "3in1" was not used. Crop boxes and checksums
  are recorded in `docs/ASSET_MANIFEST.json` with the source path for each derivative.
- Added `/feedback`, with the eight messages, the names that were visible in the chats, a short
  quote under each card, a privacy note and a WhatsApp feedback CTA.
- Added a compact feedback teaser on the home page, and linked the page from the header,
  footer and sitemap.
- Added breadcrumb structured data only. No `Review`, `AggregateRating` or verified-purchase
  markup is emitted.
- Recorded D-27 in `docs/DECISIONS.md`.

### Verified

- `npm run typecheck`, `npm run lint` and `npm run build` pass.
- `/feedback` returns `200`, is in `sitemap.xml`, has a canonical URL and indexable metadata.
- No horizontal overflow at 360, 390, 768, 1024, 1280 or 1440 px.
- axe-core WCAG 2.1 A/AA finds no violations on `/`, `/feedback`, `/hair-care`, `/perfume`,
  `/skincare` or `/shop` at 390 and 1280 px.
- No browser console or page errors.

### Not done

- This is a manual page, not the Phase 6 review system. There is no public submission form,
  moderation queue, verified-purchase badge or upload validation.
- Buyer consent for publication is the owner's responsibility. The page says the owner approved
  each message; it does not claim that every buyer gave written consent.
- `NEXT_PUBLIC_SITE_URL` is still `http://localhost:3000`, so the canonical and sitemap entries
  point at localhost until the production domain is set.

---

## 2026-11-26 — Cleanup pass and SEO launch layer

**State:** CLEANUP DONE — SEO FOUNDATION LIVE IN THE LOCAL BUILD

### Completed

- Removed everything that should not appear on the public site: the `/design-system` page, the
  five placeholder skincare images, the sample product entries, the "Design preview" banner and
  footer line, the draft brand-story note, the "pending owner approval" delivery note, and every
  remaining "Preview price" / "preview cart" / "Opening soon" string in visible copy.
- Replaced all em dashes in rendered copy with plain punctuation. The only `—` left in the
  repository are in historical docs, not in the site.
- Renamed the internal fallback catalogue and price-source types so no "preview" terminology
  remains in a code path that can reach the browser.
- Added canonical category landing pages: `/hair-care`, `/perfume` and `/skincare`. Each has
  factual category copy, a server-rendered product grid, delivery information for Ilorin, Lagos
  and nationwide, and a short FAQ.
- Targeted the requested search themes honestly: "haircare", "hair solution" and "hair food" on
  `/hair-care`; Ilorin and Lagos in the delivery copy and footer; perfume and skincare on their
  own pages. "Best haircare in Nigeria" is answered as buying guidance, not claimed.
- Added `sitemap.xml` and `robots.txt`, canonical URLs, keywords, Open Graph and Twitter cards.
  Cart and checkout are `noindex, follow`; `/shop?category=...` canonicalises to `/shop`.
- Added structured data: `Organization`, `WebSite`, `BreadcrumbList`, `ItemList`, `FAQPage` and
  `Product`. A `Product` `Offer` with a price is emitted only for owner-confirmed hair care;
  perfume and skincare publish no offer and no availability.
- Fixed resale attribution on catalogue cards: the product card badge now reads "Curated
  resale" and names the manufacturer instead of the old hard-coded "Own line".
- Raised footer contrast to meet WCAG AA.
- Recorded the SEO approach in `docs/SEO.md` and D-26 in `docs/DECISIONS.md`.

### Verified

- `npm run typecheck`, `npm run lint` and `npm run build` pass.
- All public routes return `200`; unknown product slugs still return `404`.
- JSON-LD parses and matches the visible FAQ content.
- No horizontal overflow at 360, 390, 768, 1024, 1280 or 1440 px on the home, category, shop and
  product pages.
- axe-core WCAG 2.1 A/AA finds no violations on `/`, `/hair-care`, `/perfume`, `/skincare`,
  `/shop`, a product page, `/cart` or `/checkout`.
- No browser console or page errors.

### Not done

- `NEXT_PUBLIC_SITE_URL` is still `http://localhost:3000`, so canonicals and the sitemap point at
  localhost. It must be set to the real domain before launch.
- No Search Console or analytics verification has been added.
- Stock, approved descriptions, individual skincare photos and owner confirmation of reference
  prices remain open.

---

## 2026-11-25 — Real hair-care prices, researched perfume/skincare references, skincare catalogue

**State:** CATALOGUE DATA ADDED — stock, descriptions and individual photos still missing

### Completed

- Transcribed the owner's hair-care price list (`price.jpg`) into the catalogue. Prices are
  marked `owner_list` and display as **Confirmed price**. Sizes were corrected from the pack
  labels: shampoo 250 ml, deep conditioner 250 ml, leave-in 250 g, spray 100 ml, oil 50 ml,
  butter 250 g.
- Added `priceSource` (`owner_list` / `reference` / `preview`) and a `priceLabel` /
  `priceDetail` helper. Shop cards, product pages, the home page and related-product cards now
  show the correct label instead of a blanket "Preview price".
- Researched perfume and skincare prices and recorded the observed ranges, sources and date in
  `docs/PRICE_RESEARCH.md`. Perfume and skincare display **Reference price · to be confirmed**;
  the product page explains that the final price is confirmed on WhatsApp.
- Added 14 real skincare products from the owner's five photos: Estelin Turmeric + Vitamin C,
  Estelin B5 Ceramide + Centella, Estelin Retinol + Fullerene, Advanced Korean Skin body wash
  and body lotion, and three Face Facts products. All are `ownership: resale` with their real
  manufacturer and original branding.
- Copied the owner's price list and five skincare photos into the project immutably
  (`private/owner/`, `public/products/original/skincare/`), generated 14 labelled 4:5 framing
  crops under `public/products/processed/skincare/`, and registered every file with checksums
  and dimensions in `docs/ASSET_MANIFEST.json`.
- Updated the home page skincare section, collection tile and the checkout note to match the
  new data. Skincare no longer says "Opening soon".

### Verified

- `npm run typecheck` and `npm run lint` pass.
- Skincare sample entries remain excluded from `/shop`; no sample image is presented as stock.
- Every skincare card is labelled "Curated resale" and carries its manufacturer name.
- Perfume entries still have no size field, so no size is displayed anywhere.

### Not done

- No stock quantity, low-stock rule or availability state exists for any product.
- Product descriptions are still generic; the owner has not approved per-product copy,
  ingredients or usage instructions.
- Each skincare item uses a registered framing crop of its range photo. Individual product
  photos are pending, and the third 250 ml Advanced Korean Skin bottle is not listed because its
  name could not be read.
- The 100 ml hair oil, hair mask and five sets are not listed: prices exist, but photos (and, for
  the sets, contents) are missing.
- Perfume and skincare reference prices are not confirmed by the owner.

### Next

- Owner confirms or replaces the reference prices and confirms stock for every product.
- Owner supplies individual skincare photos, the missing hair-care photos and the set contents.

---


## 2026-11-24 — Owner scope corrections: skincare resale, perfume sizes dropped, TikTok added

**State:** RECORDED — no product data or stock has been added

### Completed

- Recorded D-23: skincare is resale only, never an own-brand line. It must carry its real
  manufacturer, keep original branding and never be described as made by SÀLÀ ESSENCE.
- Recorded D-24: perfume sizes are not collected or displayed. Perfume cards, pages, cart lines,
  order snapshots and the WhatsApp message omit size with no "missing size" note.
- Added the owner-supplied TikTok profile `https://www.tiktok.com/@sala_essence` to `.env.local`
  and the environment template. The footer now renders the link when the variable is set.
- Updated the Phase 3 blocker list and content plan to remove perfume sizes and to describe
  skincare correctly as resale.

### Verified

- The catalogue already stores every skincare sample as `ownership: "resale"` and never labels
  it as SÀLÀ ESSENCE's own line; the samples remain excluded from `/shop`.
- Perfume entries have no `size` field, so the existing product page and order message already
  omit it.
- Footer TikTok link renders from the configured URL; build, typecheck and lint pass.

### Not done

- No skincare or perfume product data, price, stock or photo was added. Skincare stays gated.
- Hair care size conflicts (oil 50/100 ml, butter 250 g/250 ml) remain open.
- Prices remain temporary previews; the approved product sheet (B3) is still missing.

### Next

- Owner reviews the Phase 4 cart flow, then supplies the approved product sheet and delivery
  policy so Phases 3 and 4 can be completed.

---

## 2026-11-24 — Phase 4: cart, checkout and minimal guest order record

**State:** BUILT AND VERIFIED — AWAITING OWNER REVIEW (preview prices)

### Completed

- Added a client cart persisted in `localStorage`: `src/components/cart/cart-provider.tsx`,
  product-page quantity/add control, `/cart` with quantity controls, remove and subtotal, and a
  live count in the header.
- Added `/checkout`: name, phone, address, city, optional state and notes, inline validation with
  focus on the first error, and a disabled/"Creating order…" submitting state.
- Applied `20261124120000_orders.sql` to `bejcsivuktweczfqmuri`: one `orders` table plus a
  `create_order(payload jsonb)` `security definer` function (D-22). The public can create but
  cannot read, list, update or delete orders.
- Added `POST /api/orders`. It validates the customer and cart, re-reads every product from the
  catalogue, recomputes all prices server-side, ignores client prices, creates the order and
  returns the reference and WhatsApp link. The checkout then opens WhatsApp with the same
  reference and totals.
- Order message builder shared by the API: reference, lines with size and quantity, subtotal,
  explicit "Delivery: confirmed by SÀLÀ ESSENCE", customer details and the preview-price note.

### Verified

- Anonymous `SELECT` and `INSERT` on `orders` return `42501` — no public read or write.
- API order `SE-261124-3020`: 2 × Hair Shampoo + 1 × Hair Growth Oil → ₦23,500, matching the
  WhatsApp text.
- A tampered price (`priceNaira: 1`) was ignored; order `SE-261124-4169` stored ₦8,500.
- Unknown slug → `400`; quantity 100 → `400`; invalid phone → `400`.
- Full browser run created `SE-261124-8371` at ₦25,500 after a quantity change, showed "Order
  created — awaiting confirmation", opened WhatsApp with the same reference, items, total and
  customer details, and persisted the cart across a reload.
- Validation focuses the name field; zero horizontal overflow at 360 / 390 / 1440 px; no console
  errors. Build, typecheck and lint pass; `/cart` 115 kB, `/checkout` 111 kB first-load JS.

### Known limitations

- Every price is still a temporary preview price. Orders are written with `is_preview = true`
  and must not be treated as launch sales.
- No stock validation: the catalogue has no stock field yet, so a product that is really sold out
  can still be ordered. Phase 3 data is the blocker.
- No owner order dashboard. Rows can only be read with elevated access (Table Editor / SQL)
  until Phase 5.
- No rate limit on order creation yet. The RPC validates every field, but a determined caller can
  create repeated rows; public form rate limiting lands with the Phase 7 security pass.
- The `product-images` storage bucket still needs a Dashboard confirmation; the public API cannot
  inspect bucket metadata.

### Next

- Remove the three test orders (`SE-261124-3020`, `SE-261124-4169`, `SE-261124-8371`).
- Owner walkthrough of cart → checkout → WhatsApp, then Phase 4 sign-off.
- When the approved sheet arrives: seed products, disable the preview fallback, add stock
  states, set `is_preview = false` only for real orders, then finish Phase 3 and Phase 4.

---

## 2026-11-24 — Supabase catalogue provisioned and wired

**State:** DATABASE APPLIED — AWAITING APPROVED PRODUCT DATA

### Completed

- Owner created project `bejcsivuktweczfqmuri`. URL and publishable key are in `.env.local`
  only; no key is committed.
- Applied `20261124090000_catalogue.sql`: categories, products, variants and images, ownership
  constraints, public read-only RLS, the `product-images` bucket and three category rows.
- Shop and product pages now read published products from Supabase. While the database has no
  products they fall back to the labelled preview catalogue, so nothing empty or invented is
  shown. Product pages revalidate every 60 seconds.
- Approved images are read from the `product-images` public bucket; local `/products/...` paths
  remain valid until uploads happen.

### Verified

- Publishable key reads the three category rows (`200`).
- Product reads return `[]` (`200`).
- An anonymous insert into `categories` is refused with `42501 / 401` — public writes are blocked.
- Build, typecheck and lint pass; `/shop` still renders the 9 preview products via the fallback.

### Known limitations

- No product rows, prices or stock are in the database yet; the shop is still preview data.
- The storage bucket could not be confirmed through the public API (metadata requires elevated
  access). Confirm it in Dashboard → Storage before uploading.
- No admin UI or import script yet; entering the approved sheet is still a developer task.

### Next

- Enter the owner-approved product sheet, upload approved images, confirm the shop switches to
  database data, then re-run the Phase 3 acceptance checks.

---

## 2026-11-24 — Phase 3 database scaffold (not applied)

**State:** WRITTEN — BLOCKED ON A SUPABASE PROJECT

### Completed

- Added `supabase/config.toml` and
  `supabase/migrations/20261124090000_catalogue.sql` for the Phase 3 catalogue tables:
  categories, products, variants and images.
- Enforced the ownership rule in the database: resale products require a manufacturer name.
- Added price/stock/cover-image constraints, the full-text search vector, public read-only RLS
  policies and the public `product-images` bucket.
- Seeded **category names only**. No product, price, stock, review or testimonial is seeded.

### Verified

- The migration parses cleanly with the PostgreSQL grammar (`pglast`), including every
  constraint, policy and index.

### Not verified

- The migration has **not been applied** to a Postgres instance. No Supabase project exists and
  local Docker access is denied, so RLS behaviour, storage policy creation and trigger behaviour
  remain untested. Treat it as a scaffold, not a working database.

### Next

- Owner creates the Supabase project and supplies the project URL and anon key. Apply the
  migration, seed the owner-approved products, then switch the catalogue from the static module
  to the database and verify every Phase 3 acceptance item.

---

## 2026-11-24 — Phase 3 preview: shop, product pages, search and filter

**State:** PARTIAL PREVIEW — AWAITING OWNER REVIEW (database not provisioned)

### Completed

- Added `/shop` with category filters, text search, sort (featured, price, name), live counts,
  empty states and a no-JS notice. Category selection is server-driven from `?category=`.
- Added `/product/[slug]` for all 9 published preview products, statically generated, with
  ownership/manufacturer disclosure, size (where confirmed), temporary preview price, WhatsApp
  enquiry CTA and related products. Unknown slugs return the branded 404.
- Navigation, header and footer now use real routes (`/shop`, `/?category`, `/#story`, …).
- Built `src/lib/catalogue.ts` from owner-supplied product identities and photos; skincare
  samples are data-only and excluded from the shop.
- Processed butter crop registered in `docs/ASSET_MANIFEST.json` with `derived_from`.
- Removed the superseded `src/lib/preview-catalogue.ts`.

### Verified

- `npm run build`, `npx tsc --noEmit` and `npm run lint` pass. `/shop` first-load JS 114 kB;
  product pages 112 kB.
- 9 products render at 360 / 390 / 1440 px with zero horizontal overflow and no broken images.
- Search "shampoo" → 1 result; hair care filter → 6; price ascending → ₦6,500 first; unmatched
  query shows the empty state. No console errors.
- Product page works with JavaScript disabled: heading, price label and WhatsApp link present.
- All 9 product slugs are statically generated; an unknown slug returns 404.

### Known limitations

- Catalogue is a static module, not Supabase. No stock field, no cart, no persistence.
- All prices are temporary owner-authorised previews, labelled "Preview price"; they are not a
  price sheet and must be replaced before launch.
- No `Product` JSON-LD and no sitemap yet: publishing structured price data before the sheet is
  confirmed would be misleading. Both land with the database phase.
- Skincare remains closed; the homepage sample tiles are still placeholders, clearly labelled.
- Perfume sizes are unconfirmed and deliberately not shown.

---

## 2026-11-22 — Phase 2: motion and ambient depth

**State:** AWAITING OWNER REVIEW

### Completed

- Hero entrance moved to CSS keyframes so it runs at first paint, works without JavaScript, and
  never hides the headline from LCP. GSAP supplies the logo light sweep and desktop parallax.
- Scroll reveals use IntersectionObserver + CSS. The reveal state is armed only after hydration;
  no-JS, failed-script and reduced-motion users see the final content.
- Added a lazy abstract halo behind the hero logo (React Three Fiber): rings and particles in
  brand yellow, no product geometry. Desktop + motion only, loaded after `load` + idle, paused
  when off-screen, 1.5 DPR cap, CSS poster fallback and an error boundary.
- Removed the sticky header backdrop blur and the label blur; solid cream is faster and clearer.
- Added an app icon derived from the supplied yellow logo (unchanged mark, cropped to fit).
- Added a 7-second reveal safety so content can never remain hidden.
- Phase 1 recorded as approved (owner directive "move to the phase 2").

### Verified

- `npm run build`, `npx tsc --noEmit` and `npm run lint` pass. Mobile first-load JS: 114 kB.
- No horizontal overflow at 360 / 390 / 768 / 1024 / 1440 px.
- Reduced motion: no canvas, no GSAP, `reveal-ready` absent, every `[data-reveal]` visible.
- JavaScript disabled: all 8 sections render, heading visible, zero hidden reveal elements.
- Simulated WebGL failure: static poster remains, heading opacity 1, 8 sections usable, no crash.
- Controlled throttled mobile run (Chrome, 4× CPU, Slow 4G): LCP 2.14 s, CLS 0.00.
- Lighthouse simulated mobile on this host: LCP 2.7–3.4 s, TBT 1.9–3.1 s. The host was at load
  3.0–4.4 on 4 cores (file indexer/office apps), so these numbers are not a clean baseline.

### Known limitations

- The LCP acceptance is met in the controlled run but not consistently in Lighthouse simulation
  under host contention. Re-measure on a quiet machine before launch; do not quote the
  simulation figures as final.
- Testimonial strip omitted: no owner-consented testimonial exists, and inventing one is not
  permitted.
- Hero, story and delivery copy remain DRAFT; perfume/skincare prices remain authorised
  placeholders; skincare entries remain sample data.
- `npm audit` reports a high-severity PostCSS advisory inside Next 15.5.29. The fix requires
  Next 16 (breaking); the dependency is build-time and not exposed to shopper input.

### Not started

Phase 3 (catalogue) is blocked: no Supabase project, no approved product price/stock sheet, no
real skincare product data or photography, and Phase 2 is not yet signed off.

---

## 2026-11-19 — Phase 1 revision: ownership labels, perfume photos, preview catalogue

**State:** AWAITING OWNER REVIEW

### Completed

- Implemented the own-brand / resale distinction across the preview: "Own brand" on hair care,
  "Curated resale" on perfume and skincare, plus explanatory copy that SÀLÀ ESSENCE does not
  manufacture resale products.
- Received 15 perfume photographs in `Documents/SALA/perfume`, copied them unchanged into
  `public/products/original/perfume/` and added their checksums to `ASSET_MANIFEST.json`
  (50 verified assets total).
- Perfume collection tile now uses a genuine stock photo; added a "Curated selections" section
  with three perfume cards. Names and brands are read from the owner's photographs.
- Added the resale rule to the database design (`products.ownership`, `manufacturer_name`,
  order snapshots) and to `DECISIONS.md` (D-17).
- Added five CC0 skincare placeholder images and a five-card skincare layout. Every card is
  marked "Sample" and the section states the entries are not real stock. Licensing recorded in
  `docs/PLACEHOLDER_ASSETS.md`.
- Added clearly labelled preview prices for perfume and skincare, per owner instruction.
- Re-captured at 390, 820 and 1440 px; fixed a tablet nav crowding risk by moving the desktop
  nav to the `lg` breakpoint.

### Verified

- `npm run build`, `npx tsc --noEmit` and `npm run lint` pass.
- Prices format correctly as ₦ with `Intl.NumberFormat("en-NG")`.
- Images render on mobile after load; an initial blank capture was a headless timing artefact,
  not a page defect.

### Not real / not claimed

- **Perfume prices are invented placeholders.** The owner must supply the real price list.
- **Skincare names, prices and images are samples.** No skincare product data or photography
  exists yet; these must not be published.
- Perfume names are read from packaging in the photos but have not been confirmed as the exact
  catalogue spellings.

### Next

Owner review. Phase 2 still does not start until Phase 1 is approved.

---

## 2026-11-19 — Phase 1: brand system & UI foundation

**State:** AWAITING OWNER REVIEW

### Completed

- Recorded Phase 0 approval in `docs/APPROVAL_CHECKLIST.md` (stack, database, security, image
  workflow, 3D strategy, cost).
- Installed Node **22.23.5 LTS** in user space at `~/.local/node22` (system Node 18 untouched).
- Scaffolded Next.js **15.5.29** + React 19.3.1 + TypeScript 5 + Tailwind CSS 4.3.5.
- Built design tokens: brand yellow `#FFDE59`, ink, cream, sand, muted, hairline; type scale;
  spacing; radii; shadows; motion curve.
- Selected Instrument Serif (display) and Manrope (body) via `next/font`, self-hosted by Next.
- Built UI primitives: `Button`, `ButtonLink`; layout: announcement strip, sticky header with
  accessible mobile disclosure, footer with contact block.
- Built the homepage shell: hero, collections, featured hair care, highlights, story, delivery,
  contact. No invented products, prices, testimonials or policies.
- Built `/design-system` as an internal token/component reference.
- Wrote `docs/DESIGN_SYSTEM.md` and `docs/content/copy-deck-v1.md` (all copy marked DRAFT).
- Added 404 page and skip link.

### Verified

- `npm run build` passes (static routes; 112 kB first-load JS).
- `npx tsc --noEmit` passes.
- `npm run lint` passes with no errors or warnings.
- Visual captures at **390 px** and **1440 px** reviewed; one contrast problem on the collection
  image tile was found and fixed (stronger scrim, yellow index label).
- Header/footer contact links resolve to real destinations; no dead buttons.

### Not done / not claimed

- Not verified at 360 / 768 / 1024 px (only 390 and 1440 captured).
- No Lighthouse or axe run yet — the "a11y ≥ 95" acceptance target is **not** claimed.
- No automated tests yet (business logic does not exist in this phase).
- Cart, search, catalogue routes, checkout and admin remain unbuilt by design.

### Open issues

1. Transparent/vector logo still missing; header logo uses the JPEG with
   `mix-blend-multiply` on cream, which is acceptable but not ideal.
2. WhatsApp number and public email are taken from the owner's profile screenshot and still
   need explicit confirmation (A8, B3).
3. Brand story, delivery policy, prices and perfume/skincare data remain outstanding.
4. Footer and contact block show the number/email only because they are in `.env.local`;
   unsetting the variables removes them cleanly.

### Next

Owner review of the Phase 1 preview. Phase 2 (3D/animated hero) does not start until approval.

---

## 2026-11-19 — Phase 0: discovery & architecture

**State:** AWAITING OWNER REVIEW

### Completed

- Read the full project brief and content/brand rules.
- Inspected `/home/abubakar/Documents/SALA` read-only. Nothing in that folder was modified,
  moved, renamed or overwritten.
- Confirmed the business WhatsApp number from the owner's profile screenshot and flagged it for
  confirmation.
- Inventoried 4 brand files, 21 product photographs and 9 testimonial screenshots.
- Sampled the brand yellow from the supplied hero artwork: `#FFDE59`.
- Found the supplied "transparent" logo to be a solid black JPEG (unusable) — reported, not
  altered.
- Found perfume and skincare to have no products or photography — reported, not invented.
- Created the project tree at `/home/abubakar/SALA` and copied (never moved) assets into
  `public/brand`, `public/products/original/hair-care`, and PII material into `private/`.
- Generated SHA-256 checksums and dimensions for all 35 copied images
  (`docs/ASSET_MANIFEST.json`).
- Wrote the documentation set: discovery, architecture, database schema, decisions, roadmap,
  approval checklist, image workflow, content plan.
- Initialised git and committed the Phase 0 state.

### Verified

- Checksums of copied assets match the sources (copy operation, not re-encode).
- No application dependencies installed; no framework code written.
- No secret values present in the repository.

### Not done (intentionally)

- No UI, no framework, no database project, no deployment.
- No product image was processed, cropped, rotated or published.
- No testimonial was published.

### Open issues

1. Transparent/vector logo missing (blocks a clean hero composition).
2. Perfume and skincare catalogue data and photography absent.
3. Prices exist only in a truncated WhatsApp catalogue screenshot.
4. Brand story, delivery fees/timelines and payment policy not supplied.
5. Size inconsistencies on packs (Butter 250 g vs 250 ml; Oil 50 vs 100 ml).
6. Two styled photographs may be retouched; authenticity check required.
7. Node 18 is end-of-life; upgrade to Node 22 before Phase 1.
8. Free disk space is 17 GB (88 % used); free at least 5 GB before QA.

### Next

Owner review of Phase 0. No Phase 1 work starts until written approval is recorded.
