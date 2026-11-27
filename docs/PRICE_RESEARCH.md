# Price research and price sources

**Research date:** 25 November 2026
**Status:** working reference — owner confirmation still required for perfume and skincare

This file records where every displayed price came from. It exists so that no price on the
site can be mistaken for an owner-confirmed selling price when it is not.

There are three price sources in the catalogue (`PriceSource` in `src/lib/catalogue.ts`):

| Source | Meaning | Shown in the UI as |
|---|---|---|
| `owner_list` | Transcribed from the owner's own price list | **Confirmed price** |
| `reference` | Researched from Nigerian retail listings; a market reference only | **Reference price · to be confirmed** |
| `preview` | Temporary placeholder authorised for layout review | **Preview price** |

The product page also prints a sentence explaining the source. Cart and checkout repeat that
the final total is confirmed on WhatsApp before payment.

---

## 1. Hair care — owner price list (confirmed)

Source image: `private/owner/price-list-2026-11-24.jpg` (owner-supplied, 24 Nov 2026).
The image is immutable and listed in `docs/ASSET_MANIFEST.json`.

| Product | Size | Price |
|---|---|---|
| Hair Growth Oil | 50 ml | ₦3,500 |
| Hair Growth Oil | 100 ml | ₦7,000 |
| Hair Growth Spray | 100 ml | ₦4,000 |
| Hair Shampoo | 250 ml | ₦3,500 |
| Deep Conditioner | 250 g | ₦3,500 |
| Leave-In Conditioner | 250 ml | ₦5,500 |
| Hair Growth Butter | 250 g | ₦6,000 |
| Hair Mask | — | ₦4,000 |
| Set 1 | — | ₦33,500 |
| Set 2 | — | ₦20,000 |
| Set 3 | — | ₦17,000 |
| Set 4 | — | ₦13,500 |
| Set 5 | — | ₦11,000 |

**Size correction (27 Nov 2026):** the owner's typed list shows the Deep Conditioner as 250 ml and the
Leave-In Conditioner as 250 g. The printed pack labels say the reverse: Deep Conditioner
**250 g** and Leave-In Conditioner **250 ml**. The site follows the pack labels. The owner should
confirm the typed list at handover.

### Not yet listed on the site

- **Hair Growth Oil 100 ml** — price is confirmed, but no 100 ml front photo exists in the 21
  hair-care images. The 50 ml page notes the 100 ml option instead.
- **Hair Mask** — no product photo.
- **The five sets** — the price list gives prices but not the contents, and there are no set
  photos. A set cannot be named or described without both.

The pack labels were checked against the photos: the shampoo is printed **HAIR SHAMPOO** (not
“Herbal Shampoo”), the spray is 100 ml, the butter is 250 g, and the oil bottle shown is 50 ml.

---

## 2. Perfume — researched reference prices

Perfume sizes are not collected or displayed (D-24). The sizes below are only what the sampled
listings described; they are not shown on the site.

| Product | Observed Nigerian retail range | Reference used | Notes |
|---|---|---|---|
| Qaed Al Fursan Unlimited (Lattafa) | ₦14,500 – ₦27,000 (90 ml listings) | **₦25,000** | Wide spread between marketplace and pharmacy listings |
| Fakhar (Lattafa) | ₦34,000 – ₦35,000 (100 ml listings) | **₦34,500** | Tight range |
| Bade’e Al Oud Sublime (Lattafa) | ₦35,000 – ₦37,999 | **₦36,000** | Listings include 50 ml and 100 ml variants |

**These are not owner-confirmed selling prices.** They are a mid-market reference so the shop can
show a realistic figure. The owner must confirm or replace each one.

---

## 3. Skincare — researched reference prices

Skincare is resale only (D-23). Every product keeps its original brand name, and the site labels
it “Curated resale · {manufacturer}”. No skincare product is attributed to SÀLÀ ESSENCE.

Each photo supplied by the owner shows a three-piece range, not three separate packshots.
Until individual photos arrive, every item uses a 4:5 framing crop of its range photo (stored
under `public/products/processed/skincare/` and registered in the asset manifest) and says so
on the product page. The original photos remain untouched.

### Estelin — Turmeric + Vitamin C

| Product | Size | Observed range | Reference used |
|---|---|---|---|
| Brightening Toner | 400 ml | Estelin toners observed at ₦3,500 – ₦5,800 | **₦5,500** |
| Brightening Cream | 200 g | ₦4,200 – ₦7,600 | **₦5,000** |
| Brightening Face Serum | 30 ml | ₦2,450 – ₦2,500 | **₦2,500** |

### Estelin — B5 Ceramide + Centella

| Product | Size | Observed range | Reference used |
|---|---|---|---|
| Repair Toner | not confirmed | Estelin toners observed at ₦3,500 – ₦5,800 | **₦5,500** |
| Repair Cream | 200 g | Estelin creams observed at ₦3,700 – ₦6,500 | **₦5,000** |
| B5 Ceramide Repairing Face Serum | 30 ml | Estelin serums observed at ₦2,450 – ₦4,500 | **₦3,500** |

### Estelin — Retinol + Fullerene

| Product | Size | Observed range | Reference used |
|---|---|---|---|
| Age-Defying Toner | not confirmed | Estelin toners observed at ₦3,500 – ₦5,800 | **₦5,500** |
| Age-Defying Cream | 200 g | Estelin creams observed at ₦3,700 – ₦6,500 | **₦5,000** |
| Age-Defying Face Serum | 30 ml | Estelin serums observed at ₦2,450 – ₦4,500 | **₦4,000** |

The toner size is only printed on the Turmeric bottle’s listing (400 ml). The Ceramide and
Retinol toner sizes were not legible in the photos, so the site does not display a size for them.

### Advanced Korean Skin

| Product | Size | Observed range | Reference used |
|---|---|---|---|
| Bright & Clean Body Gel Wash | 1200 ml | ₦12,100 (brand) – ₦20,000 (Jiji) | **₦14,500** |
| Bright & Smooth Body Lotion | not confirmed | Brand 500 ml listing at ₦15,500 | **₦15,500** |

The third 250 ml bottle in the photo could not be identified with confidence from its label, so
it is **not listed**. It will be added when the owner confirms its product name and price.

The lotion’s size is not legible in the photo. The reference is the brand’s 500 ml price, so the
size is deliberately omitted on the site and must be confirmed on WhatsApp.

### Face Facts

| Product | Size | Observed range | Reference used |
|---|---|---|---|
| Ceramide Serum | 30 ml | From ₦3,000 (Jiji listings) | **₦4,500** |
| Oil Control Moisturising Gel Cream | 50 ml | ₦5,500 (Bodycare) | **₦5,500** |
| Oil Control Foaming Cleanser | 200 ml | ₦5,500 (CSi Grocery) | **₦5,500** |

---

## 4. Sources consulted

Search was performed through DuckDuckGo HTML/lite because the built-in web-search endpoint was
unavailable (HTTP 402). Listings were sampled, not exhaustively scraped. Prices in Nigeria move
quickly; treat every figure as a snapshot from 25 November 2026.

- Jumia Nigeria — Estelin Turmeric + Vitamin C Brightening Cream:
  `https://www.jumia.com.ng/estelin-turmeric-vitamin-c-brightening-creamestelin-1pc-419299638.html`
- Jumia Nigeria — Estelin toner and serum listings (400 ml toner; 30 ml serum).
- Estelin Nigeria shop — serum price: `https://estelinnigeria.com/shop/`
- CSi Grocery — Estelin cream and Face Facts cleanser:
  `https://www.csigrocery.com/shop/skincare/face/facial-cleansers/face-facts-ceramide-oil-control-foaming-cleanser/`
- Bodycare NG — Face Facts gel cream: `https://bodycare.ng/product/face-facts-oil-control-moisturising-gel-cream/`
- Advanced Korean Skin — body wash and body lotion categories:
  `https://advancedkoreanskin.com/product-category/body-lotion/`
- Jiji — Advanced Korean Skin 1200 ml body wash listing.
- Jumia Nigeria — Qaed Al Fursan Unlimited, Fakhar and Bade’e Al Oud Sublime listings.

---

## 5. Rules for changing a price

1. An owner-confirmed price replaces the reference and sets `priceSource: "owner_list"`.
2. A reference price must never be described as confirmed, final, or a quote.
3. Every reference price keeps its research note and date until the owner confirms it.
4. Stock is still unknown for every perfume and skincare item. The site does not claim stock.
5. No price is added for a product that has no confirmed name, size or photo.
