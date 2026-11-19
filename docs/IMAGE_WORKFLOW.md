# SÀLÀ ESSENCE — Product Image Workflow

**Principle:** the customer must receive exactly the product shown. The photograph is evidence,
not raw material for a redesign.

---

## 1. Folder contract

| Path | Contents | Mutability |
|---|---|---|
| `public/products/original/` | Byte-identical copies of supplied photos | **Immutable** |
| `public/products/processed/` | Corrected/composited derivatives | Generated, approval-gated |
| `public/products/thumbnails/` | Square 1:1 crops | Generated |
| `private/testimonials/original/` | Raw WhatsApp screenshots (PII) | Immutable, never served |
| `public/testimonials/` | Redacted, published images | Generated after approval |

Naming: `{product-slug}--{view}--{source-id}.{ext}`,
e.g. `hair-growth-oil--front--wa0009.avif`.
Every derivative records `source_image_id` and the source SHA-256.

---

## 2. Permitted operations

1. Rotation to the intended orientation (lossless where possible).
2. Exposure, brightness, contrast, white balance, highlights/shadows.
3. Noise reduction and careful sharpening (no hallucinated detail).
4. Cropping and straightening for composition.
5. Background isolation and replacement with a neutral studio surface (cream, sand, black,
   brand yellow), plus a soft contact shadow.
6. Resize, format conversion, compression, thumbnail generation.
7. Dust/spot removal on the **background only**.

## 3. Prohibited operations

- Reshaping, stretching, liquifying or rescaling the pack.
- Changing cap, pump, nozzle, jar or bottle geometry.
- Repainting labels, rewriting text, replacing the logo, changing label colour or layout.
- Shifting product or liquid colour (the amber/red tone is part of the product).
- Adding ingredients, badges, certifications, "new", "award-winning" or any claim not on the
  physical pack.
- Generative fill over the product silhouette.
- Compositing a different product, a different size, or a larger-looking pack.
- Removing pack details that a buyer would rely on (net volume, directions, warnings).

If a correction cannot be made without touching the product, **keep the original**.

---

## 4. Pipeline

```
original (immutable)
   │  1. record checksum + dimensions
   ▼
scripts/process-images.ts (sharp)
   │  2. auto-orient, rotate if flagged
   │  3. tone/white-balance correction (bounded)
   │  4. optional background replacement (cut-out only)
   │  5. crop to product-centred frame
   │  6. export: AVIF + WebP + JPEG fallback, 1x/2x
   │  7. square thumbnail 1:1
   ▼
public/products/processed/ + thumbnails/
   │  8. insert product_images rows: approval_status = 'pending'
   ▼
/admin/products/[id]/images  — side-by-side original vs processed
   │  9. owner inspects at 100 % and approves/rejects
   ▼
approval_status = 'approved'  →  served publicly
```

Steps 2–7 are deterministic script operations. No generative model is applied to packaging.
If the owner later requests a generated background, the product is masked and preserved
pixel-for-pixel, the result is compared to the original, and approval is still required.

---

## 5. Quality-control checklist (per image)

Reject if any of 1–5 is "no".

1. Bottle/container shape exactly matches the original.
2. Packaging structure (cap, pump, seal, jar) unchanged.
3. Original label preserved, correctly positioned, not redrawn.
4. All visible text unchanged and legible.
5. Product and liquid colour accurate.
6. Lighting natural, shadows believable, no halo.
7. Background consistent with the catalogue system.
8. At 100 % zoom: no smearing, warping, duplicated edges or invented texture.
9. File ≤ 120 KB at display size (AVIF), alt text present.
10. Looks like the item a customer will receive.

A rejection is recorded with a reason; the original remains the public fallback.

---

## 6. Known issues in the supplied set

| Issue | Affected | Handling |
|---|---|---|
| Frame rotated 90° | `IMG-20261118-WA0047`–`0052` (some) | Lossless rotation, then review |
| Mixed lighting (sunlight + shadow) | Set A | Bounded correction only |
| Busy props (plants, chillies, box) | Set A | Background replacement permitted; product untouched |
| Already-composited studio look | `WA0002`, `WA0003` | **Authenticity check against physical pack**; do not "improve" further |
| Net-volume mismatch on packs | Butter (250 g vs 250 ml), Oil (50 vs 100 ml) | Owner confirms true variants before publishing |
| Low resolution (720 × 1280) | Most photos | Adequate for cards up to ~600 px; hero art must use the 1280 × 1280 brand image |

---

## 7. Testimonial screenshots (separate rules)

1. Originals stay in `private/testimonials/original/` and are never served.
2. Redaction: obscure phone numbers, profile photos and any unrelated personal detail; keep the
   customer's message text **verbatim**.
3. Do not reorder messages, merge conversations or alter timestamps.
4. Owner writes the caption; no invented outcome or claim is added.
5. `consent_confirmed` must be true before `status = 'published'`.
6. Redacted file goes to `public/testimonials/`; the original is retained privately for audit.

---

## 8. Alt text

Derived from verified product data, not marketing language:
`"SÀLÀ Essence Hair Growth Oil, 50 ml dropper bottle"`.
No keyword stuffing, no "best hair oil in Nigeria" style strings.
