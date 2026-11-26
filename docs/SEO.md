# SEO plan and implementation

**Last updated:** 26 November 2026
**Status:** implemented; production URL and Search Console still to be configured

This file records what the site targets, what it deliberately does not claim, and what must
be set before the public launch.

---

## 1. Search phrases and the page that targets each one

| Phrase | Page | How it is used |
|---|---|---|
| `sala essence` / `SÀLÀ ESSENCE` | `/` and site-wide | Brand name in the title template, Organization schema, footer and contact copy |
| `haircare` / `hair care Nigeria` | `/hair-care` | Title, H1, meta description, product grid, FAQ |
| `hair solution` | `/hair-care` | H2 "A hair care solution for each step" and intro copy |
| `hair food` | `/hair-care` | Honest explanation in the body and the FAQ. The range does not use the term as a product name; the butter and oil are named as the richest products |
| `best haircare in Nigeria` | `/hair-care` | FAQ question "How do I choose the best hair care in Nigeria?" answered with buying guidance, never a superlative claim |
| `Ilorin` / `Lagos` | `/hair-care`, `/perfume`, `/skincare`, footer | Delivery copy states that SÀLÀ ESSENCE serves Ilorin and Oríle Iganmu, Lagos, and delivers nationwide |
| `perfume Nigeria` | `/perfume` | Title, H1, product grid, resale disclosure |
| `skincare Nigeria` | `/skincare` | Title, H1, product grid, resale disclosure |

Additional long-tail coverage comes from the product pages, which use the product name and
manufacturer in the title and description.

## 2. What the site does not claim

- No page claims to be the best, number one, cheapest or most trusted. The word "best" appears
  only inside the FAQ question, where the answer explains that there is no single best product.
- No page claims stock, availability, delivery time or a delivery fee. Those are confirmed on
  WhatsApp.
- Perfume and skincare are never described as SÀLÀ ESSENCE products. Product schema uses the
  real manufacturer as the brand.
- No review, rating or testimonial markup is emitted. The buyer-feedback page is plain content,
  with no `Review` or `AggregateRating` schema.

## 3. Technical implementation

- `metadataBase` and canonical URLs come from `NEXT_PUBLIC_SITE_URL`.
- `/sitemap.xml` lists the home page, `/shop`, the three category pages, `/feedback` and every
  product page.
- `/robots.txt` allows the catalogue and disallows `/cart`, `/checkout` and `/api/`.
- Cart and checkout pages are `noindex, follow`.
- `/shop?category=...` filters canonicalise to `/shop`, so the category landing pages are the
  indexable versions.
- Structured data (`src/lib/structured-data.ts`):
  - `Organization` and `WebSite` site-wide.
  - `BreadcrumbList` on category and product pages.
  - `ItemList` on category pages.
  - `FAQPage` on `/hair-care`, `/perfume` and `/skincare`, matching the visible answers.
  - `Product` on product pages. An `Offer` with a price is emitted only when
    `priceSource === "owner_list"`. Reference-priced products publish no `offers` and no
    `availability`.
- Open Graph and Twitter card metadata are set for the home page, catalogue, category pages
  and products. The shared image is the owner-supplied logo on brand yellow.

## 4. Before the public launch

1. Set `NEXT_PUBLIC_SITE_URL` to the real `https://` domain. Every canonical, sitemap entry and
   structured-data URL depends on it; the fallback is `http://localhost:3000`.
2. Submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
3. Confirm the domain in both tools, then request indexing for `/`, `/hair-care`, `/shop` and
   `/feedback`.
4. Add the Google Analytics or Search Console verification tag only when the owner approves it.
5. Recheck titles and descriptions after the owner approves final copy.
6. Do not add aggregate ratings, review stars or "best" claims until evidence and owner approval
   exist.

## 5. Verification performed

- All listed routes return `200`.
- Canonical, `robots`, Open Graph and Twitter tags render correctly.
- JSON-LD parses as valid JSON on the home, category and product pages.
- `Product` schema includes `offers` for hair care and omits it for perfume and skincare.
- No horizontal overflow at 360, 390, 768, 1024, 1280 or 1440 px.
- axe-core WCAG 2.1 A/AA checks report no violations on `/`, `/feedback`, `/hair-care`,
  `/perfume`, `/skincare`, `/shop`, a product page, `/cart` or `/checkout`.
- No browser console or page errors during the checks.
