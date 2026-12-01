<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- Everything below is project-owned. `next dev` only rewrites the block above and keeps this part. -->

# Project guide

A luxury-fashion storefront (placeholder brand "Maison", `SITE_NAME` in `src/lib/site.ts`), built as a learning project. Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Drizzle ORM on Neon Postgres, Better Auth.

## Stack gotchas

- `next.config.ts` enables `cacheComponents` and `partialPrefetching`, so caching and dynamic rendering follow the Cache Components model, not the old `fetch`/`revalidate` defaults.
- Tailwind runs through the `@tailwindcss/turbopack` loader in `next.config.ts`. There is no PostCSS config.
- The package manager is **npm** (`package-lock.json`). Don't use pnpm or yarn.

## Commands

The standard scripts are `dev`, `build`, `start`, `lint` and `typecheck`. Before calling work done, run `npm run typecheck && npm run lint && npm run build`.

Database and auth (drizzle-kit and the Better Auth CLI run outside Next.js; `drizzle.config.ts` loads `.env.local` then `.env` itself):

```bash
npm run auth:generate   # generate Better Auth tables into src/db/schema/auth.ts
npm run db:generate     # SQL migrations -> ./drizzle
npm run db:migrate      # apply migrations over Neon HTTPS (src/db/migrate.ts) — port 5432 is blocked on some networks
npm run db:migrate:tcp  # same via drizzle-kit over Postgres TCP; both share drizzle.__drizzle_migrations
npm run db:seed         # idempotent upsert of sample categories/products (tsx src/db/seed.ts)
npm run db:push         # push schema directly (prototyping only)
npm run db:studio
```

## Setup and secrets

- Copy `.env.example` to `.env.local` (or `.env`) and fill in:
  - `DATABASE_URL`: a real Neon connection string.
  - `BETTER_AUTH_SECRET`: at least 32 characters (`npx auth secret`).
  - `BETTER_AUTH_URL`
- Then run `npm run db:migrate && npm run db:seed`.
- **`next build` queries the database.** The homepage, `/new-arrivals` and product pages are prerendered from it, so the DB must be reachable, migrated and seeded at build time.
- The env vars are validated with zod in `src/env.ts` at import time, and the app throws on startup if any are invalid.
- `src/env.ts` is server-only. Never import it, `@/db` or `@/lib/auth` from Client Components.
- **Never read, print or commit `.env` files.** They hold the live database credentials and are gitignored (`.env*`, except `.env.example`). Never put real values in `.env.example`.

## Architecture

- **DB** (`src/db/index.ts`):
  - Drizzle over the Neon HTTP driver (`drizzle-orm/neon-http`) with `casing: "snake_case"`. Write camelCase TS column names; they map to snake_case in SQL.
  - `drizzle.config.ts` sets the same casing; keep the two in sync.
  - The HTTP driver has no interactive transactions.
- **Schema** (`src/db/schema/`):
  - Every table file must be re-exported from the `index.ts` barrel. Both drizzle-kit and the Better Auth adapter read the schema from there.
  - `catalog.ts` defines `categories` → many `products` (FK `category_id`, `ON DELETE RESTRICT`).
  - Stock is `products.stock_quantity` (no variants or sizes yet). Money is integer `price_cents`.
  - Migrations are generated into `./drizzle` and committed. Workflow: change the schema → `db:generate` → review the SQL → `db:migrate`.
- **Auth** (`src/lib/auth.ts`):
  - A Better Auth server instance using the Drizzle adapter (`provider: "pg"`, `camelCase: false`). No sign-in methods are enabled yet.
  - Mounted at `/api/auth/[...all]` via `toNextJsHandler`.
  - The `nextCookies()` plugin must stay last in `plugins` so server actions can set cookies.
  - The browser side uses `authClient` from `src/lib/auth-client.ts`.
- **Storefront data**: three modules with distinct roles.
  - `src/lib/products.ts`: server-only DB queries (`getProductBySlug`, `getAllProductSlugs`, `getNewArrivals`, `getProductsInCategories`, `getRelatedProducts`).
    - Every function is `"use cache"` + `cacheLife("minutes")` + `cacheTag("products")`. This is required for prerendering under Cache Components, and it means DB edits show within about a minute.
    - After writes, call `updateTag("products")` (Server Action) or `revalidateTag("products", "max")`.
    - Functions return the `Product` view model, not raw rows. Add new queries here in the same shape instead of querying the DB from pages.
  - `src/lib/catalog.ts`: the client-safe `Product` type and helpers (`stockStatus`, `formatPrice(cents)`, `productHref`). Client Components import it, so it must never import `@/db`.
  - `src/lib/content.ts`: homepage editorial copy and imagery (stays in code).
- **Seed data and images:**
  - Seed data lives in `src/db/seed-data.ts`.
  - Photos come from Unsplash via `unsplash()` in `src/lib/images.ts`.
  - `next/image` uses a global custom loader (`src/lib/image-loader.ts`, `images.loaderFile`) that asks Unsplash's imgix CDN for the exact width. Next's server-side optimizer is not used because it timed out fetching large originals.
  - A new image host needs a branch in that loader; other srcs are passed through unresized.
- **Bag**: `BagProvider` (root layout) is an in-memory client context only. It resets on reload, and there is no server cart yet.

## Routes

| Route | Notes |
|---|---|
| `/` (`src/app/page.tsx`) | Editorial homepage. The "New In" grid shows `getNewArrivals(8)`. |
| `/new-arrivals` | The 24 newest products, newest first (`created_at desc, id asc`), in `ProductGrid`, with an empty state. |
| `/products/[slug]` | Slugs from the DB, prerendered via `generateStaticParams`. `ensureStatic = "navigation"` is what makes `notFound()` return a real 404 for unknown slugs under Cache Components (without it the fallback shell streams a 200). |
| `/api/auth/[...all]` | Better Auth. |

Navigation links live in `primaryNav` / `footerNav` in `src/lib/site.ts`.

## UI conventions

Reuse the existing pieces before creating new ones:

- **Components** (`src/components/`):
  - `ProductCard`: the product tile.
  - `ProductGrid`: the 2/3/4-column hairline grid. `ProductCard`'s default `sizes` matches it.
  - `ProductRail` + `RailItem` + `RAIL_SIZES`: the swipe carousel.
  - `ProductGallery`, `PurchasePanel`, `StockIndicator`, `SiteHeader`, `SiteFooter` and the icons in `icons.tsx`.
- **Design tokens** (`src/app/globals.css`):
  - Colours: `ink`, `paper`, `muted`, `line`, `surface`, `surface-deep`. The status colours (`success`, `warning`, `danger`) are only for stock and form feedback, never decoration.
  - Easing: `ease-luxe`.
  - Utilities: `gutter`, `section-y`, `eyebrow`, `display`, `no-scrollbar`.
  - Classes: `.btn` + `btn-primary` / `btn-secondary` / `btn-inverse`, and `.link-underline`.
- **Look and feel:** a monochrome UI where the imagery carries the colour. Grids are edge-to-edge with `gap-px` hairlines over `bg-line`.
- **Section header pattern:** a `p.eyebrow.text-muted` above a `display` heading, centred.
- **Breadcrumb pattern:** an `ol.eyebrow.text-muted` with `/` separators (see the product page and `/new-arrivals`).
- **Responsive:** mobile-first, with Tailwind `md:` (768px) and `xl:` (1280px) as the main breakpoints. Buttons are full-width on phones (`w-full sm:w-auto`).

## Verifying UI changes

- Run `npm run build && npx next start -p 3100`, then check pages with `curl` (status codes, `<title>`, number of `<article>` cards).
- For screenshots, headless Edge works (`msedge --headless=new --screenshot`). Its viewport is never narrower than about 496px on Windows, though. To check a true phone width, load the page inside a `<iframe style="width:390px">` on a local HTML file and screenshot that.
- Stop the server afterwards.

## Git and GitHub

- `origin` is https://github.com/Raygit2024/ecommerce-webapp; work goes on `main`.
- Commit or push only when asked, and never force-push.
- Before committing, check that `git status` shows no `.env`, `node_modules/` or `.next/`.
