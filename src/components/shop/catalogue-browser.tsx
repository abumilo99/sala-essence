"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  categories,
  formatNaira,
  priceLabel,
  type CatalogueProduct,
  type CategorySlug,
} from "@/lib/catalogue";

type CategoryFilter = CategorySlug | "all";
type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured order" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A–Z" },
];

function ProductTile({ product }: { product: CatalogueProduct }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block focus-visible:outline-2"
      aria-label={`View ${product.name}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
          style={product.position ? { objectPosition: product.position } : undefined}
        />
        <span className="absolute left-3 top-3 rounded-sm bg-cream/95 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-black">
          {product.ownership === "own_brand" ? "Own brand" : "Curated resale"}
        </span>
      </div>
      <div className="mt-4">
        {product.manufacturer ? (
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
            {product.manufacturer}
          </p>
        ) : null}
        <h3 className="mt-1 font-display text-xl leading-tight group-hover:underline group-hover:underline-offset-4">
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-muted">
          {product.size ? `${product.size} · ` : ""}
          {product.note}
        </p>
        <p className="mt-3 flex items-baseline gap-2 text-sm font-semibold">
          {formatNaira(product.priceNaira)}
          <span className="text-[0.5625rem] font-normal uppercase tracking-[0.14em] text-muted">
            {priceLabel(product)}
          </span>
        </p>
      </div>
    </Link>
  );
}

export function CatalogueBrowser({
  products,
  initialCategory = "all",
}: {
  products: CatalogueProduct[];
  initialCategory?: CategoryFilter;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [sort, setSort] = useState<SortKey>("featured");

  const counts = useMemo(() => {
    const base: Record<CategoryFilter, number> = {
      all: products.length,
      "hair-care": 0,
      perfume: 0,
      skincare: 0,
    };
    products.forEach((product) => {
      base[product.category] += 1;
    });
    return base;
  }, [products]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const haystack = `${product.name} ${product.manufacturer ?? ""} ${product.note}`.toLowerCase();
      return matchesCategory && (!needle || haystack.includes(needle));
    });

    return [...list].sort((a, b) => {
      if (sort === "price-asc") return a.priceNaira - b.priceNaira;
      if (sort === "price-desc") return b.priceNaira - a.priceNaira;
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });
  }, [products, query, category, sort]);

  const categoryFilters: { value: CategoryFilter; label: string }[] = [
    { value: "all", label: "All" },
    ...categories.map((item) => ({ value: item.slug, label: item.label })),
  ];

  return (
    <div>
      <div className="mt-10 border-y border-line py-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categoryFilters.map((item) => {
              const active = category === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setCategory(item.value)}
                  aria-pressed={active}
                  className={
                    active
                      ? "rounded-sm bg-black px-3.5 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-cream"
                      : "rounded-sm border border-line px-3.5 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-black/65 transition-colors hover:border-black/40 hover:text-black"
                  }
                >
                  {item.label}
                  <span className={active ? "ml-2 text-brand" : "ml-2 text-muted"}>
                    {counts[item.value]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products"
                className="h-11 w-full rounded-sm border border-line bg-cream px-4 pr-10 text-sm outline-none transition-colors focus:border-black sm:w-64"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
              >
                ⌕
              </span>
            </label>
            <label className="flex items-center gap-2 text-xs text-muted">
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="h-11 rounded-sm border border-line bg-cream px-3 text-sm text-black outline-none transition-colors focus:border-black"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>

      <p className="mt-5 text-xs uppercase tracking-[0.14em] text-muted" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "product" : "products"}
      </p>

      {filtered.length ? (
        <div className="mt-6 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductTile key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-sm border border-line bg-white/40 p-8">
          <p className="font-display text-2xl">
            {category === "skincare" ? "Skincare is not open yet" : "No products match"}
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            {category === "skincare"
              ? "The skincare catalogue opens when real products and owner-approved photography are supplied. The sample images on the homepage are not stock and are not shown here."
              : "Try a different search or category."}
          </p>
          {category === "skincare" ? null : (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
              className="mt-5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4"
            >
              Clear filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
