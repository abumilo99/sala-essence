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

### D-23 — Skincare is resale, never an own-brand line
**Date:** 2026-11-24 · **Status:** accepted (owner instruction)
**Context:** The owner clarified "skincare is not her brand". The brief already placed skincare
with perfume as sourced stock, but the preview sample tiles could be read as SÀLÀ ESSENCE
products, and the launch scope (A7) is still unanswered.
**Decision:** Every skincare product is `ownership = resale` and requires the real
`manufacturer_name`. Its original brand, packaging and name are preserved; it is never described
as made or developed by SÀLÀ ESSENCE, never uses own-brand copy, and never appears under an
"our line" label. No skincare product launches until the real product, manufacturer, price,
size (if any), stock and photo are supplied. The five sample entries stay excluded from the
shop and are never presented as stock.
**Consequence:** Skincare can be shown only as "Curated resale · {manufacturer}". The category
stays gated until real stock exists; the samples remain layout placeholders only.

### D-24 — Perfume sizes are not collected or displayed
**Date:** 2026-11-24 · **Status:** accepted (owner instruction)
**Context:** The owner stated that perfume size information is not needed. Earlier reviews kept
asking for 50/100 ml confirmation because the bottles were not documented.
**Decision:** Do not request, store or display a size for perfume products. `size_label` remains
optional in the database; perfume cards, product pages, cart lines, order snapshots and the
WhatsApp message omit size entirely and show no "size missing" note. This removes perfume sizes
from the open items recorded in D-21.
**Consequence:** The perfume data sheet needs only name, manufacturer, price, stock and an
approved photo. Hair care still needs its real sizes, where the 50/100 ml oil and 250 g/250 ml
butter conflicts remain open.

### D-25 — Researched reference prices are labelled, never presented as confirmed
**Date:** 2026-11-25 · **Status:** accepted (owner authorisation)
**Context:** The owner supplied a real hair-care price list and asked for perfume and skincare
prices to be researched and added. The owner has not confirmed those researched figures as
selling prices, and Nigerian retail prices vary widely between sellers.
**Decision:** Add a `priceSource` field to every product: `owner_list`, `reference` or `preview`.
Hair care uses the owner's list and is labelled **Confirmed price**. Perfume and skincare use
researched mid-market figures and are labelled **Reference price · to be confirmed**. Every
reference figure records its observed range, sources and research date in
`docs/PRICE_RESEARCH.md`. The product page explains the source in plain language; cart and
checkout state that the final total is confirmed on WhatsApp. A researched price never replaces
an owner-confirmed one and is never described as final.
**Consequence:** The shop can show real prices now without misrepresenting them. The owner still
has to confirm or replace every perfume and skincare reference. Stock remains unknown, so no
product claims availability.

### D-26 — SEO targets are honest and structured data follows the price source
**Date:** 2026-11-26 · **Status:** accepted
**Context:** The owner asked the site to rank for phrases such as "haircare", "hair solution",
"hair food", "sala essence", "best haircare in Nigeria", "Ilorin" and "Lagos". Some of those
phrases either imply a superlative the brand cannot evidence or use product terms the owner has
not adopted.
**Decision:** Target each phrase on the page where it is factually supportable. "Best haircare
in Nigeria" is answered as a buying-guidance FAQ, never claimed in a title or headline. "Hair
food" is explained honestly: the range does not use it as a product name, and the butter and oil
are named as the richest products. Location phrases are supported by the owner-supplied Ilorin
and Lagos service locations. Structured data emits a `Product` `Offer` and price only for
`owner_list` prices; reference-priced products emit no offer and no availability. No review,
rating or superlative markup is published.
**Consequence:** The site can rank for the requested themes without making unverified claims.
The owner still needs to set the production domain and submit the sitemap before launch.

### D-27 — Buyer feedback is published as cropped screenshots, not as a review system
**Date:** 2026-11-26 · **Status:** accepted
**Context:** The owner asked for buyer feedback to appear on its own page and supplied nine
WhatsApp screenshots. Some contain the buyer's name, phone number, profile photo or chat header.
One also shows a customer's face in a video thumbnail, and one message mentions lice treatment
and a "3in1" product that the site cannot support as a claim.
**Decision:** Publish a manual `/feedback` page using eight cropped derivatives. Every crop
removes the chat header, phone number and profile photo. Where a personal chat wallpaper showed a
person, the crop also removes that wallpaper. A first name is shown only where it was
visible in the chat; otherwise the card reads "SÀLÀ customer". Message wording is not edited. The
screenshot mentioning lice treatment and "3in1" is not published. No review, rating, aggregate
rating or verified-purchase markup is emitted. This is not the Phase 6 review system: there is no
public submission form, moderation queue or upload pipeline.
**Consequence:** Real feedback is public without exposing phone numbers or profile photos. Buyer
consent for publication remains the owner's responsibility, because consent cannot be verified
from a screenshot. Phase 6 still needs a moderation and verified-purchase flow before reviews are
collected on the site.

### D-28 — Feedback lives on its own page; the home page carries no feedback teaser
**Date:** 2026-11-27 · **Status:** accepted
**Context:** The owner asked to remove the "Buyer feedback / In their own words" block from the
home page, while keeping the Feedback link in the top navigation.
**Decision:** The home page has no feedback teaser. Buyer feedback remains on `/feedback` and is
reachable from the header and footer.
**Consequence:** The home page is shorter and product-focused. The feedback page remains the
single place for buyer messages.
### D-29 — One cart page carries the customer details and the WhatsApp order
**Date:** 2026-11-28 · **Status:** accepted
**Context:** The cart sent buyers to a separate `/checkout` page to enter delivery details, which
split one short flow across two screens.
**Decision:** `/cart` holds the items, quantity controls, delivery details form and the
"Send order on WhatsApp" button. The order record is still created through `/api/orders` before
WhatsApp opens. `/checkout` redirects to `/cart`.
**Consequence:** Buyers complete the order in one place. The guest order record and manual
WhatsApp confirmation are unchanged. There is still no online payment and no account.
### D-30 — Phase 5 approved; the dashboard also manages website content
**Date:** 2026-12-14 · **Status:** accepted
**Context:** After the cart and WhatsApp order flow went live, the owner approved the admin
dashboard phase and asked whether the dashboard can manage website content.
**Decision:** Phase 5 is approved. The admin logs in with `Orelopesalamat@gmail.com` and TOTP
MFA; the public contact email stays `Salaessence18@gmail.com`. The dashboard includes a Website
content section for homepage copy, category intros, contact links, announcement text and
homepage or category photos, in addition to products, orders and stock. The logo, layout, the
own-brand/resale rule and legal wording stay locked. Stock decrements when the owner confirms an
order; sold out products block the cart; the five test orders stay until launch.
**Consequence:** The catalogue must move into Supabase before the dashboard can manage it, so
Phase 5 starts with the catalogue migration and seed.

