# SÀLÀ ESSENCE — Design System

**Version:** 1.0 · **Phase:** 1 · **Status:** awaiting owner review
Implemented in `src/app/globals.css`; visual reference at `/design-system`.

---

## 1. Identity rules

- The supplied logo artwork is never redrawn, recoloured, stretched or cropped into the mark.
- Three approved source files are used as supplied:
  - `public/brand/sala-logo-black.jpg` (black on white) — header, footer (on yellow), print.
  - `public/brand/sala-logo-yellow.jpg` (black on brand yellow) — hero panel, social.
  - the "transparent" file is defective and is **not** used.
- Clear space around the mark: at least the width of the "S" on every side.
- Minimum digital size: 40 px height for the full lock-up; below that, the mark alone.
- Never place the black logo on black, or the yellow artwork on a different yellow.
- No glow, bevel, outline or gradient is applied to the logo.
- No secondary wordmark competes with it. Text in the interface uses the type system below.

Brand yellow is sampled from the owner's artwork: **`#FFDE59`**.

---

## 2. Colour

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#000000` | Headlines, footer, dark sections, primary buttons |
| `--color-ink-soft` | `#171512` | Rare elevation on black surfaces |
| `--color-cream` | `#FBF7EF` | Page background, text on black |
| `--color-sand` | `#EFE6D6` | Image backdrops, neutral panels |
| `--color-brand` | `#FFDE59` | Accent surfaces, highlights, focus emphasis |
| `--color-brand-deep` | `#F0C93C` | Hover/detail only |
| `--color-muted` | `#6B6257` | Secondary text on cream (≈5.4:1) |
| `--color-line` | `#E2D8C6` | Hairlines, dividers, card borders |

Rules:

- Body text is black on cream or cream on black. **Yellow is never small text on white.**
- Yellow panels always carry black text.
- No gradients other than the scrim over photography.
- Maximum three colours per section: ink, cream, one accent.

---

## 3. Typography

| Role | Family | Usage |
|---|---|---|
| Display | **Instrument Serif** 400 (roman/italic) | Hero, section headings, product names |
| Body | **Manrope** 300–700 | Paragraphs, labels, buttons, UI |

Scale (fluid via Tailwind utilities):

| Level | Size | Line height | Notes |
|---|---|---|---|
| Hero | 44 → 72 px | 1.02 | One idea per line |
| H2 | 36 → 48 px | 1.05 | Section titles |
| H3 | 20 → 24 px | 1.2 | Cards, subsections |
| Body | 15 px | 1.7 | Max 68 characters per line |
| Small | 13 px | 1.6 | Secondary detail |
| Eyebrow | 11 px | 1.4 | Uppercase, 0.22 em tracking |

Editorial rules: sentence case for headings; no all-caps sentences; italics only for a single
emphasised phrase; no text shadows.

---

## 4. Spacing, radius, elevation

- Base unit 4 px. Section rhythm 80 px mobile / 112 px desktop.
- Container 1280 px max; gutters 20 / 32 / 40 px at sm / md / xl.
- Radii: 2 px controls, 4 px cards and panels, 16 px reserved for future modals.
- Shadows are used only for floating panels (`--shadow-lift`, `--shadow-panel`); no glow.
- Hairlines are 1 px `--color-line`; on dark surfaces, `cream/15`.

---

## 5. Components (Phase 1)

| Component | File | Notes |
|---|---|---|
| Button / ButtonLink | `src/components/ui/button.tsx` | `primary`, `outline`, `light`; 36/48 px heights |
| Header | `src/components/layout/header.tsx` | Sticky, mobile disclosure, no fake cart |
| Footer | `src/components/layout/footer.tsx` | Contact links, locations, preview notice |
| Hero | `src/components/home/hero.tsx` | Dark stage, yellow logo panel |
| Collection tile | `src/components/home/product-card.tsx` | Image or typographic variant |
| Product card | `src/components/home/product-card.tsx` | 4:5 image, name, size, price placeholder |
| Sections | `src/components/home/sections.tsx` | Collections, featured, highlights, story, delivery, contact |

Explicitly **not** built yet: cart, search, filters, product pages, checkout, admin. They appear
in later phases, so no dead controls are shown.

---

## 6. Accessibility baseline

- Skip link to `#main`; one `h1` per page; ordered headings.
- Focus ring: 2 px black, 3 px offset, never removed.
- Mobile menu exposes `aria-expanded` / `aria-controls` and closes on `Escape`.
- Interactive targets ≥ 36 px, 48 px for primary actions.
- Contrast: cream on black ≈ 19:1; muted on cream ≈ 5.4:1; black on yellow ≈ 15:1.
- Images carry descriptive alt text from the actual product; decorative layers are `aria-hidden`.
- `prefers-reduced-motion` disables smooth scrolling and transitions.
- Page is fully usable with JavaScript disabled (no client-only rendering of content).

---

## 7. Motion

- Duration 200–400 ms for UI, up to 900 ms for image scale; ease-out-soft curve.
- Motion must communicate hierarchy, never delay reading.
- Hero entrance is CSS keyframes, so it starts at first paint and works without JavaScript;
  text is translated but never hidden, protecting LCP.
- Scroll reveals use IntersectionObserver plus CSS transitions. Content is visible in the HTML;
  the reveal state is only armed after hydration, so a failed script leaves the page readable.
- GSAP is desktop-only and loaded after the page is idle: logo light sweep and subtle parallax
  on the hero and story image. It is never part of the mobile first-load bundle.
- The ambient 3D halo (React Three Fiber) is desktop-only, abstract rings/particles, loaded
  after idle, paused when off-screen, capped at 1.5 DPR. A CSS poster is the always-present
  fallback; a WebGL failure is caught and leaves the page untouched.
- No fabricated product geometry, no parallax on mobile, no autoplay video.
- `prefers-reduced-motion: reduce` disables the halo, GSAP and reveal hiding; users see the
  final state immediately.

---

## 8. Breakpoints

| Name | Width | Behaviour |
|---|---|---|
| Base | 360–639 | Single column, 20 px gutter |
| sm | ≥ 640 | 2-column cards, inline CTAs |
| md | ≥ 768 | Desktop nav, 3-column highlights |
| lg | ≥ 1024 | Split hero, 4-column products |
| xl | ≥ 1280 | 40 px gutter, wider rhythm |

Tested captures exist at 390 and 1440 px for Phase 1.
