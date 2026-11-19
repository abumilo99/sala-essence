# SÀLÀ ESSENCE — Approval Checklist

Approval states: **NOT STARTED · IN PROGRESS · AWAITING OWNER REVIEW · NEEDS REVISION · APPROVED**

Only the owner can move a phase to **APPROVED**. A verbal "looks good" is recorded here before
any next-phase work begins.

---

## Phase 0 — Discovery & architecture

**State: AWAITING OWNER REVIEW**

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
| A1 | Approve the technology stack (Next.js + Supabase + Vercel) | ☐ Approve ☐ Revise |
| A2 | Approve the database design | ☐ Approve ☐ Revise |
| A3 | Approve the security model (admin MFA, RLS, no customer accounts) | ☐ Approve ☐ Revise |
| A4 | Approve the image workflow and approval gate | ☐ Approve ☐ Revise |
| A5 | Approve the 3D approach (photography-led, no fabricated models) | ☐ Approve ☐ Revise |
| A6 | Approve the monthly running cost (~$45–65) | ☐ Approve ☐ Revise |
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

**State: NOT STARTED**

- [ ] Design tokens documented and visible in a style reference page
- [ ] Logo used unmodified in every placement
- [ ] Components keyboard-accessible and focus-visible
- [ ] Layout verified at 360 / 390 / 768 / 1024 / 1440 px
- [ ] Homepage copy deck presented as DRAFT
- [ ] Category intros presented as DRAFT
- [ ] About section presented as DRAFT
- [ ] Delivery & ordering copy presented as DRAFT
- [ ] No lorem ipsum, no invented business facts
- [ ] Owner sign-off recorded

---

## Phase 2 — 3D & animated homepage

**State: NOT STARTED**

- [ ] Hero matches the approved concept
- [ ] No fabricated 3D product models
- [ ] Reduced-motion path verified
- [ ] 3D failure leaves the page usable
- [ ] LCP ≤ 2.5 s on throttled mobile profile
- [ ] CLS ≤ 0.05
- [ ] Owner sign-off recorded

---

## Phase 3 — Catalogue

**State: NOT STARTED**

- [ ] Three categories exist and are extensible
- [ ] Every published image is owner-approved and traceable to an original
- [ ] All prices match the approved price sheet
- [ ] Search, filter and sort verified
- [ ] Sold-out products cannot be added to cart
- [ ] SEO titles, descriptions, slugs, alt text and JSON-LD verified
- [ ] Owner sign-off recorded

---

## Phase 4 — Cart & checkout

**State: NOT STARTED**

- [ ] Server rejects tampered prices and quantities
- [ ] Order saved before WhatsApp opens
- [ ] WhatsApp message matches the saved order exactly
- [ ] Status language distinguishes created / WhatsApp opened / confirmed / fulfilled
- [ ] Presentation test passed: copy shown to owner for approval
- [ ] Owner sign-off recorded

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

**State: NOT STARTED**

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
