# SÀLÀ ESSENCE

Premium e-commerce website for **SÀLÀ ESSENCE** — hair care, perfumes and skincare, with
nationwide delivery in Nigeria. Orders are placed through WhatsApp; there is no online payment
gateway in this version.

> **Current state: PHASE 1 (brand system & UI foundation) — awaiting owner review.**
> The homepage shell and design system are built and run locally. There is no catalogue,
> cart, checkout, admin dashboard or database connection yet. Each arrives in its own
> approved phase.

## Run locally

Requires **Node 22 LTS** (the system Node 18 is end-of-life and not supported).

```bash
export PATH="$HOME/.local/node22/bin:$PATH"
npm install
cp .env.example .env.local   # then fill in the public values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
npm run typecheck
npm run lint
```

`.env.local` is gitignored. Without `NEXT_PUBLIC_BUSINESS_WHATSAPP`, the interface hides the
WhatsApp call-to-action instead of showing a broken link.

## Repository layout

```
SALA/
├── PROJECT.md              project charter and non-negotiables
├── docs/                   architecture, schema, roadmap, approvals, logs
├── public/
│   ├── brand/              copies of the supplied logo files (never altered)
│   ├── products/
│   │   ├── original/       immutable source photographs (checksummed)
│   │   ├── processed/      non-destructive edited derivatives (owner-approved only)
│   │   └── thumbnails/     generated square thumbnails
│   ├── 3d/                 models / textures / animations
│   └── testimonials/       published, privacy-redacted testimonial images only
├── private/
│   ├── testimonials/original/   raw WhatsApp screenshots (PII — never served, gitignored)
│   └── ...                      owner-supplied reference screenshots (PII — gitignored)
├── scripts/                asset processing and maintenance scripts
├── src/
│   ├── app/                routes: home, /shop, /product/[slug]
│   ├── components/         layout, home, shop, ui, motion, three
│   └── lib/                site config, catalogue preview data
└── tests/                  automated tests
```

`docs/ASSET_MANIFEST.json` records the SHA-256 checksum, dimensions and size of every copied
asset so that processed images can be proven to derive from an unmodified original.

## Asset rules (summary)

- `public/products/original/**` is **read-only**. Never edit, crop, overwrite or delete.
- Allowed edits: exposure, white balance, contrast, noise, mild sharpening, background
  replacement, shadows, cropping, thumbnails, compression.
- Forbidden: changing shape, proportions, caps, packaging, labels, printed text, product or
  liquid colour; inventing text or claims; using a generated product as the real product.
- Raw testimonial screenshots contain phone numbers. They stay in `private/` and are never
  published unredacted.

## Documentation

- `docs/PHASE_0_DISCOVERY.md` — start here: findings, gaps, costs, open questions.
- `docs/PROJECT_ARCHITECTURE.md` — proposed stack and system design.
- `docs/DATABASE_SCHEMA.md` — tables, relationships, access rules.
- `docs/DEVELOPMENT_ROADMAP.md` — phases, acceptance criteria, estimates.
- `docs/APPROVAL_CHECKLIST.md` — what the owner is being asked to approve.

## Security

No secrets are committed. `.env.example` documents required variables with empty values.
`.env*` is gitignored. See `docs/PROJECT_ARCHITECTURE.md` § Security.
