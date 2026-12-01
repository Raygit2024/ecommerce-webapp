/**
 * Idempotent seed: upserts categories and products by slug.
 * Run with `npm run db:seed` after `npm run db:migrate`.
 *
 * Uses its own client (not "@/db") so it only needs DATABASE_URL, not the
 * full app env. Each step runs as one db.batch(), which the Neon HTTP driver
 * executes atomically in a single transaction.
 */
import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";
import { count } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";

import * as schema from "./schema";
import { seedCategories, seedProducts } from "./seed-data";

const { categories, products } = schema;

async function main() {
  config({ path: [".env.local", ".env"], quiet: true });
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. Copy .env.example to .env.local.");

  const db = drizzle({ client: neon(url), schema, casing: "snake_case" });

  // 1. Categories
  const [firstCat, ...restCats] = seedCategories.map((c) =>
    db.insert(categories).values(c).onConflictDoUpdate({
      target: categories.slug,
      set: { name: c.name, sortOrder: c.sortOrder },
    }),
  );
  await db.batch([firstCat, ...restCats]);

  const categoryIds = new Map(
    (await db.select({ id: categories.id, slug: categories.slug }).from(categories)).map(
      (c) => [c.slug, c.id],
    ),
  );

  // 2. Products
  const [firstProd, ...restProds] = seedProducts.map(({ categorySlug, ...p }) => {
    const categoryId = categoryIds.get(categorySlug);
    if (categoryId === undefined) throw new Error(`Unknown category: ${categorySlug}`);
    const row = { ...p, categoryId };
    return db.insert(products).values(row).onConflictDoUpdate({
      target: products.slug,
      set: { ...row, updatedAt: new Date() },
    });
  });
  await db.batch([firstProd, ...restProds]);

  const [{ n: categoryCount }] = await db.select({ n: count() }).from(categories);
  const [{ n: productCount }] = await db.select({ n: count() }).from(products);
  console.log(`Seeded. Database now has ${categoryCount} categories and ${productCount} products.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
