# SÀLÀ ESSENCE — Content & Copy Plan

Covers brief §15. Nothing here is final copy; it defines **what will be written, where it lives,
and what must be supplied by the owner first**.

---

## 1. Voice

| Quality | In practice |
|---|---|
| Elegant | Short sentences, generous space, no exclamation stacking |
| Confident | States what the product is; does not beg or over-promise |
| Welcoming | Speaks to "you"; inclusive of all hair types, HIM & HER |
| Modern | Plain English, no archaic luxury clichés ("indulge your senses") |
| Persuasive | Concrete detail (size, texture, routine step) over adjectives |

Avoid: "revolutionary", "game-changing", "unlock your best self", "dive into", "elevate your
everyday" used as filler, "best in Nigeria", repeated "premium/luxury", walls of emoji,
unverifiable results, medical or growth guarantees.

Reading level: accessible to a busy shopper on a phone. Paragraphs 1–3 sentences.

---

## 2. Page-by-page content map

| Page | Blocks | Source of facts |
|---|---|---|
| Home | Announcement bar · Hero headline + supporting line · Primary CTA · Brand intro · Featured collections (3) · Featured products · Brand highlights (3–4) · Testimonial strip · Delivery & ordering summary · Closing CTA · Footer | Owner + approved catalogue |
| Perfumes | Category intro (60–90 words), buying guidance, grid | Owner products only |
| Hair Care Solutions | Category intro (80–120 words) referencing the range: shampoo, conditioner, leave-in, oil, spray, butter | On-pack text + owner |
| Skincare | Category intro (60–90 words) | Owner products only |
| Product | Name · one-line promise (only if on-pack) · price · size/variants · description · details · usage (if supplied) · ingredients (if supplied) · availability · gallery · reviews | Pack + owner sheet |
| About | Brand story, what the brand sells, how it serves customers, where it delivers | **Owner-supplied only** |
| Delivery & Ordering | How to order, what happens after WhatsApp opens, confirmation, delivery coverage and fees, payment method | **Owner-supplied only** |
| Reviews | Approved customer reviews, published testimonials | Real submissions only |
| Contact | WhatsApp, Instagram, TikTok, email, locations | Verified details |
| Legal | Privacy, terms | Drafted from actual data practices |

---

## 3. Draft direction (for Phase 1 approval, not final)

These are **placeholders to be approved or replaced**, not published copy.

**Hero headline candidates**
1. "Hair care, perfume and skincare — made for everyday elegance."
2. "Your beauty routine, thoughtfully stocked."
3. "SÀLÀ ESSENCE. Beauty that travels with you."

**Supporting line direction**
One sentence naming the three categories and nationwide delivery, without promising outcomes.

**Brand intro direction**
Three sentences: what SÀLÀ ESSENCE sells, who it is for (HIM & HER, all hair types), and how
ordering works. No history or achievements until the owner supplies them.

**CTA language**
"Shop hair care" · "Shop perfumes" · "Shop skincare" · "Add to bag" · "Order on WhatsApp".
Consistent nouns: **bag** (not cart/basket mixed), **order**, **delivery**.

**Category intro direction**
- Perfumes: scent as a finishing touch; how to choose; no notes invented.
- Hair Care: the wash-day-to-daily-care range; step order (cleanse → condition → leave-in →
  oil/spray/butter), derived from actual products.
- Skincare: routine framing, only for products the owner actually sells.

---

## 4. Required facts before copy can be finalised

| Content | Status | Owner input needed |
|---|---|---|
| Brand story | **MISSING** | 150–300 words, or bullet facts to draft from |
| Product names | Partial (pack labels) | Final names and spelling |
| Prices | Partial | Hair care confirmed from the owner's list; perfume and skincare references await confirmation (`docs/PRICE_RESEARCH.md`) |
| Sizes/variants | Partial | Hair care sizes confirmed from pack labels; AKS lotion and two toner sizes unconfirmed; perfume sizes not required (D-24) |
| Skincare products | Partial | 14 real resale products added; individual photos and the third AKS bottle still missing |
| Descriptions | **MISSING** | Approve drafted text per product |
| Ingredients | **MISSING** | Publish or omit |
| Usage instructions | Partial (shampoo back label) | Approve per product |
| Delivery fee/timeline | **MISSING** | Exact policy |
| Payment method | **MISSING** | Transfer / cash on delivery / both |
| Returns policy | **MISSING** | Optional |
| Testimonial consent | **MISSING** | Written permission + selection |
| TikTok URL | **SUPPLIED** (24 Nov 2026) | `https://www.tiktok.com/@sala_essence` |

No copy will be written around a guess. Missing facts appear as visible gaps in the draft deck,
never as plausible-sounding filler.

---

## 5. SEO plan

- Title pattern: `{Product} — {Size} | SÀLÀ ESSENCE` (≤ 60 chars).
- Category titles: `Hair Care Solutions | SÀLÀ ESSENCE`, `Perfumes | SÀLÀ ESSENCE`, etc.
- Meta descriptions: 140–160 chars, factual, mention category + nationwide delivery only if true.
- One `h1` per page; `h2` for sections; no heading used for styling.
- Slugs: `/product/hair-growth-oil-50ml`, `/category/hair-care`.
- Natural keywords: "hair growth oil Nigeria", "leave-in conditioner", "perfume Lagos" — used
  only where the product genuinely matches; no location pages without a real service there.
- Image alt text from product data (see `IMAGE_WORKFLOW.md` §8).
- Structured data: `Product` + `Offer` (price, NGN, availability) from verified fields;
  `Organization` with verified contact; `BreadcrumbList`. **No `AggregateRating`** until real
  approved reviews exist, and never invented review counts.
- `sitemap.xml` and `robots.txt` generated from published content; admin disallowed.
- Canonical URLs; Open Graph image from the brand artwork.

---

## 6. Editable content (owner dashboard)

Stored in `site_settings` and editable without a deploy:

- announcement bar text and on/off
- hero headline, supporting line, CTA labels
- brand intro paragraph
- delivery summary block
- contact links (WhatsApp, Instagram, TikTok, email)
- footer note
- category intros

Product copy, prices and stock are edited in product management, not in code.
Legal pages are versioned in the repository and updated only with owner approval.

---

## 7. Approval sequence (brief §9, §15)

1. Homepage copy deck → owner review.
2. Category intros → owner review.
3. About → owner review (owner-supplied facts).
4. Delivery & ordering → owner review.
5. Business details verified (number, email, socials, locations).
6. Only then is copy marked **APPROVED** and wired into the site.

Draft copy is stored in `docs/content/` and is never treated as final by being on a page.
