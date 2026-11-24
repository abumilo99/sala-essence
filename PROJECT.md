# SÀLÀ ESSENCE — Project Charter

**Status:** Phase 0 — discovery & architecture (AWAITING OWNER REVIEW)
**Owner:** The business owner (final authority on design, architecture, features, deployment)
**Implementation agent:** AI development agent
**Project root:** `/home/abubakar/SALA`

---

## 1. What this project is

A production e-commerce website for **SÀLÀ ESSENCE**, a Nigerian beauty and lifestyle brand selling
hair care solutions, perfumes and skincare with nationwide delivery.

The site must be commercially credible, visually premium, fast on low-end Android devices, and
operable by a non-technical owner through a secure admin dashboard.

## 2. Commercial model

- Customers browse without an account.
- Cart is client-side; **prices and stock are validated server-side** against the database.
- Checkout collects delivery details, creates an order record, then opens WhatsApp with a
  pre-filled order message addressed to the business.
- **No online payment gateway in this version.** Orders are confirmed manually by the owner.
- "Order created", "WhatsApp opened", "Confirmed by owner" and "Fulfilled" are distinct states.

## 3. Non-negotiables

1. The supplied logo and the yellow/black identity are preserved. No redesign without written approval.
2. Original product photographs are immutable. Processed copies are separate and owner-approved
   before publication.
3. No invented product facts, prices, ingredients, claims, awards, testimonials or delivery terms.
4. No fake UI: every shipped button does something real.
5. Phase gates are hard stops. Silence is not approval.
6. Secrets never enter the repository, the client bundle, or documentation.
7. Products are always classified as **own brand** (hair care, made by SÀLÀ ESSENCE) or
   **resale** (perfume and skincare from external brands). The manufacturer is never replaced
   by the SÀLÀ ESSENCE name.

## 4. Phase status

| Phase | Scope | Status |
|---|---|---|
| 0 | Discovery, architecture, roadmap | **APPROVED** |
| 1 | Brand system & UI foundation | **APPROVED** (22 Nov 2026) |
| 2 | 3D / animated homepage | **AWAITING OWNER REVIEW** |
| 3 | Catalogue | **PREVIEW AWAITING REVIEW** |
| 4 | Cart, checkout, WhatsApp orders | NOT STARTED |
| 5 | Admin dashboard | NOT STARTED |
| 6 | Reviews & testimonials | NOT STARTED |
| 7 | Integration, security, QA | NOT STARTED |
| 8 | Deployment & handover | NOT STARTED |

## 5. Source of truth

| Topic | Document |
|---|---|
| Discovery findings, gaps, costs | `docs/PHASE_0_DISCOVERY.md` |
| Stack & architecture | `docs/PROJECT_ARCHITECTURE.md` |
| Database design | `docs/DATABASE_SCHEMA.md` |
| Decisions & rationale | `docs/DECISIONS.md` |
| Phase plan & acceptance criteria | `docs/DEVELOPMENT_ROADMAP.md` |
| Sign-off record | `docs/APPROVAL_CHECKLIST.md` |
| Work log | `docs/PROGRESS_LOG.md` |
| Copy & content plan | `docs/CONTENT_AND_COPY_PLAN.md` |
| Image handling rules | `docs/IMAGE_WORKFLOW.md` |
| Asset checksums | `docs/ASSET_MANIFEST.json` |

## 6. Working agreement

- Every phase ends with: summary, file list, test instructions, honest test results,
  known limitations, and a request for explicit approval.
- Corrections are handled inside the current phase and re-presented.
- Nothing is deployed to a public domain without explicit permission.
