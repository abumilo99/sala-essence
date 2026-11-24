# SÀLÀ ESSENCE — Development Roadmap

**Rule:** a phase starts only after the previous one is marked **APPROVED** in
`docs/APPROVAL_CHECKLIST.md`. Silence is not approval.

Estimates assume part-time work and are indicative, not contractual.

---

## Phase 0 — Discovery & architecture

| | |
|---|---|
| **Status** | APPROVED (19 Nov 2026) |
| **Objectives** | Inspect assets and environment; propose stack, schema, security, image workflow, 3D strategy, costs. |
| **Implementation** | Read-only inspection; asset copy + checksums; documentation set. |
| **Files** | `PROJECT.md`, `README.md`, `docs/*`, `public/**` asset copies, `.env.example`, `.gitignore` |
| **Dependencies** | Owner assets (received) |
| **Risks** | Missing product/perfume/skincare data; defective transparent logo |
| **Acceptance** | All 10 brief deliverables present; no invented facts; owner understands costs; assets unmodified and checksummed |
| **Testing** | Checksum comparison against source; directory tree review; doc cross-check against brief §8–§10 |
| **Estimate** | Complete |

---

## Phase 1 — Brand system & UI foundation

| | |
|---|---|
| **Status** | APPROVED (22 Nov 2026) |
| **Objectives** | Turn the logo and yellow/black identity into a documented design system and a responsive shell. |
| **Implementation** | Install Next.js 15 + TS + Tailwind v4 on Node 22; design tokens (colour, type scale, spacing, radii, shadows, motion); typography selection (licensed or open-source, logo untouched); button/input/badge/card/sheet components; header, mobile nav, footer, announcement bar; page shell, empty/loading/error states; accessibility baseline; copy deck v1 for homepage, categories, About, delivery — **presented for approval**. |
| **Files** | `package.json`, `next.config.ts`, `src/app/**`, `src/styles/**`, `src/components/ui/**`, `src/lib/design-tokens.ts`, `docs/DESIGN_SYSTEM.md`, `docs/CONTENT_AND_COPY_PLAN.md`, `docs/content/homepage-copy-v1.md` |
| **Dependencies** | Node 22; logo PNG/vector (R2); brand story or interview (R3) |
| **Risks** | Weak logo source limits hero quality; copy blocked without owner facts |
| **Acceptance** | Tokens documented; components keyboard-accessible; layout correct at 360/390/768/1024/1440; no lorem ipsum; copy marked DRAFT awaiting approval; Lighthouse a11y ≥ 95 |
| **Testing** | Visual check per breakpoint; keyboard tab order; contrast checks; `next build` clean; unit test for token contrast |
| **Estimate** | 3–4 days |

---

## Phase 2 — 3D & animated homepage

| | |
|---|---|
| **Status** | AWAITING OWNER REVIEW |
| **Objectives** | Deliver the approved hero concept with motion that degrades gracefully. |
| **Implementation** | GSAP logo reveal; layered photo depth; scroll reveals; featured collections/products; highlights; testimonial strip (approved content only); delivery block; CTAs; lazy R3F ambient scene with static fallback; reduced-motion paths; performance tuning. |
| **Files** | `src/components/home/**`, `src/animations/**`, `src/components/three/**`, `public/3d/**`, `public/brand/**` |
| **Dependencies** | Phase 1 approved; approved product photos; approved hero copy |
| **Risks** | Mobile GPU cost; motion sickness; 3D load failure |
| **Acceptance** | LCP ≤ 2.5 s on throttled mid-range profile; no layout shift; reduced-motion respected; 3D failure leaves page fully usable; no fabricated product geometry; testimonial content genuine |
| **Testing** | Lighthouse mobile; WebPageTest throttled; devtools CPU 4× slowdown; JS-disabled pass; reduced-motion pass; visual diff at 5 breakpoints |
| **Estimate** | 3–5 days |

---

## Phase 3 — Catalogue

| | |
|---|---|
| **Status** | IN PROGRESS — PREVIEW AWAITING REVIEW |
| **Objectives** | Real products, real images, real prices, searchable and filterable. |
| **Implementation** | Supabase project + migrations; seed three categories; product CRUD via admin (minimal form at this phase); image pipeline script producing derivatives pending approval; catalogue grid, category pages, search, filter, sort, pagination; product detail with gallery, variants, stock states, add-to-cart; SEO metadata, JSON-LD `Product` from verified data, sitemap, slugs; alt text. |
| **Files** | `supabase/migrations/**`, `scripts/process-images.ts`, `src/features/catalogue/**`, `src/app/(shop)/**`, `src/lib/seo.ts` |
| **Dependencies** | Phase 2 approved; final product data (R1, R4, R5, R8); image approval |
| **Risks** | Missing perfume/skincare data; bundle definitions unclear; photo rotation/quality |
| **Acceptance** | Every published product traces to an owner-approved image; all prices match the approved sheet; search returns relevant results; OOS products cannot be added; JSON-LD validates; 404 for unpublished slugs |
| **Testing** | Vitest for filtering/sorting/slug; Playwright for browse/search/detail; schema validation of JSON-LD; image manifest audit |
| **Estimate** | 4–6 days |

---

## Phase 4 — Cart & checkout

| | |
|---|---|
| **Status** | NOT STARTED |
| **Objectives** | A trustworthy cart, validated order creation and a correct WhatsApp handoff. |
| **Implementation** | Cart context + persistence; add/remove/quantity; subtotal and totals; drawer + page; checkout form (name, phone, address, city/state, notes) with Zod; server-side price/stock recomputation; order + items + event insert in a transaction; reference generator; WhatsApp message builder (unit-tested golden output); confirmation page with explicit status language; order lookup by reference + phone tail; rate limiting. |
| **Files** | `src/features/cart/**`, `src/features/checkout/**`, `src/lib/orders/**`, `src/lib/whatsapp.ts`, `src/app/(shop)/cart`, `checkout`, `order/[reference]` |
| **Dependencies** | Phase 3 approved; confirmed WhatsApp number; delivery policy (R3) |
| **Risks** | Tampered requests; duplicate submissions; WhatsApp message length limits |
| **Acceptance** | Altered client prices never change totals; OOS blocked server-side; duplicate submit creates one order; message matches DB exactly; phrasing never claims confirmation or payment; works without WhatsApp installed |
| **Testing** | Vitest: totals, rounding, tamper rejection, duplicate guard, message snapshot; Playwright: full journey + failure paths |
| **Estimate** | 4–5 days |

---

## Phase 5 — Admin dashboard

| | |
|---|---|
| **Status** | NOT STARTED |
| **Objectives** | Give the owner real, safe control of the shop. |
| **Implementation** | Supabase Auth with TOTP MFA; allowlist guard; login, logout, session handling; dashboard overview; products (create/edit/archive, variants, price, stock, featured, availability); image upload with preview + approval queue; orders (list, search, filter, detail, status transitions, stock decrement, notes, CSV export); categories; settings for editable copy; audit events. |
| **Files** | `src/app/admin/**`, `src/features/admin/**`, `src/lib/auth/**`, `middleware.ts`, `supabase/migrations/**` |
| **Dependencies** | Phase 4 approved; owner email + MFA device; hosting accounts |
| **Risks** | Lockout; accidental destructive edits; unauthorised access |
| **Acceptance** | All admin routes and actions reject non-admins server-side (tested); MFA enforced; RLS denies direct anon access; destructive actions require confirmation; stock cannot be set negative; archive preserves order history |
| **Testing** | Playwright admin journeys; unauthorised-access test matrix (no session, wrong role, expired session); direct PostgREST call attempts with anon key; Vitest for transitions |
| **Estimate** | 5–7 days |

---

## Phase 6 — Reviews & testimonials

| | |
|---|---|
| **Status** | NOT STARTED |
| **Objectives** | Genuine social proof, moderated, privacy-safe. |
| **Implementation** | Public review form (rating, name, body, optional photo); Turnstile + honeypot + timing + rate limit; private upload bucket; moderation queue (approve/reject/hide); verified-purchase matching against confirmed orders; review display with pagination and rating summary; testimonial upload, caption, product link, PII redaction step, consent flag, publish/hide; public gallery. |
| **Files** | `src/features/reviews/**`, `src/features/testimonials/**`, `src/app/(shop)/reviews`, `src/app/admin/reviews`, `src/app/admin/testimonials`, `src/app/api/reviews/upload/route.ts` |
| **Dependencies** | Phase 5 approved; testimonial consent and selection (R9) |
| **Risks** | Spam; defamation; accidental PII publication; fake "verified" badges |
| **Acceptance** | Nothing publishes without moderation; verified badge only from a confirmed order match; testimonial cannot publish without consent + redacted image; uploads validated and re-encoded; no phone numbers visible publicly |
| **Testing** | Vitest for verification logic and rate limits; Playwright submit → moderate → appear; upload rejection tests (PDF, oversized, spoofed MIME); PII grep of published assets |
| **Estimate** | 3–4 days |

---

## Phase 7 — Integration, security & QA

| | |
|---|---|
| **Status** | NOT STARTED |
| **Objectives** | Prove the whole thing works and is safe. |
| **Implementation** | End-to-end journeys on desktop + mobile; permission matrix; RLS verification; CSP and headers; dependency audit; image audit; performance pass; accessibility audit (axe + manual keyboard/screen-reader spot check); cross-browser (Chrome, Safari iOS, Firefox); fix defects; regression suite. |
| **Files** | `tests/**`, `docs/QA_REPORT.md`, targeted fixes |
| **Dependencies** | Phases 1–6 approved |
| **Risks** | Late discovery of architectural issues; device-specific bugs |
| **Acceptance** | All critical journeys pass; zero high/critical security findings; no console errors; LCP/CLS/INP within budget on mobile; a11y AA spot-checked; every failed test reported honestly |
| **Testing** | Full Playwright suite; manual matrix; Lighthouse; axe; OWASP top-10 review |
| **Estimate** | 3–5 days |

---

## Phase 8 — Deployment & handover

| | |
|---|---|
| **Status** | NOT STARTED |
| **Objectives** | Go live under the owner's accounts with a supported handover. |
| **Implementation** | Owner-owned Vercel/Supabase projects; env vars set by owner; domain + DNS + TLS; production migrations; seed categories/settings; smoke tests; backups verified; monitoring; handover guide (add product, confirm order, moderate review, reset password); training session; deployment sign-off. |
| **Files** | `docs/DEPLOYMENT.md`, `docs/HANDOVER.md`, `docs/RUNBOOK.md` |
| **Dependencies** | Phase 7 approved; explicit permission to deploy; domain; billing |
| **Risks** | DNS propagation; secret misconfiguration; owner lockout |
| **Acceptance** | Production checkout creates a real order and opens WhatsApp correctly; admin login with MFA works; test order removed or clearly marked; backups confirmed; owner completes a task unaided |
| **Testing** | Production smoke suite; test order round-trip; restore drill; 24-hour monitoring window |
| **Estimate** | 2–3 days |

---

## Total estimate

≈ 27–39 working days of implementation, excluding owner review time. Phase 1 cannot start until
the blocking inputs in `docs/PHASE_0_DISCOVERY.md` §6 are answered.
