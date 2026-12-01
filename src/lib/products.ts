import { asc, desc, eq, inArray, ne, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/db";
import { categories, products } from "@/db/schema";
import type { Product } from "@/lib/catalog";

/**
 * Server-only product queries. Each is cached ("use cache") so pages can be
 * prerendered; the "minutes" profile means stock edited directly in the DB
 * shows up within about a minute. Call updateTag("products") (Server Action)
 * or revalidateTag("products", "max") (Route Handler) after writes.
 */
export const PRODUCTS_TAG = "products";

function selectProducts() {
  return db
    .select({
      id: products.id,
      slug: products.slug,
      name: products.name,
      priceCents: products.priceCents,
      color: products.color,
      badge: products.badge,
      imageUrl: products.imageUrl,
      imageAlt: products.imageAlt,
      detailFocus: products.detailFocus,
      description: products.description,
      details: products.details,
      stockQuantity: products.stockQuantity,
      categorySlug: categories.slug,
      categoryName: categories.name,
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .$dynamic();
}

type Row = Awaited<ReturnType<typeof selectProducts>>[number];

function toProduct({ imageUrl, imageAlt, categorySlug, categoryName, ...rest }: Row): Product {
  return {
    ...rest,
    image: { src: imageUrl, alt: imageAlt },
    category: { slug: categorySlug, name: categoryName },
  };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_TAG);

  const [row] = await selectProducts().where(eq(products.slug, slug)).limit(1);
  return row ? toProduct(row) : null;
}

export async function getAllProductSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_TAG);

  const rows = await db.select({ slug: products.slug }).from(products).orderBy(asc(products.id));
  return rows.map((r) => r.slug);
}

/** Newest first; insertion order breaks ties (rows seeded together). */
export async function getNewArrivals(limit = 8): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_TAG);

  const rows = await selectProducts()
    .orderBy(desc(products.createdAt), asc(products.id))
    .limit(limit);
  return rows.map(toProduct);
}

export async function getProductsInCategories(categorySlugs: string[], limit = 24): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_TAG);

  const rows = await selectProducts()
    .where(inArray(categories.slug, categorySlugs))
    .orderBy(asc(products.id))
    .limit(limit);
  return rows.map(toProduct);
}

/** Same category first, then the rest of the catalogue; excludes the product itself. */
export async function getRelatedProducts(slug: string, categorySlug: string, limit = 8): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PRODUCTS_TAG);

  const rows = await selectProducts()
    .where(ne(products.slug, slug))
    .orderBy(sql`case when ${categories.slug} = ${categorySlug} then 0 else 1 end`, asc(products.id))
    .limit(limit);
  return rows.map(toProduct);
}
