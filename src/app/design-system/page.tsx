import type { Metadata } from "next";
import { Button, ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const colours = [
  { name: "Ink", token: "--color-ink", hex: "#000000", className: "bg-ink text-cream" },
  { name: "Ink soft", token: "--color-ink-soft", hex: "#171512", className: "bg-[#171512] text-cream" },
  { name: "Cream", token: "--color-cream", hex: "#FBF7EF", className: "bg-cream text-black" },
  { name: "Sand", token: "--color-sand", hex: "#EFE6D6", className: "bg-sand text-black" },
  { name: "Brand yellow", token: "--color-brand", hex: "#FFDE59", className: "bg-brand text-black" },
  { name: "Muted text", token: "--color-muted", hex: "#6B6257", className: "bg-[#6B6257] text-cream" },
  { name: "Line", token: "--color-line", hex: "#E2D8C6", className: "bg-line text-black" },
];

export default function DesignSystemPage() {
  return (
    <div className="container-sala py-16 md:py-24">
      <p className="eyebrow text-muted">Internal reference</p>
      <h1 className="mt-4 font-display text-4xl md:text-6xl">Design system</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
        Phase 1 foundations: colour tokens, type scale and interface primitives. The logo and
        the yellow/black identity are fixed; everything else derives from them.
      </p>

      <section className="mt-16">
        <h2 className="font-display text-2xl">Colour</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {colours.map((colour) => (
            <div key={colour.token} className={`rounded-sm border border-line p-5 ${colour.className}`}>
              <p className="text-sm font-semibold">{colour.name}</p>
              <p className="mt-1 font-mono text-xs opacity-70">{colour.hex}</p>
              <p className="mt-4 font-mono text-[0.625rem] opacity-50">{colour.token}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Body copy is black on cream, or cream on black. Yellow is used for surfaces, accents
          and emphasis — never as small text on white.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl">Typography</h2>
        <div className="mt-6 space-y-6 border-t border-line pt-6">
          <div>
            <p className="eyebrow text-muted">Display · Instrument Serif</p>
            <p className="mt-2 font-display text-6xl leading-none">Beauty, considered.</p>
          </div>
          <div>
            <p className="eyebrow text-muted">Heading · Instrument Serif</p>
            <p className="mt-2 font-display text-3xl">Hair care for all hair types</p>
          </div>
          <div>
            <p className="eyebrow text-muted">Body · Manrope</p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed">
              SÀLÀ ESSENCE brings considered beauty essentials to your routine, with delivery
              across Nigeria and orders confirmed on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl">Buttons &amp; links</h2>
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-6">
          <Button>Primary action</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="light">Light on dark</Button>
          <ButtonLink href="#top">Link action</ButtonLink>
          <Button disabled>Disabled</Button>
        </div>
        <p className="mt-4 text-xs text-muted">
          Minimum target height 36 px (small) / 48 px (default). Focus ring is a 2 px black
          outline with 3 px offset.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl">Layout</h2>
        <div className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
          {["Container max 1280 px", "Gutter 20 / 32 / 40 px", "Section rhythm 80–112 px"].map((item) => (
            <p key={item} className="rounded-sm border border-line p-5 text-sm text-muted">{item}</p>
          ))}
        </div>
      </section>
    </div>
  );
}
