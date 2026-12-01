import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/catalog";

/**
 * Edge-to-edge product grid: 2 / 3 / 4 columns separated by hairlines
 * (gap-px over the line colour). ProductCard's default `sizes` matches it.
 */
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-px border-y border-line bg-line md:grid-cols-3 xl:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
