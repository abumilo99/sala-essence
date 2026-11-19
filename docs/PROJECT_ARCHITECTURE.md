# SÀLÀ ESSENCE — Technical Architecture

**Version:** 1.0 (proposal) · **Status:** awaiting owner approval

---

## 1. Architecture in one paragraph

A single **Next.js 15** application (App Router, TypeScript) serves the storefront and the
owner dashboard. All reads and writes against **Supabase PostgreSQL** happen through server
code — Server Components for public reads, Server Actions for mutations. The browser never
receives a privileged key and never decides a price. Product images live in Supabase Storage
and are delivered through the Next.js image pipeline. WhatsApp ordering is a redirect built
from a server-created order, so the message the owner receives always matches the database.
There is no separate API service, no CMS, and no payment gateway.

---

## 2. Stack decisions

| Layer | Choice | Why this, not something else |
|---|---|---|
| Framework | **Next.js 15, App Router, TypeScript** | One deployable for storefront + admin; server rendering for SEO and price integrity; Server Actions remove the need for a hand-written REST layer |
| UI | **Tailwind CSS v4 + CSS variables** | Fast, small CSS, tokens for the brand palette; no component-library lock-in |
| Components | **Own components**, shadcn/ui patterns copied in where useful | Full visual control for a luxury identity; no bloated dependency |
| Animation | **GSAP 3 + ScrollTrigger** | Timeline control for the hero reveal and scroll choreography; one library for all motion |
| Micro-interaction | **CSS transitions** | Avoids a second animation library |
| 3D | **React Three Fiber + drei** | Declarative, tree-shakeable, works with Next.js dynamic imports; only loaded on the homepage |
| Data | **Supabase (PostgreSQL)** | Relational integrity for orders/stock, built-in RLS, Auth, Storage, backups on Pro |
| Auth | **Supabase Auth** (email + password or magic link) **+ TOTP MFA** | Admin only. No customer accounts, per the brief |
| Validation | **Zod** | One schema per input, shared by client hints and server enforcement |
| Images | **sharp** (build + upload scripts) | Non-destructive derivatives, WebP/AVIF, metadata stripping |
| Hosting | **Vercel Pro** + **Supabase Pro** | Managed TLS, CDN, preview deploys, daily backups; owner keeps account ownership |
| Testing | **Vitest** + **Playwright** | Unit tests for pricing/stock/WhatsApp payload; browser tests for journeys |
| Monitoring | Vercel Analytics + Supabase logs (Phase 7) | No extra vendor at launch |

**Rejected**

- *Shopify/WooCommerce* — monthly fees, theme constraints, and the brief requires a bespoke
  premium experience plus a custom owner dashboard.
- *Firebase* — document model is a poor fit for orders, stock and relational reporting.
- *Separate Express/Nest API* — doubles deployment surface with no benefit at this scale.
- *Sanity/Contentful CMS* — the owner dashboard already provides controlled editing.
- *Framer Motion* — overlaps GSAP; one motion system is enough.
- *Spline/Three.js product models* — no accurate models exist; see §5.

---

## 3. System shape

```
Browser (storefront, no auth)
   │  HTML / RSC payload
   ▼
Next.js on Vercel
   ├─ Server Components ── read ──► Supabase Postgres (RLS: anon, published rows only)
   ├─ Server Actions ───── write ─► Supabase (service role, server-only) + Zod + rate limit
   ├─ /api/reviews/upload ────────► Supabase Storage (private bucket, pending)
   └─ /admin/** (MFA session) ────► Supabase (service role after allowlist check)

Owner browser ── Supabase Auth (MFA) ──► session cookie ──► server-side admin guard

Customer → checkout → order row created → WhatsApp click-to-chat opens with order reference
```

### Route map (planned)

| Route | Purpose |
|---|---|
| `/` | Homepage: hero, collections, featured products, highlights, testimonials, delivery |
| `/shop` | All products, filters, search, sort |
| `/category/[slug]` | Perfumes · Hair Care · Skincare with category intro |
| `/product/[slug]` | Gallery, description, price, variants, stock, add to cart, reviews |
| `/cart` | Quantities, subtotal, continue shopping |
| `/checkout` | Delivery details + order summary + "Place order via WhatsApp" |
| `/order/[reference]` | Confirmation: reference, status explanation, WhatsApp link fallback |
| `/about` | Brand story |
| `/delivery` | Delivery & ordering policy |
| `/reviews` | Approved reviews / published testimonials |
| `/contact` | WhatsApp, Instagram, TikTok, email |
| `/legal/privacy` `/legal/terms` | Plain-language policies |
| `/admin/login` `/admin` `/admin/products` `/admin/orders` `/admin/reviews` `/admin/testimonials` `/admin/settings` | Owner dashboard |
| `/api/reviews/upload` | Authenticated-by-token upload endpoint for review photos |

### Rendering strategy

- Public catalogue pages: **static or ISR** (revalidate on product mutation) for speed.
- Cart and checkout: **client components**, prices re-fetched server-side at order creation.
- Admin: **dynamic, no cache**, `noindex`, guarded in middleware **and** in every action.

---

## 4. Data flow: an order

1. Cart is stored in `localStorage` as `{productId, variantId, quantity}` — **never a price**.
2. Checkout posts to a Server Action. The action:
   - validates the payload with Zod,
   - re-reads products/variants and stock from Postgres,
   - recomputes line totals and the subtotal in **kobo**,
   - checks `is_active`, stock ≥ quantity, and category availability,
   - inserts `orders` + `order_items` in one transaction with a generated reference
     `SE-YYMMDD-XXXX`,
   - returns the reference and a WhatsApp deep link.
3. The browser opens `https://wa.me/<number>?text=<encoded message>`. The message contains the
   reference, items, quantities, unit prices, total, customer name, phone, address, city and
   notes — generated from the **saved** order, not from client state.
4. The UI states plainly: *"WhatsApp opened — your order is not confirmed until SÀLÀ ESSENCE
   replies."* No "paid" or "confirmed" language.
5. The owner confirms in the dashboard, which records `confirmed_at` and decrements stock.

Stock policy: validated at creation, **decremented on confirmation** inside a transaction that
re-checks availability. If stock has fallen in the meantime, the owner sees a conflict warning
and cannot confirm without adjusting the order. This avoids holding stock for abandoned chats.
The trade-off is documented in `docs/DECISIONS.md` (D-07).

---

## 5. 3D and animation strategy

**Principles:** the experience is premium, but the shop works with JavaScript degraded, 3D
blocked, or `prefers-reduced-motion` set.

| Element | Technique | Fallback |
|---|---|---|
| Hero logo reveal | GSAP timeline on the supplied logo image (mask + light sweep), 2.5 s max | CSS fade-in |
| Hero depth | Layered parallax of approved product photography; optional R3F plane with subtle float | Static composed image |
| Product cards | Scroll-triggered reveal, hover lift, image cross-fade | Visible immediately |
| Product page | Slow float/tilt of the real photo; no synthetic 3D model | Static image |
| Section transitions | GSAP ScrollTrigger, transform/opacity only | Instant |
| Ambient 3D | Abstract R3F scene (particles/rings) in brand yellow/black, capped at 60 fps | Poster image |

- R3F is loaded with `next/dynamic` and `ssr:false`, only after the hero is visible and only on
  viewports ≥ 768 px with `deviceMemory ≥ 4` where available.
- Geometries and textures are budgeted: **≤ 1.5 MB** transfer for 3D, **≤ 8 draw calls**.
- `prefers-reduced-motion: reduce` disables timelines and floats and shows final states.
- **No 3D model will be generated for a real product** unless it matches the physical pack.
  The supplied packs have no verified 3D models, so genuine photography is used throughout.

Performance budgets (mid-range Android, 4G):

| Metric | Budget |
|---|---|
| LCP (home) | ≤ 2.5 s |
| CLS | ≤ 0.05 |
| INP | ≤ 200 ms |
| Initial JS (home, gzip) | ≤ 180 KB before 3D chunk |
| Product image | ≤ 120 KB AVIF/WebP at display size |

---

## 6. Security design

| Threat | Control |
|---|---|
| Price tampering | Prices live only in Postgres; client sends IDs and quantities; totals recomputed server-side |
| Client-side admin bypass | `middleware.ts` checks session **and** every Server Action calls `requireAdmin()`; RLS denies writes |
| Privilege escalation | `admin_users` allowlist table; service-role key only in server env; no service key in client bundle |
| Credential theft | Supabase Auth, TOTP MFA enforced, short session, secure HttpOnly cookies, no passwords stored by us |
| Order spam / fake reviews | Turnstile on public forms, honeypot field, submission timing check, DB-backed rate limit per IP hash, moderation queue |
| PII leakage | Customer phone/address accessible only to admin role; testimonial originals in a private bucket; no PII in logs or analytics |
| Malicious uploads | MIME + magic-byte check, max 5 MB, re-encode with sharp, strip EXIF, random object keys, private bucket until approved |
| XSS | React escaping; no `dangerouslySetInnerHTML` on user content; strict Content-Security-Policy |
| CSRF | Same-origin Server Actions + origin check |
| Enumeration | Public routes never expose unpublished products; errors do not reveal DB messages |
| Dependency risk | Minimal dependencies, `npm audit` in CI, lockfile committed |
| Secret leakage | `.env*` gitignored; `.env.example` contains names only; Vercel env vars are the only production source |

Headers: HSTS, `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`,
`Permissions-Policy`, frame denial, CSP with nonce.

Data protection (NGDPA-aware baseline): collect only what delivery requires, state purpose,
retain orders for accounting, allow deletion requests, never publish a customer's phone number.

---

## 7. Image handling

Detailed in `docs/IMAGE_WORKFLOW.md`. Summary:

- Originals are immutable and checksummed.
- Derivatives are produced by a script, recorded in a manifest, and flagged
  `approved_by_owner = false` until reviewed.
- Only `approved = true` images are served publicly.
- Background replacement is non-generative (cut-out + solid/gradient studio backdrop) wherever
  possible. No generative edit touches packaging.
- Avif/WebP + JPEG fallback, 1x/2x, square thumbnails, alt text from product data.

---

## 8. Deployment & environments

| Environment | URL | Data |
|---|---|---|
| Local | `http://localhost:3000` | Local Supabase or a staging project |
| Preview | `*.vercel.app` per PR | Staging Supabase, `noindex` |
| Production | owner domain | Production Supabase, daily backups |

- Secrets are entered in Vercel/Supabase dashboards by the owner (screen-shared), never pasted
  into chat or committed.
- Database migrations are SQL files in `supabase/migrations/`, applied via CLI.
- Rollback: Vercel instant rollback + Supabase point-in-time recovery (Pro).
- Domain DNS is controlled by the owner.

---

## 9. Accessibility & quality bar

- WCAG 2.2 AA target: contrast ≥ 4.5:1, visible focus, keyboard-operable cart and dialogs,
  labelled inputs, error text tied to fields.
- Semantic landmarks, one `h1` per page, ordered headings.
- Yellow `#FFDE59` is a **surface** colour, never body text on white; body copy uses black on
  cream or white on black.
- Empty, loading and error states for every list and form.
- No carousel that traps keyboard focus; no motion without a reduced-motion alternative.
