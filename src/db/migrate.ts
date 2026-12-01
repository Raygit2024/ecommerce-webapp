/**
 * Applies pending migrations from ./drizzle over Neon's HTTPS endpoint.
 *
 * Used instead of `drizzle-kit migrate`, which connects over Postgres TCP
 * (port 5432) — often blocked on campus/corporate networks. Both record
 * applied migrations in the same `drizzle.__drizzle_migrations` table, so
 * they are interchangeable (`npm run db:migrate:tcp` runs drizzle-kit's).
 *
 * Caveat: the Neon HTTP driver has no transactions, so a migration that
 * fails part-way is not rolled back; fix the database by hand if that happens.
 */
import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";
import { migrate } from "drizzle-orm/neon-http/migrator";

async function main() {
  config({ path: [".env.local", ".env"], quiet: true });
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. Copy .env.example to .env.local.");

  const db = drizzle({ client: neon(url) });
  await migrate(db, { migrationsFolder: "./drizzle" });
  console.log("Migrations applied.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
