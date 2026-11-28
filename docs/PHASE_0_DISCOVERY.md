# Phase 0 — Project Discovery Report

**Prepared:** 19 November 2026
**Status:** AWAITING OWNER REVIEW
**Scope:** discovery, architecture proposal, database proposal, security, image workflow,
3D strategy, roadmap, costs. **No application code was written.**

---

## 1. What was inspected

| Area | Method | Result |
|---|---|---|
| Owner asset folder | read-only listing + image inspection | 27 images + 9 testimonial screenshots |
| Working environment | version/tool checks | Ubuntu 24.04, Node 18 (EOL), 17 GB free |
| Existing codebase | filesystem search | none — this is a greenfield build |
| Existing site / socials | supplied screenshot only | Instagram `@sala_essence_`, partial TikTok URL |

Originals were **copied**, never moved or modified, into `public/products/original/` and
`public/brand/`. Every copy is recorded with a SHA-256 checksum in
`docs/ASSET_MANIFEST.json`, so any future processed image can be traced back to a verified
original.

---

## 2. Environment report

| Item | Value | Impact |
|---|---|---|
| OS | Ubuntu 24.04.2 LTS | Fine for development |
| CPU / RAM | 4 cores / 7.5 GiB (≈0.8 GiB available during inspection) | Builds must stay lean; close heavy apps before `next build` |
| Disk | 134 GB total, **17 GB free (88% used)** | Enough, but tight. Playwright browsers (~400 MB) and `node_modules` (~700 MB) fit; recommend freeing space before Phase 7 |
| Node.js | **18.19.1 — end-of-life** | Must upgrade to **Node 22 LTS** before Phase 1 |
| npm | 9.2.0 | Usable; npm 10 ships with Node 22 |
| pnpm | not installed | Not required — avoid extra tooling |
| Python | 3.12.3 + Pillow | Available for one-off asset scripts |
| ImageMagick | not installed | Not required; `sharp` (Node) will handle image work |
| ffmpeg | 6.1.1 | Available if video is ever needed |
| Git | 2.43.0 | Repository initialised at project root |

**Verdict:** the machine can develop and build this project after a Node upgrade. It should
not be used as the production host.

---

## 3. Asset inventory

### 3.1 Brand assets (4)

| File (as supplied) | Dimensions | Observation |
|---|---|---|
| `logo.jpg` | 591 × 800 | Primary logo — black silhouette mark + "SÀLÀ ESSENCE" wordmark on white |
| `herosection.jpg` | 1280 × 1280 | Logo lock-up on brand yellow. **Authored yellow sampled: `#FFDE59`** |
| `transpirent logo.jpg` | 822 × 1104 | **Defective:** 100 % solid black, no visible artwork. JPEG cannot carry transparency. **Not usable** — a real transparent PNG/SVG or vector file is required |
| `owner details.jpg` | 606 × 1280 | WhatsApp Business profile — used only to verify contact details (kept private) |

Derived identity (no redesign):

- Yellow `#FFDE59`, Black `#000000`, White `#FFFFFF`.
- Wordmark uses a heavy geometric/blackletter-influenced face; the silhouette mark is the
  distinctive brand element. No font substitution is proposed for the logo itself.

### 3.2 Product photographs (21)

All are hair care. Two sets:

- **Set A — flat-lay / in-box shots** (`IMG-20261118-WA0047` … `0053`, 7 files).
  Several are **rotated 90°** inside a portrait frame and need lossless rotation for web use.
- **Set B — styled shots** (`IMG-20261119-WA0002/0003`) plus **individual pack shots**
  (`…0005` … `0016`, 12 files) on a beige paper backdrop.
- `IMG-20261119-WA0002` and `0003` already have replaced/composited backgrounds and very clean
  labels. **They must be checked against the physical product before publication** (see §6).

### 3.3 Products evidenced by photographs (6 core SKUs)

| Product (as printed on pack) | Pack copy | Size seen |
|---|---|---|
| Hair Shampoo | Cleanse • Nourish • Care · For All Hair Types · Made for HIM & HER | 250 ml |
| Leave-In Conditioner | Detangle • Protect • Moisturize | 250 ml |
| Hair Growth Spray | Moisturize • Refresh • Nourish | 250 ml |
| Hair Growth Oil | dropper bottle | **50 ml and 100 ml both appear** |
| Hair Growth Butter | "with Rosemary" | **250 g and "250ML" both appear** |
| Deep Conditioner | Repair • Strengthen • Nourish | 250 g |

Bottle/jar forms, black caps, cream labels with a multicolour heart border and red/amber liquid
are consistent across photos. No perfume or skincare product has been photographed.

### 3.4 Catalogue reference (private)

`private/whatsapp-catalog-reference.jpg` (a screenshot of the existing WhatsApp catalogue) shows
six listing names and prices. Names are truncated and prices carry struck-through "was" values,
so **nothing here is treated as final**:

| Listing (truncated) | Displayed price |
|---|---|
| ULTIMATE HAIR CA… | ₦33,000.00 |
| COMPLETE HAIR GRO… | ₦20,000.00 |
| MINI HAIR GROWT… | ₦13,500.00 |
| MINI HAIR GROWT… | ₦7,500.00 |
| HAIR GROWTH STA… | ₦11,000.00 |
| FULL HAIR GROWT… | ₦17,000.00 |

These look like **bundles/sets**, not the six individual SKUs. Exact contents, names, current
prices and discount status are unconfirmed.

### 3.5 Testimonials (9)

Genuine WhatsApp screenshots in `private/testimonials/original/`. They contain real names,
profile photos and, in places, **phone numbers**. They are stored privately and are not
published. Publication requires: owner permission, redaction of personal identifiers, and an
owner-written caption.

---

## 4. Brand and contact facts verified

| Field | Value | Source |
|---|---|---|
| Business name | SÀLÀ ESSENCE | supplied logo / brief |
| WhatsApp | **+234 708 400 3218** | profile screenshot — *owner confirmation requested* |
| Email | Orelopesalamat@gmail.com | profile screenshot |
| Email (current) | **Salaessence18@gmail.com** | owner instruction, 28 Nov 2026 |
| Instagram | `@sala_essence_` | profile screenshot |
| TikTok | `https://www.tiktok.com/@jux…` — **truncated** | profile screenshot |
| Locations | Kwara State, Ilorin · Oríle Iganmu, Lagos | profile screenshot |
| Categories | Perfumes · Hair Care · Skincare · Bags · Slides (bio) | profile screenshot |

The website scope approved in the brief is **Perfumes, Hair Care Solutions, Skincare**.
Bags and slides are not in scope unless the owner adds them.

---

## 5. Gaps and risks

| # | Risk / gap | Severity | Mitigation |
|---|---|---|---|
| R1 | No perfume or skincare products, photos, prices or copy | **High** | Launch with hair care only, or owner supplies the data before Phase 3 |
| R2 | No transparent/vector logo; supplied "transparent" file is solid black | **High** | Request PNG with alpha or SVG/AI/EPS. Interim: use supplied JPEG on matching background, never redraw |
| R3 | No approved brand story, delivery fees, delivery timelines or payment policy | **High** | Owner must supply; copy will not be invented |
| R4 | Prices only from a truncated catalogue screenshot | **High** | Owner confirms a price list (CSV sheet provided in Phase 3) |
| R5 | Product descriptions/ingredients/usage not supplied | Medium | Use only on-pack text; owner supplies the rest |
| R6 | Sets/bundles unidentified (contents, savings) | Medium | Owner defines bundles as products with components |
| R7 | Screenshots `WA0002/0003` may be retouched/re-rendered | Medium | Side-by-side verification against physical packs before publishing |
| R8 | Label size inconsistency (Butter 250 g vs 250 ml; Oil 50 vs 100 ml) | Medium | Owner confirms actual variants; site shows one truth |
| R9 | Testimonial PII (names, numbers) | **High** | Private storage, redaction before publishing, written consent |
| R10 | Node 18 EOL; low free RAM/disk | Medium | Upgrade to Node 22; free ≥ 5 GB before QA |
| R11 | No online payments — owner must confirm orders manually | Medium | Clear status model and owner notification; no "paid" claims |
| R12 | Fake-review/spam submissions | Medium | Moderation + rate limiting + Turnstile + honeypot |
| R13 | 3D models of real packaging do not exist | Medium | No fabricated models; animated photography and abstract 3D only |
| R14 | Owner is non-technical | Medium | Dashboard with plain-language labels; written handover guide |

---

## 6. Missing information required from the owner

Nothing below will be guessed.

**Brand**
1. Transparent logo (PNG with alpha) or vector file.
2. Approved brand story / About text — or permission for me to draft it from facts the owner supplies.
3. Full TikTok URL and any Facebook/other approved links.
4. Confirm `+2347084003218` is the order number and whether a second line exists.

**Catalogue**
5. Final product list: name, category, description, price (₦), size/variants, stock, availability.
6. Bundle/set definitions and contents, if bundles are sold.
7. Ingredients and usage instructions, only if the owner wants them published.
8. Which of the 21 photos belong to which product; confirmation that `WA0002/0003` match the real packs.
9. Perfume and skincare products (if launching with all three categories).

**Operations**
10. Delivery fee structure (flat / by location / free above a threshold).
11. Delivery timelines and coverage.
12. Payment method(s) accepted and when payment is due.
13. Return/refund policy, if any.
14. Order notification preference (WhatsApp only, or also email).

**Reviews & testimonials**
15. Written permission to publish the supplied testimonials.
16. Which screenshots may be used, and confirmation that names/numbers may be redacted.
17. Whether customer photo uploads are enabled at launch.

**Access & deployment**
18. Admin login email and a device for authenticator-app MFA.
19. Domain name (owned or to be purchased).
20. Hosting account ownership (must be in the owner's name).

---

## 7. Proposed stack (summary)

Full rationale in `docs/PROJECT_ARCHITECTURE.md`.

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 + CSS custom properties (design tokens) |
| Animation | GSAP 3 + ScrollTrigger (no second animation library) |
| 3D | React Three Fiber + drei, lazy-loaded, static fallback |
| Database / Auth / Storage | Supabase (PostgreSQL, RLS, Auth with MFA, Storage) |
| Validation | Zod on every server boundary |
| Images | `sharp` pipeline, non-destructive derivatives |
| Hosting | Vercel Pro + Supabase Pro (commercial tiers) |
| Testing | Vitest (logic) + Playwright (end-to-end) |

Deliberately excluded: a second CSS framework, Framer Motion (GSAP already covers it), a
separate backend service, a payment gateway, and any product 3D model that cannot be verified.

---

## 8. Estimated running costs

Prices are indicative USD and must be re-checked at purchase. Naira equivalents depend on the
exchange rate on the day.

| Item | Cost | Note |
|---|---|---|
| Domain (`.com`) | ~$12–15 / year | `.ng` is more expensive |
| Vercel Pro | ~$20 / month | Commercial use is not permitted on the free plan |
| Supabase Pro | ~$25 / month | Free tier pauses after inactivity and has no backups |
| Cloudflare Turnstile | $0 | Bot protection for review forms |
| WhatsApp click-to-chat | $0 | No WhatsApp Business API required |
| Email notifications (optional) | $0–20 / month | Only if the owner wants email alerts |
| **Total** | **≈ $45–65 / month + domain** | ≈ $550–800 per year |

Budget alternative: Supabase Free + Vercel Hobby (~$15/year domain only). **Not recommended**
for a live shop: the free database pauses, has no backups and no SLA.

Development cost to the owner: none beyond electricity/data. No paid AI image service is
required for the approved workflow.

---

## 9. Phase 0 deliverables checklist

| # | Deliverable | Location | Status |
|---|---|---|---|
| 1 | Discovery report | this file | Complete |
| 2 | Recommended stack | `docs/PROJECT_ARCHITECTURE.md` | Complete |
| 3 | Technical architecture | `docs/PROJECT_ARCHITECTURE.md` | Complete |
| 4 | Database design | `docs/DATABASE_SCHEMA.md` | Complete |
| 5 | Security considerations | `docs/PROJECT_ARCHITECTURE.md` §6 | Complete |
| 6 | Image-processing workflow | `docs/IMAGE_WORKFLOW.md` | Complete |
| 7 | 3D & animation strategy | `docs/PROJECT_ARCHITECTURE.md` §5 | Complete |
| 8 | Development roadmap | `docs/DEVELOPMENT_ROADMAP.md` | Complete |
| 9 | Approval checklist | `docs/APPROVAL_CHECKLIST.md` | Complete |
| 10 | Cost estimate | §8 above | Complete |
| 11 | Asset manifest | `docs/ASSET_MANIFEST.json` | Complete |
| 12 | Copy & content plan | `docs/CONTENT_AND_COPY_PLAN.md` | Complete |

---

## 10. What the owner is asked to decide now

1. **Approve or reject the stack** in `docs/PROJECT_ARCHITECTURE.md`.
2. **Approve or reject the database design** in `docs/DATABASE_SCHEMA.md`.
3. **Choose the launch scope**: hair care only, or wait for perfume/skincare data.
4. **Answer the missing-information list** (§6) — items 1, 5, 10, 12 and 18 block Phase 1–4.
5. **Confirm the WhatsApp number.**
6. **Confirm the monthly hosting budget** (~$45–65/month).

No Phase 1 work will begin until these are answered and approval is recorded in
`docs/APPROVAL_CHECKLIST.md`.
