import type { Photo } from "@/lib/images";

/**
 * Client-safe product types and helpers. Product data itself comes from the
 * database via src/lib/products.ts — never import "@/db" here, because
 * Client Components import this module.
 */

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: { slug: string; name: string };
  priceCents: number;
  color: string | null;
  badge: string | null;
  image: Photo;
  /** CSS object-position for the zoomed detail crop on the product page. */
  detailFocus: string | null;
  description: string;
  details: string[];
  stockQuantity: number;
};

// ---- Stock ------------------------------------------------------------------

export const LOW_STOCK_THRESHOLD = 3;

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export function stockStatus(quantity: number): StockStatus {
  if (quantity <= 0) return "out_of_stock";
  if (quantity <= LOW_STOCK_THRESHOLD) return "low_stock";
  return "in_stock";
}

// ---- Formatting ---------------------------------------------------------------

const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatPrice(cents: number) {
  return priceFormat.format(cents / 100);
}

export function productHref(product: Pick<Product, "slug">) {
  return `/products/${product.slug}`;
}
