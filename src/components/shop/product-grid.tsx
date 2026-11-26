import { ProductCard } from "@/components/home/product-card";
import type { CatalogueProduct } from "@/lib/catalogue";

export function ProductGrid({ products }: { products: CatalogueProduct[] }) {
  return (
    <div
      className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
      data-reveal-group
    >
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
