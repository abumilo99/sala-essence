# SÀLÀ ESSENCE — Database Design

**Engine:** PostgreSQL 15 (Supabase) · **Status:** catalogue and the minimal guest order store
applied to project `bejcsivuktweczfqmuri` on 24 Nov 2026. Public reads and write denial
verified; no product rows yet. Reviews, testimonials and the full order-item/event tables remain
proposals.
**Conventions:** `snake_case`, UUID primary keys (`gen_random_uuid()`), `timestamptz` in UTC,
money stored as **integer kobo** (₦1 = 100 kobo), soft-delete via `archived_at`.

---

## 1. Entity overview

```
categories ──< products ──< product_variants
                  │  │
                  │  └──< product_images
                  │
                  ├──< reviews ──< review_images
                  │
                  └──< testimonials

orders              (minimal guest record; items snapshotted as JSONB)
order_items         (future — Phase 5 admin)
order_events        (future — Phase 5 admin)

admin_users        (allowlist, 1:1 with auth.users)
site_settings      (homepage/delivery/contact copy, key → jsonb)
rate_limit_events  (abuse counters)
```

---

## 2. Tables

### 2.1 `categories`

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| slug | text UNIQUE | `perfumes`, `hair-care`, `skincare` |
| name | text | Perfumes / Hair Care Solutions / Skincare |
| intro | text | Approved category copy |
| hero_image_path | text NULL | |
| sort_order | smallint | |
| is_active | boolean default true | |
| created_at / updated_at | timestamptz | |

Additional categories can be inserted later without code changes.

### 2.2 `products`

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| slug | text UNIQUE | SEO URL |
| name | text | As approved by owner |
| category_id | uuid FK → categories | `on delete restrict` |
| ownership | enum(`own_brand`,`resale`) | Default `own_brand`; drives the public label |
| manufacturer_name | text NULL | **Required for `resale`**; never replaced by SÀLÀ ESSENCE |
| short_description | text | Card copy |
| description | text | Full copy |
| details | text NULL | Extra approved details |
| ingredients | text NULL | **Only if supplied** |
| usage_instructions | text NULL | **Only if supplied** |
| size_label | text NULL | e.g. `250 ml` |
| price_kobo | integer | `> 0`, CHECK |
| compare_at_price_kobo | integer NULL | Only if a real original price exists |
| sku | text UNIQUE | |
| stock_quantity | integer default 0 | `>= 0`, CHECK |
| low_stock_threshold | integer default 3 | |
| is_active | boolean default true | Visible in shop |
| is_featured | boolean default false | Homepage |
| archived_at | timestamptz NULL | Soft delete |
| search_vector | tsvector generated | name + description + category |
| created_at / updated_at | timestamptz | |

Availability shown to customers is **derived**, never manually toggled:
`in_stock` (`stock_quantity > 0`), `low_stock` (≤ threshold), `sold_out`.
`is_active = false` also hides the product.

Indexes: `(category_id, is_active)`, `(is_featured)` partial where active, GIN on `search_vector`.

**Ownership rules (brief §Business ownership):**

- `own_brand` — produced/developed by SÀLÀ ESSENCE (the hair care line). Displayed as
  "SÀLÀ ESSENCE · Own line".
- `resale` — sourced from an external manufacturer/supplier (perfumes, skincare, future
  categories). Displayed as "Curated selection · {manufacturer_name}". The manufacturer's
  name and packaging are preserved; SÀLÀ ESSENCE is never shown as the maker.
- The classification is per product, not per category, so a future category can contain both.
- Constraint: `CHECK (ownership = 'own_brand' OR manufacturer_name IS NOT NULL)`.
- Public product pages, cards, cart lines, order items and WhatsApp messages inherit the label
  from `ownership`, so the distinction cannot drift between screens.
- Admin dashboard exposes a required "Product type" control with plain-language help text.

### 2.3 `product_variants`

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| product_id | uuid FK → products | `on delete cascade` |
| name | text | e.g. `50 ml` / `100 ml` |
| sku | text UNIQUE | |
| price_kobo | integer | Overrides product price when present |
| stock_quantity | integer | |
| is_active | boolean | |
| sort_order | smallint | |

A product with no variants uses its own price/stock. A product with variants requires a
selection before "Add to cart".

### 2.4 `product_images`

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| product_id | uuid FK | |
| storage_path | text | Supabase Storage object key |
| kind | enum(`original`,`processed`,`thumbnail`) | |
| alt_text | text | Required for published images |
| width / height | integer | |
| sha256 | text | Ties derivative to `ASSET_MANIFEST.json` |
| source_image_id | uuid FK → product_images NULL | Derivative lineage |
| approval_status | enum(`pending`,`approved`,`rejected`) default `pending` | |
| approved_at | timestamptz NULL | |
| sort_order | smallint | |
| is_cover | boolean default false | One per product (partial unique index) |

**Rule:** public pages read only `approval_status = 'approved'`.

### 2.5 `orders` — minimal guest record (applied)

One row per order, created by `create_order(payload jsonb)` before WhatsApp opens. No customer
account and no payment data.

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| reference | text UNIQUE | `SE-YYMMDD-XXXX`, generated inside the function |
| customer_name | text | 2–120 chars |
| phone | text | 7–30 chars; at least 10 digits |
| address | text | 5–300 chars |
| city | text | 2–100 chars |
| state | text NULL | ≤ 100 chars |
| notes | text NULL | ≤ 500 chars |
| items | jsonb | Array of 1–50 item snapshots (see below) |
| subtotal_kobo | integer | `> 0`, recomputed from the catalogue server-side |
| delivery_fee_kobo | integer NULL | Left NULL until an approved fee exists |
| total_kobo | integer | `subtotal + coalesce(fee, 0)` |
| status | `order_status` | Default `pending_confirmation` |
| payment_status | text | `unpaid` / `paid_on_delivery` / `paid_transfer`; never set by checkout |
| is_preview | boolean | `true` while the catalogue is preview data |
| created_at / updated_at | timestamptz | `updated_at` via `set_updated_at()` |

Each `items` entry is an immutable snapshot:

```json
{
  "slug": "hair-shampoo",
  "name": "Hair Shampoo",
  "size": "250 ml",
  "unit_price_kobo": 850000,
  "quantity": 2,
  "line_total_kobo": 1700000,
  "ownership": "own_brand",
  "manufacturer": null
}
```

Status enum:

```
pending_confirmation → confirmed → processing → fulfilled
        └──────────────┴────────────┴────────────► cancelled
```

`payment_status` is **never** set by the checkout flow. The confirmation panel shows
"Order created — awaiting confirmation", never "paid".

Indexes: `(status, created_at desc)`, `(phone)`.

The public cannot read, update or delete rows. `create_order()` is `security definer`, has
`search_path = public, pg_temp`, and validates and recomputes every total. It returns
`{reference, status, subtotal_kobo, created_at}` only. Prices sent by the browser are ignored.

### 2.6 `order_items` — future (Phase 5)

Not applied. Normalised line items (`order_id`, `product_id`, `variant_id`, name/size/ownership/
manufacturer snapshots, `unit_price_kobo`, `quantity`, `line_total_kobo`) become useful when the
admin dashboard needs joins and reporting. Until then the JSONB snapshot in `orders.items` is the
record. Splitting it later is a data migration, not a redesign.

### 2.7 `order_events` — future (Phase 5)

Not applied. Append-only audit trail (`created`, `whatsapp_opened`, `confirmed`, `processing`,
`fulfilled`, `cancelled`, `note`) powers the order timeline once there is an owner dashboard. The
current `status` column is the whole state model.

### 2.8 `reviews`

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| product_id | uuid FK | |
| customer_name | text | Display name only |
| phone | text NULL | **Private**, used for verified-purchase matching |
| rating | smallint | CHECK 1–5 |
| body | text | 20–1500 chars |
| status | enum(`pending`,`approved`,`rejected`,`hidden`) default `pending` | |
| verified_purchase | boolean default false | Set only by server match against a confirmed order |
| moderation_note | text NULL | |
| ip_hash | text | Rate limiting, not reversible |
| created_at / published_at | timestamptz | |

Only `approved` reviews are public. No review is auto-published. `verified_purchase` is never
set from client input.

### 2.9 `review_images`

`review_id`, `storage_path`, `status` (`pending`,`approved`,`rejected`), `sha256`, `created_at`.
Stored privately until approved, then copied to the public bucket.

### 2.10 `testimonials`

| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| product_id | uuid FK NULL | Optional association |
| caption | text NULL | Owner-written |
| original_path | text | **Private** bucket, PII-bearing |
| public_path | text NULL | Redacted derivative |
| consent_confirmed | boolean default false | Must be true to publish |
| status | enum(`draft`,`published`,`hidden`) default `draft` | |
| display_order | smallint | |
| created_at / published_at | timestamptz | |

Publishing requires `consent_confirmed = true` **and** `public_path` present; enforced by a
CHECK constraint and by the server action.

### 2.11 `admin_users`

| Column | Type | Notes |
|---|---|---|
| user_id | uuid PK FK → auth.users | |
| email | text | Display only |
| role | enum(`owner`) default `owner` | |
| is_active | boolean default true | |
| created_at | timestamptz | |

No public sign-up. Rows are inserted by the owner (or by a one-time setup script), never by the
app. Authorisation = valid session **AND** matching active row, checked server-side.

### 2.12 `site_settings`

`key text PK`, `value jsonb`, `updated_at`. Holds editable copy blocks: hero headline,
supporting line, brand intro, delivery copy, contact links, announcement bar. Lets the owner
change wording without a deploy. Keys are validated against a Zod schema, so arbitrary
structures cannot be stored.

### 2.13 `rate_limit_events`

`id`, `bucket` (`review`,`order`,`login`), `key_hash`, `created_at`. Sliding-window counts with
a scheduled cleanup. Protects public forms without adding a vendor.

---

## 3. Row Level Security

RLS is **enabled on every table**. Default posture: deny.

| Table | anon / authenticated (public) | service role |
|---|---|---|
| categories | SELECT active only | full |
| products | SELECT where `is_active` and not archived | full |
| product_variants | SELECT active, parent visible | full |
| product_images | SELECT `approval_status='approved'` and parent visible | full |
| product/_variant stock | read-only column exposure via view | full |
| orders | **no access**; INSERT only through `create_order()` | full |
| order_items / order_events | not created yet | — |
| reviews | SELECT `status='approved'`; INSERT through server action only | full |
| review_images | SELECT approved only | full |
| testimonials | SELECT `status='published'` and consent | full |
| admin_users / site_settings writes | **no access** | full |
| rate_limit_events | no access | full |

Public order lookup (`/order/[reference]`) is **not built**. If it is added, it must require the
reference **and** the phone's last 4 digits, return a redacted view, and rate-limit attempts.

Storage buckets:

| Bucket | Public | Contents |
|---|---|---|
| `product-images` | yes | approved processed images + thumbnails |
| `review-uploads` | **no** | pending customer photos, signed URLs for admin |
| `testimonial-originals` | **no** | raw WhatsApp screenshots |
| `testimonial-public` | yes | redacted, published testimonials |

---

## 4. Integrity rules enforced in the database

- `price_kobo > 0`, `stock_quantity >= 0`, `rating between 1 and 5`, `quantity > 0`.
- `total_kobo = subtotal_kobo + coalesce(delivery_fee_kobo, 0)`.
- One cover image per product (partial unique index).
- A public caller cannot read or update an order: `orders` is insert-only through
  `create_order()`, and `reference` is generated inside that function.
- Item name, size, price, ownership and manufacturer are snapshotted at creation, so later
  catalogue edits never rewrite an order.
- `published` testimonial requires consent + public path.

---

## 5. Seed data

Only categories and `site_settings` keys are seeded. **No products, prices, reviews or
testimonials are seeded with invented content.** Products are entered by the owner or imported
from an owner-approved spreadsheet in Phase 3.

---

## 6. Migration & backup

- SQL migrations in `supabase/migrations/`, applied in order.
- Supabase Pro daily backups + point-in-time recovery.
- Before any destructive migration: export `orders`, `order_items`, `products`.
- A restore rehearsal is part of Phase 8 handover.
