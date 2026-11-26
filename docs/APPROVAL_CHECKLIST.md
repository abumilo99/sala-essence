# SÀLÀ ESSENCE — Approval Checklist

Approval states: **NOT STARTED · IN PROGRESS · AWAITING OWNER REVIEW · NEEDS REVISION · APPROVED**

Only the owner can move a phase to **APPROVED**. A verbal "looks good" is recorded here before
any next-phase work begins.

---

## Phase 0 — Discovery & architecture

**State: APPROVED (19 November 2026)** — owner approved the stack, database, security model,
image workflow, 3D approach and running cost. Decisions A7 (launch scope) and A8 (WhatsApp
confirmation) remain open and are being carried into Phase 1.

### Deliverables to review

- [ ] `docs/PHASE_0_DISCOVERY.md` — findings, risks, missing information
- [ ] `docs/PROJECT_ARCHITECTURE.md` — stack, system design, security, 3D strategy
- [ ] `docs/DATABASE_SCHEMA.md` — tables, relationships, RLS, storage
- [ ] `docs/DEVELOPMENT_ROADMAP.md` — phases, criteria, estimates
- [ ] `docs/IMAGE_WORKFLOW.md` — how product photos will be handled
- [ ] `docs/CONTENT_AND_COPY_PLAN.md` — content structure and what is missing
- [ ] `docs/ASSET_MANIFEST.json` — checksums of every copied asset

### Decisions requested

| # | Decision | Owner answer |
|---|---|---|
| A1 | Approve the technology stack (Next.js + Supabase + Vercel) | ☑ Approve |
| A2 | Approve the database design | ☑ Approve |
| A3 | Approve the security model (admin MFA, RLS, no customer accounts) | ☑ Approve |
| A4 | Approve the image workflow and approval gate | ☑ Approve |
| A5 | Approve the 3D approach (photography-led, no fabricated models) | ☑ Approve |
| A6 | Approve the monthly running cost (~$45–65) | ☑ Approve |
| A7 | Launch scope | ☐ Hair care only ☐ All three categories |
| A8 | Confirm WhatsApp `+234 708 400 3218` | ☐ Yes ☐ No → correct number: ______ |

### Blocking inputs still outstanding

| # | Input | Needed by |
|---|---|---|
| B1 | Transparent logo (PNG with alpha) or vector | Phase 1 |
| B2 | Approved brand story / About facts | Phase 1 |
| B3 | Final product list with prices, sizes, stock | Phase 3 |
| B4 | Delivery fees, timelines, payment policy | Phase 4 |
| B5 | Admin email + MFA device | Phase 5 |
| B6 | Testimonial consent + selection | Phase 6 |
| B7 | Domain name | Phase 8 |

### Owner sign-off

- Reviewer: ______________________
- Date: ______________________
- State: ☐ APPROVED ☐ NEEDS REVISION
- Notes:

---

## Phase 1 — Brand system & UI foundation

**State: APPROVED (22 November 2026)** — the owner instructed work to move to Phase 2, which
records approval of this phase. Outstanding inputs are carried forward and do not reopen it.

- [x] Design tokens documented and visible at `/design-system` and in `docs/DESIGN_SYSTEM.md`
- [x] Logo used unmodified in every placement (header, hero, footer)
- [x] Components keyboard-accessible and focus-visible (code review; full audit in Phase 7)
- [x] Layout verified at 360 / 390 / 768 / 1024 / 1440 px
- [x] Homepage copy deck presented as DRAFT (`docs/content/copy-deck-v1.md`)
- [x] Category intros presented as DRAFT (hair care; perfume/skincare blocked)
- [x] About section presented as DRAFT and marked not approvable without owner facts
- [x] Delivery & ordering copy presented as DRAFT, pending policy
- [x] No lorem ipsum, no invented business facts, no fake controls
- [x] Own-brand vs resale distinction visible on every collection and product card
- [x] Owner sign-off recorded

**Owner sign-off:** 22 November 2026 — "move to phase 2" recorded as approval to proceed.

**Known limits at this approval:** no cart/search/product routes yet (deliberately deferred);
`/design-system` is an internal page; the transparent logo is still missing; WhatsApp number
and email are shown from the owner's own profile screenshot and still need confirmation.
Perfume and skincare prices are **authorised placeholders**, not real prices; all five skincare
entries are sample data with CC0 lifestyle images and must not be published.

---

## Phase 2 — 3D & animated homepage

**State: AWAITING OWNER REVIEW**

- [x] Hero matches the approved concept
- [x] No fabricated 3D product models — the ambient scene is abstract rings and particles only
- [x] Reduced-motion path verified — no WebGL, no GSAP, no reveal hiding; content final state
- [x] 3D failure leaves the page usable — simulated WebGL failure falls back to the static poster
- [~] LCP ≤ 2.5 s on throttled mobile profile — controlled run 2.14 s; Lighthouse simulation
      2.7–3.4 s while the build host was at load 3–4.4 on 4 cores. Re-run on a quiet machine.
- [x] CLS ≤ 0.05 — measured 0.00
- [ ] Owner sign-off recorded

**Notes at this review:** the testimonial strip was deliberately omitted because no testimonial
has owner consent; adding one would require invented content. Copy remains DRAFT. The hero
entrance is CSS, scroll reveals use IntersectionObserver, and GSAP/three.js load only on desktop
after the page is idle, so mobile first-load JS stays at 114 kB.

---

## Phase 3 — Catalogue

**State: PARTIAL — REAL PRICES AND SKINCARE ADDED, AWAITING OWNER REVIEW** (25 November 2026)

The shop and product pages are live against a static catalogue module so the owner can review
the experience. Hair-care prices now come from the owner's price list and are labelled
"Confirmed price". Perfume and skincare prices are researched references, labelled "Reference
price · to be confirmed" and sourced in `docs/PRICE_RESEARCH.md`. Nothing is seeded into the
database yet.

**Still blocked until:** Phase 2 sign-off; stock quantities and availability rules (B3);
approved per-product descriptions, ingredients and usage; individual skincare photos (each item
currently uses a framing crop of its range photo); the third Advanced Korean Skin bottle; photos
for the 100 ml oil, hair mask and five sets, plus the set contents; owner confirmation of every
reference price; transparent logo. Perfume sizes are not required (D-24).

**Database:** project `bejcsivuktweczfqmuri` is provisioned. The migration
`20261124090000_catalogue.sql` is applied: categories, products, variants and images exist with
ownership constraints and public read-only RLS. Verified: three category rows are readable with
the publishable key, product reads return an empty list, and an anonymous insert is refused
(`42501`). No products are seeded, so the shop serves the static catalogue module until
approved data is entered.

- [x] Three categories exist and are extensible (hair care, perfume and skincare published)
- [x] Ownership rule recorded: hair care is SÀLÀ ESSENCE's own line; perfume and skincare are
      resale and never attributed to the brand (D-17, D-23)
- [x] Every published image is owner-approved and traceable to an original
      (butter derivative registered in `ASSET_MANIFEST.json`)
- [~] All prices match the approved price sheet — hair care confirmed from the owner's list;
      perfume and skincare are researched references awaiting owner confirmation
- [x] Reference prices recorded with observed ranges, sources and research date
      (`docs/PRICE_RESEARCH.md`)
- [x] Search, filter and sort verified (search "shampoo" → 1; hair care → 6; price ascending)
- [ ] Sold-out products cannot be added to cart — no stock field or cart exists yet
- [x] SEO titles, descriptions, slugs and alt text verified; category landing pages, sitemap,
      robots and structured data added. `Product` JSON-LD emits an `Offer` only for confirmed
      hair-care prices; reference-priced products publish no price or availability
- [x] Unknown product slugs return 404
- [x] Search/filter/sort work without layout overflow at 360 / 390 / 1440 px
- [ ] Owner sign-off recorded

**Current limits:** shop data is a static catalogue. Hair-care prices are confirmed by the
owner; perfume and skincare prices are references and must be confirmed on WhatsApp. Skincare
samples are excluded from `/shop` and are never presented as stock. Perfume sizes are not
collected or displayed (D-24). No `Offer` or availability data is emitted for reference-priced
products. Cart and checkout exist (Phase 4) but do not validate stock.

---

## Phase 4 — Cart & checkout

**State: BUILT AND VERIFIED — AWAITING OWNER REVIEW** (24 November 2026)

Cart → checkout → order record → WhatsApp works end to end. Orders are stored as a minimal guest
record (D-22); no account and no payment are involved. Cart and checkout repeat that hair-care
prices are confirmed and perfume/skincare prices are references confirmed on WhatsApp.

- [x] Server rejects tampered prices and quantities — price sent by the browser is ignored; order
      totals come from the catalogue; unknown slugs and out-of-range quantities return `400`
- [x] Order saved before WhatsApp opens — reference returned only after `create_order()` succeeds
- [x] WhatsApp message matches the saved order exactly — same reference, items, quantities and
      server subtotal
- [~] Status language distinguishes created / WhatsApp opened / confirmed / fulfilled — the site
      says "Order created — awaiting confirmation" and never claims payment or confirmation;
      confirmed/fulfilled can only be set by the owner, and no dashboard exists yet
- [ ] Sold-out products cannot be ordered — blocked: the catalogue has no stock field (Phase 3)
- [x] Cart persists across reload; quantity controls, removal and subtotal verified
- [x] Public cannot read, list or edit orders (`42501`); creation only through `create_order()`
- [x] Zero horizontal overflow at 360 / 390 / 1440 px; no console errors; build/lint/typecheck pass
- [x] Own-brand and resale labels carried into the cart, checkout summary and WhatsApp message
- [ ] Rate limit on order creation — deferred to Phase 7; the RPC validates all fields
- [ ] Test orders removed from the database
- [ ] Presentation test passed: screenshots and copy shown to owner for approval
- [ ] Owner sign-off recorded

**Not launch-ready:** `is_preview = true` on every order, prices are unconfirmed, and stock is
not checked. Phase 4 acceptance completes with the Phase 3 catalogue data.

---

## Phase 5 — Admin dashboard

**State: NOT STARTED**

- [ ] MFA enforced
- [ ] Non-admin access rejected server-side, not just hidden in UI
- [ ] Product and order management verified end to end
- [ ] Stock cannot go negative; confirmation blocks on insufficient stock
- [ ] Archive preserves order history
- [ ] Owner completed a product edit unaided
- [ ] Owner sign-off recorded

---

## Phase 6 — Reviews & testimonials

**State: PARTIAL — MANUAL FEEDBACK PAGE LIVE; REVIEW SYSTEM NOT BUILT** (26 November 2026)

`/feedback` publishes eight owner-supplied WhatsApp messages as cropped screenshots. Chat
headers, phone numbers and profile photos are removed, and the page states that the owner
approved each message. It is a static page, not a review system: there is no submission form,
moderation queue, verified-purchase badge or upload path. Buyer consent for publication remains
the owner's responsibility. No review or rating markup is emitted.

- [ ] Reviews require moderation before appearing
- [ ] Verified badge only from a confirmed order
- [ ] Testimonials cannot publish without consent and redaction
- [ ] Upload validation tested with malicious/oversized files
- [ ] Owner sign-off recorded

---

## Phase 7 — Integration, security & QA

**State: NOT STARTED**

- [ ] Critical journeys pass on desktop and mobile
- [ ] Permission matrix passes
- [ ] No high/critical security findings
- [ ] Performance budgets met
- [ ] Accessibility spot-check passed
- [ ] QA report delivered with honest failures
- [ ] Owner sign-off recorded

---

## Phase 8 — Deployment & handover

**State: NOT STARTED**

- [ ] Owner owns the domain and hosting accounts
- [ ] Secrets configured, none committed
- [ ] Production smoke tests pass
- [ ] Backups verified and restore rehearsed
- [ ] Handover guide and training delivered
- [ ] **Explicit permission to deploy recorded**
- [ ] Owner acceptance signed
