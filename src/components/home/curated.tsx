import { ProductCard } from "@/components/home/product-card";
import type { CatalogueProduct } from "@/lib/catalogue";
import { loadShopProducts } from "@/lib/catalogue-source";

export async function Curated() {
  const catalogue = await loadShopProducts();
  const perfumeSelection = catalogue.filter((product) => product.category === "perfume");
  const skincareSelection = [
    "estelin-turmeric-vitamin-c-cream",
    "estelin-ceramide-centella-toner",
    "estelin-retinol-fullerene-serum",
    "advanced-korean-skin-body-wash",
    "face-facts-oil-control-cleanser",
  ]
    .map((slug) => catalogue.find((product) => product.slug === slug))
    .filter((product): product is CatalogueProduct => Boolean(product));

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
            {perfumeSelection.length} shown
          </span>
        </div>
        <div
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5"
          data-reveal-group
        >
          {perfumeSelection.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <div className="mt-16 flex items-center justify-between gap-4 border-t border-line pt-6">
          <h3 className="font-display text-2xl">Skincare selection</h3>
          <span className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted">
            {skincareSelection.length} shown
          </span>
        </div>
        <div
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5"
          data-reveal-group
        >
          {skincareSelection.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <div data-reveal className="mt-12 rounded-2xl border border-line bg-sand/50 p-5">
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
