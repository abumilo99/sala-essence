import Image from "next/image";
import Link from "next/link";
import {
  formatNaira,
  isSoldOut,
  priceLabel,
  stockLabel,
  type ProductStock,
} from "@/lib/catalogue";
import { cn } from "@/lib/cn";

export type ProductCardData = {
  slug: string;
  name: string;
  size?: string;
  note: string;
  priceNaira: number;
  priceSource?: "owner_list" | "reference";
  ownership: "own_brand" | "resale";
  manufacturer?: string;
  image: string;
  imageAlt: string;
  position?: string;
  stock?: ProductStock;
};

export function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <article
      data-reveal
      className="group flex overflow-hidden rounded-2xl border border-line bg-white/70 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-[border-color,box-shadow] duration-300 hover:border-black/20 hover:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.18)]"
    >
      <Link
        href={`/product/${product.slug}`}
        className="flex w-full flex-col focus-visible:outline-2"
        aria-label={`View ${product.name}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(min-width: 1024px) 23vw, (min-width: 640px) 30vw, 46vw"
            className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
            style={product.position ? { objectPosition: product.position } : undefined}
          />
          <span className="absolute left-2 top-2 rounded-full bg-cream/95 px-2.5 py-1 text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-black">
            {product.ownership === "own_brand" ? "Own line" : "Curated resale"}
          </span>
          {stockLabel(product) ? (
            <span
              className={cn(
                "absolute right-2 top-2 rounded-full px-2.5 py-1 text-[0.5625rem] font-semibold uppercase tracking-[0.14em]",
                isSoldOut(product) ? "bg-black text-cream" : "bg-brand text-black",
              )}
            >
              {stockLabel(product)}
            </span>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col px-3 pb-3 pt-2.5">
          {product.ownership === "resale" && product.manufacturer ? (
            <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.16em] text-muted">
              {product.manufacturer}
            </p>
          ) : null}
          <h3 className="mt-0.5 font-display text-[0.9375rem] leading-tight group-hover:underline group-hover:underline-offset-4 sm:text-base">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-1 text-[0.6875rem] leading-snug text-muted">{product.note}</p>

          <div className="mt-auto flex items-end justify-between gap-2 pt-3">
            <div>
              <p className="text-sm font-semibold leading-none">{formatNaira(product.priceNaira)}</p>
              <p className="mt-1 text-[0.5rem] uppercase leading-none tracking-[0.1em] text-muted sm:text-[0.5625rem]">
                {priceLabel(product)}
              </p>
            </div>
            {product.size ? (
              <p className="shrink-0 text-[0.5625rem] font-semibold uppercase tracking-[0.1em] text-muted">
                {product.size}
              </p>
            ) : null}
          </div>
        </div>
      </Link>
    </article>
  );
}

export function CollectionTile({
  index,
  title,
  copy,
  href,
  image,
  imageAlt,
  tone,
  label,
  imagePosition,
}: {
  index: string;
  title: string;
  copy: string;
  href?: string;
  image?: string;
  imageAlt?: string;
  tone: "dark" | "brand" | "sand";
  label?: string;
  imagePosition?: string;
}) {
  const body = (
    <>
      {image ? (
        <Image
          src={image}
          alt={imageAlt ?? ""}
          fill
          sizes="(min-width: 1024px) 33vw, 90vw"
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
        />
      ) : null}
      <div
        className={cn(
          "absolute inset-0",
          image
            ? "bg-gradient-to-t from-black/90 via-black/45 to-black/5"
            : tone === "brand"
              ? "bg-brand"
              : "bg-sand",
        )}
        aria-hidden="true"
      />
      <div
        className={cn(
          "relative flex h-full flex-col justify-between p-6 md:p-7",
          image || tone === "dark" ? "text-cream" : "text-black",
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <span className={image ? "eyebrow text-brand" : "eyebrow opacity-70"}>{index}</span>
          {label ? (
            <span
              className={cn(
                "rounded-sm px-2 py-1 text-[0.5625rem] font-semibold uppercase tracking-[0.14em]",
                image ? "bg-black/45 text-cream" : "bg-black/10 text-black/70",
              )}
            >
              {label}
            </span>
          ) : null}
        </div>
        <div>
          <h3 className="font-display text-3xl leading-none md:text-[2rem]">{title}</h3>
          <p className={cn("mt-3 max-w-[22ch] text-sm leading-relaxed", image ? "text-cream/75" : "text-black/65")}>
            {copy}
          </p>
          <span className="mt-5 inline-flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.18em]">
            {href ? "View the range" : "View collection"}
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </>
  );

  return href ? (
    <Link
      href={href}
      data-reveal
      className="group relative block aspect-[4/5] overflow-hidden rounded-2xl focus-visible:outline-2"
    >
      {body}
    </Link>
  ) : (
    <div data-reveal className="group relative block aspect-[4/5] overflow-hidden rounded-2xl">
      {body}
    </div>
  );
}
