# SÀLÀ ESSENCE — Architecture Decisions

Format: decision, context, consequence. New decisions append; superseded ones are struck
through, never deleted.

---

### D-01 — Next.js 15 App Router with TypeScript
**Date:** 2026-11-19 · **Status:** proposed
**Context:** Needs SEO, fast mobile pages, a storefront and a private admin in one codebase.
**Decision:** Next.js 15 + TypeScript, Server Components for reads, Server Actions for writes.
**Consequence:** One deploy target and no hand-built API. Requires Node 22 LTS (current machine
runs EOL Node 18 — upgrade is a Phase 1 prerequisite).

### D-02 — Supabase for database, auth and file storage
**Date:** 2026-11-19 · **Status:** proposed
**Context:** Small business, small catalogue, one administrator, image uploads, must be cheap
and maintainable.
**Decision:** PostgreSQL + Auth + Storage on Supabase Pro.
**Consequence:** RLS and backups are managed; no server to patch. ~$25/month. Public anon key is
safe; service-role key stays server-side only.

### D-03 — WhatsApp click-to-chat, no payment gateway
**Date:** 2026-11-19 · **Status:** confirmed by brief
**Context:** The brief explicitly excludes OPay or any gateway in this version.
**Decision:** Orders are persisted, then a `wa.me` link carries a message generated from the
saved order.
**Consequence:** The business confirms every sale manually. The UI must never imply payment or
confirmation. If WhatsApp is not installed, the page shows the message and number to copy.

### D-04 — Money as integer kobo
**Date:** 2026-11-19 · **Status:** accepted
**Context:** Floating-point money causes rounding errors.
**Decision:** Store integers; format with `Intl.NumberFormat('en-NG', {currency:'NGN'})`.
**Consequence:** All calculations are integer maths; tests assert kobo values.

### D-05 — Client cart holds identifiers only
**Date:** 2026-11-19 · **Status:** accepted
**Context:** Client-side prices can be tampered with.
**Decision:** Cart stores `productId`, `variantId`, `quantity`. Prices are re-resolved on the
server at checkout.
**Consequence:** A stale price in the browser is never honoured; the server response is final.

### D-06 — Order status model
**Date:** 2026-11-19 · **Status:** proposed
**Decision:** `pending_confirmation → confirmed → processing → fulfilled`, with `cancelled`
reachable before fulfilment. `whatsapp_opened_at` is recorded separately as non-authoritative.
**Consequence:** Analytics can distinguish "customer started WhatsApp" from "owner confirmed",
and no false paid/confirmed claims leak into the UI.

### D-07 — Stock decremented on owner confirmation, not at checkout
**Date:** 2026-11-19 · **Status:** proposed
**Context:** Abandoned WhatsApp chats would otherwise lock stock indefinitely.
**Decision:** Validate availability at creation; decrement transactionally on confirmation and
re-check stock then.
**Consequence:** Rare oversell window between chat and confirmation. The dashboard blocks
confirmation if stock is insufficient and asks the owner to adjust the order. If overselling is
observed in practice, Phase 7 adds a 24-hour soft reservation.

### D-08 — Single admin role, MFA required
**Date:** 2026-11-19 · **Status:** proposed
**Decision:** One `owner` role in `admin_users`, allowlisted by email, TOTP MFA enforced.
**Consequence:** No role-management UI. The owner can add a second trusted person later via SQL
documented in the handover guide.

### D-09 — No customer accounts
**Date:** 2026-11-19 · **Status:** confirmed by brief
**Decision:** Guests only. Order lookup uses reference + phone last 4 digits.
**Consequence:** No password support burden. Repeat customers retype details; Phase 7 may add
local device autofill of the customer's own details.

### D-10 — No fabricated product 3D models
**Date:** 2026-11-19 · **Status:** accepted
**Context:** No verified GLB models of SÀLÀ ESSENCE packaging exist, and the brief forbids
presenting an approximation as the real product.
**Decision:** Use genuine photography with depth, parallax, float and light effects. Any abstract
3D is clearly decorative.
**Consequence:** The 3D budget goes into art direction and motion quality, not fake geometry.

### D-11 — Derived images are non-generative and approval-gated
**Date:** 2026-11-19 · **Status:** accepted
**Decision:** Background work uses cut-out/compositing and tonal correction. Every derivative is
recorded in `product_images` with `approval_status = pending` and cannot be served until an
admin approves it.
**Consequence:** The product on the site is always traceable to a real photograph.

### D-12 — One motion library
**Date:** 2026-11-19 · **Status:** proposed
**Decision:** GSAP + ScrollTrigger for choreography, CSS for hover/press feedback. No
Framer Motion.
**Consequence:** Smaller bundle, one mental model, fewer version conflicts.

### D-13 — Tailwind CSS v4 with brand tokens
**Date:** 2026-11-19 · **Status:** proposed
**Decision:** Tokens `--brand-yellow #FFDE59`, `--ink #000000`, `--cream`, `--sand`; Tailwind v4
`@theme` mapping. No second CSS framework.
**Consequence:** Consistent palette; yellow restricted to surfaces and accent blocks for contrast.

### D-14 — Owner-editable copy via `site_settings`
**Date:** 2026-11-19 · **Status:** proposed
**Context:** Section 15 requires editable content where possible.
**Decision:** Homepage and policy copy stored as validated JSON by key; product copy lives in
`products`.
**Consequence:** The owner edits wording without a deploy; the schema prevents arbitrary HTML.

### D-15 — Testing split
**Date:** 2026-11-19 · **Status:** proposed
**Decision:** Vitest for money, stock, status transitions and WhatsApp message construction;
Playwright for browse → cart → checkout → order and for admin journeys.
**Consequence:** Business logic is tested without a browser; critical journeys are tested with
one.

### D-16 — Node 22 LTS, installed in user space
**Date:** 2026-11-19 · **Status:** accepted
**Context:** The machine ships Node 18.19.1 (end-of-life) and Next.js 16 requires Node ≥ 20.9.
**Decision:** Install Node 22.23.5 LTS under `~/.local/node22`, pin it in `.nvmrc` and
`package.json` engines, and use Next.js 15.5.29 (the current 15.x line) for stability.
**Consequence:** No system-wide change and no sudo. The system Node remains untouched; every
command in the docs prefixes it with the 22.x binary path.

### D-17 — Own-brand vs resale classification
**Date:** 2026-11-19 · **Status:** accepted (owner instruction)
**Context:** Hair care is developed by SÀLÀ ESSENCE; perfumes and skincare are sourced from
external manufacturers for resale. Presenting them identically would misrepresent who made them.
**Decision:** Add `products.ownership` (`own_brand` | `resale`) plus `manufacturer_name` for
resale items. The label propagates to cards, product pages, cart, order snapshots and the
WhatsApp message. The admin product form makes the choice explicit and blocks resale products
without a manufacturer.
**Consequence:** Two honest presentation modes, one catalogue. Future categories inherit the
same field without code changes. No resale item may use SÀLÀ ESSENCE as its maker.

### D-18 — Motion split: CSS/IO for everyone, GSAP and WebGL on desktop
**Date:** 2026-11-22 · **Status:** accepted
**Context:** GSAP ScrollTrigger and React Three Fiber are the approved motion tools, but loading
them on a mid-range phone cost roughly 1 s of blocking work and pushed mobile LCP past target.
**Decision:** The hero entrance is CSS keyframes and scroll reveals use IntersectionObserver +
CSS transitions. GSAP (sweep, hero/story parallax) and the R3F ambient halo load only on
`min-width: 1024px`, only after `load` + idle, and never under reduced motion. The halo is
abstract geometry only, with a CSS poster fallback and an error boundary.
**Consequence:** Mobile ships no motion libraries; desktop keeps the intended choreography.
The hero remains readable without JS, and a WebGL failure is invisible to the shopper.

### D-19 — Phase 1 approved by directive to start Phase 2
**Date:** 2026-11-22 · **Status:** recorded
**Context:** The working agreement requires explicit approval at each gate. The owner replied
"move to the phase 2".
**Decision:** Record that instruction as Phase 1 approval and begin Phase 2, carrying every
outstanding input (B1–B7, A7–A8) forward rather than treating them as resolved.
**Consequence:** Phase 2 is presented for its own sign-off; nothing in Phase 3 starts until
that sign-off and the Phase 3 data are supplied.

### D-20 — Static preview catalogue with owner-authorised temporary prices
**Date:** 2026-11-24 · **Status:** accepted (owner instruction)
**Context:** The owner authorised temporary prices ("add like 3 naira... it can be changed
later") and asked to see the catalogue being built. Supabase is not provisioned (no project
URL/keys; local Docker unavailable), and no approved price/size/stock sheet exists.
**Decision:** Ship the shop and product pages as a clearly-labelled preview backed by
`src/lib/catalogue.ts`. Every price carries a visible "Preview price" label and a note that it
may change. Skincare samples are excluded from `/shop`; perfume sizes are not shown because none
is confirmed. No `Product` JSON-LD or sitemap is emitted while prices are unconfirmed. A WhatsApp
enquiry CTA is used instead of cart/add-to-cart.
**Consequence:** The owner can review the real catalogue experience now. Replacing the module
with Supabase and the approved sheet is the remaining Phase 3 work; prices, sizes and stock are
not launch data until then.

### D-21 — Phase 3 paused by owner directive; carry the data gap into Phase 4
**Date:** 2026-11-24 · **Status:** recorded
**Context:** The owner reviewed the Phase 3 preview, provisioned Supabase, then instructed
"skip this for now, let move to the next" rather than supply the final price/size/stock sheet.
**Decision:** Record the instruction as permission to pause Phase 3 data entry and start Phase 4.
Phase 3 is **not** approved as complete: prices, stock, skincare, perfume sizes and the database
product rows remain open. Phase 4 is built against the labelled preview catalogue and must not
claim confirmed orders until the catalogue is real.
**Consequence:** The cart and checkout can be reviewed now, but they remain preview-only. No
order is treated as confirmed until the owner supplies the catalogue and the order store is
connected.

### D-22 — Minimal guest order record, created before WhatsApp opens
**Date:** 2026-11-24 · **Status:** accepted (owner instruction)
**Context:** The owner questioned saving orders at all, since customers have no account and do
not pay on the site, then chose a minimal order record. The full `orders` + `order_items` +
`order_events` design in the database document was sized for an admin dashboard and audit
timeline that do not exist yet.
**Decision:** Ship one `public.orders` table. Each row holds the reference, customer delivery
details and an immutable JSONB snapshot of the items (name, size, unit price, quantity, line
total, ownership and manufacturer), plus subtotal, delivery fee, total, status, payment status
and an `is_preview` flag. Creation goes through a `security definer` function
`create_order(payload jsonb)`; the public can execute it but cannot read, update or list orders.
There is still no customer account and no payment data. The website validates the cart against
the catalogue server-side and ignores any price sent by the browser.
**Consequence:** The owner gets a reference, an order list (`service_role` only) and a fallback
if a WhatsApp chat is lost, without building a dashboard first. `order_items` and
`order_events` remain future work for the admin phase; until then the JSONB snapshot and
`status` column are the record. The order is still only *created*: confirmation remains manual in
WhatsApp, and every order created while the catalogue is preview data is marked `is_preview`.
