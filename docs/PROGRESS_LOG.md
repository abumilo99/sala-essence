# SÀLÀ ESSENCE — Progress Log

Newest entries first. Every entry records what was actually done, what was verified, and what
remains open.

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
