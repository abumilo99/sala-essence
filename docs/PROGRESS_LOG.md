# SÀLÀ ESSENCE — Progress Log

Newest entries first. Every entry records what was actually done, what was verified, and what
remains open.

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
