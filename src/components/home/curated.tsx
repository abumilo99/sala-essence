import Image from "next/image";
import Link from "next/link";
import {
  formatNaira,
  priceLabel,
  products,
  type CatalogueProduct,
} from "@/lib/catalogue";

const previewPerfumes = products.filter((product) => product.category === "perfume");
const skincareSelection = [
  "estelin-turmeric-vitamin-c-cream",
  "estelin-ceramide-centella-toner",
  "estelin-retinol-fullerene-serum",
  "advanced-korean-skin-body-wash",
  "face-facts-oil-control-cleanser",
]
  .map((slug) => products.find((product) => product.slug === slug))
  .filter((product): product is CatalogueProduct => Boolean(product));

function PreviewCard({ product }: { product: CatalogueProduct }) {
  const body = (
    <>
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 80vw"
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
          style={product.position ? { objectPosition: product.position } : undefined}
        />
        <span className="absolute left-3 top-3 rounded-sm bg-cream/95 px-2 py-1 text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-black">
          {product.sample ? "Sample" : "Curated resale"}
        </span>
      </div>

      <div className="mt-4">
        {product.manufacturer ? (
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
            {product.manufacturer}
          </p>
        ) : null}
        <h3 className="mt-1 font-display text-lg leading-tight">{product.name}</h3>
        <p className="mt-1 text-xs text-muted">{product.note}</p>
        <p className="mt-3 flex items-baseline gap-2 text-sm font-semibold">
          {formatNaira(product.priceNaira)}
          <span className="text-[0.5625rem] font-normal uppercase tracking-[0.14em] text-muted">
            {priceLabel(product)}
          </span>
        </p>
        {product.sample ? (
          <p className="mt-1 text-[0.625rem] text-muted">Placeholder image — not real stock</p>
        ) : null}
      </div>
    </>
  );

  return (
    <article data-reveal className="group">
      {product.sample ? (
        <div>{body}</div>
      ) : (
        <Link
          href={`/product/${product.slug}`}
          className="block focus-visible:outline-2"
          aria-label={`View ${product.name}`}
        >
          {body}
        </Link>
      )}
    </article>
  );
}

export function Curated() {
  return (
    <section id="curated" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-sala">
        <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-muted">Curated selections</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.05] md:text-5xl">
              Perfume and skincare, sourced with care
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            These are resale products from external brands, not made by SÀLÀ ESSENCE. Original
            brands and packaging are always preserved.
          </p>
        </div>

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-6">
          <h3 className="font-display text-2xl">Perfume selection</h3>
          <span className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted">
            {previewPerfumes.length} shown
          </span>
        </div>
        <div className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
          {previewPerfumes.map((product) => (
            <PreviewCard key={product.slug} product={product} />
          ))}
        </div>

        <div className="mt-16 flex items-center justify-between gap-4 border-t border-line pt-6">
          <h3 className="font-display text-2xl">Skincare selection</h3>
          <span className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted">
            {skincareSelection.length} shown
          </span>
        </div>
        <div className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-5" data-reveal-group>
          {skincareSelection.map((product) => (
            <PreviewCard key={product.slug} product={product} />
          ))}
        </div>

        <div data-reveal className="mt-12 rounded-sm border border-line bg-sand/50 p-5">
          <p className="text-xs leading-relaxed text-muted">
            <strong className="font-semibold text-black">Reference prices.</strong> Perfume and
            skincare prices are researched from Nigerian retail listings, not confirmed by the
            owner. Stock, the final price and delivery are confirmed on WhatsApp before payment.
            Skincare is resale stock; original brands and packaging are preserved.
          </p>
        </div>
      </div>
    </section>
  );
}
