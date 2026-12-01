# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Stack

Next.js 16 differs from older versions: read the relevant guide in `node_modules/next/dist/docs/` (`01-app/`, `03-architecture/`, …) before writing Next.js code. `next.config.ts` enables `cacheComponents` and `partialPrefetching`, so caching/dynamic-rendering rules follow the Cache Components model, not the old `fetch`/`revalidate` defaults. Tailwind runs through the `@tailwindcss/turbopack` loader configured in `next.config.ts` (no PostCSS config).

## Commands

Database / auth (drizzle-kit and the Better Auth CLI run outside Next.js; `drizzle.config.ts` loads `.env.local` then `.env` itself):

```bash
npm run auth:generate   # generate Better Auth tables into src/db/schema/auth.ts
npm run db:generate     # SQL migrations -> ./drizzle
npm run db:migrate      # apply migrations over Neon HTTPS (src/db/migrate.ts) — port 5432 is blocked on some networks
npm run db:migrate:tcp  # same via drizzle-kit over Postgres TCP; both share drizzle.__drizzle_migrations
npm run db:seed         # idempotent upsert of sample categories/products (tsx src/db/seed.ts)
npm run db:push         # push schema directly (prototyping only)
npm run db:studio
```

## Setup

`cp .env.example .env.local` and fill in `DATABASE_URL` (a real Neon connection string), `BETTER_AUTH_SECRET` (≥ 32 chars, `npx auth secret`), `BETTER_AUTH_URL`; then `npm run db:migrate && npm run db:seed`. **`next build` queries the database** (product pages and the homepage are prerendered from it), so the DB must be reachable, migrated and seeded at build time. These env vars are validated with zod in `src/env.ts` at import time; the app throws on startup if any are invalid. `src/env.ts` is server-only — never import it (or `@/db`, `@/lib/auth`) from Client Components.

## Architecture

- **DB** (`src/db/index.ts`): Drizzle over the Neon HTTP driver (`drizzle-orm/neon-http`), with `casing: "snake_case"` — write camelCase TS column names; they map to snake_case in SQL. The same casing is set in `drizzle.config.ts`; keep them in sync. The HTTP driver has no interactive transactions.
- **Schema** (`src/db/schema/`): every table file must be re-exported from the `index.ts` barrel — both drizzle-kit and the Better Auth adapter read the schema from there. `catalog.ts` defines `categories` → many `products` (FK `category_id`, `ON DELETE RESTRICT`); stock is `products.stock_quantity` (no variants/sizes yet); money is integer `price_cents`. Migrations are generated into `./drizzle` and committed — change schema → `db:generate` → review SQL → `db:migrate`.
- **Auth** (`src/lib/auth.ts`): Better Auth server instance using the Drizzle adapter (`provider: "pg"`, `camelCase: false`). No sign-in methods are enabled yet. Mounted at `/api/auth/[...all]` via `toNextJsHandler`. The `nextCookies()` plugin must stay last in `plugins` so server actions can set cookies. Browser side uses `authClient` from `src/lib/auth-client.ts`.
- **Storefront data** — three modules with distinct roles:
  - `src/lib/products.ts`: server-only DB queries. Every function is `"use cache"` + `cacheLife("minutes")` + `cacheTag("products")` (required for prerendering under Cache Components; DB edits show within ~1 min). After writes, call `updateTag("products")` (Server Action) or `revalidateTag("products", "max")`. Returns the `Product` view model, not raw rows.
  - `src/lib/catalog.ts`: client-safe `Product` type and helpers (`stockStatus`, `formatPrice(cents)`, `productHref`). Client Components import it, so it must never import `@/db`.
  - `src/lib/content.ts`: homepage editorial copy/imagery (stays in code).
  - Seed data lives in `src/db/seed-data.ts`. Photos come from Unsplash via `unsplash()` in `src/lib/images.ts`. `next/image` uses a global custom loader (`src/lib/image-loader.ts`, `images.loaderFile`) that asks Unsplash's imgix CDN for the exact width — Next's server-side optimizer is not used (it timed out fetching large originals). A new image host needs a branch in that loader; other srcs are passed through unresized.
- **Product pages** (`src/app/products/[slug]/page.tsx`): slugs from the DB prerendered via `generateStaticParams`; `ensureStatic = "navigation"` is what makes `notFound()` return a real 404 status for unknown slugs under Cache Components (without it the fallback shell streams a 200).
- **Bag**: `BagProvider` (root layout) is an in-memory client context only — resets on reload; no server cart yet.
