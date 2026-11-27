import { ProductCard } from "@/components/home/product-card";
import type { CatalogueProduct } from "@/lib/catalogue";

export function ProductGrid({ products }: { products: CatalogueProduct[] }) {
  return (
    <div
      className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5"
      data-reveal-group
    >
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
