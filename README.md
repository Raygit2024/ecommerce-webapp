# E-commerce Website

An ecommerce-webapp built using claude code to understand modern software product development and flow.

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Better Auth · Drizzle ORM · Neon Postgres

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values (a real Neon DATABASE_URL)
npm run db:migrate           # create the tables
npm run db:seed              # load sample categories and products (safe to re-run)
npm run dev
```

Open http://localhost:3000. Products, categories and stock are read from the database; `npm run build` also needs the database, because pages are prerendered from it.

## Environment variables

| Variable             | Description                                          |
| -------------------- | ---------------------------------------------------- |
| `DATABASE_URL`       | Neon Postgres connection string                      |
| `BETTER_AUTH_SECRET` | Random secret, ≥ 32 chars (`npx auth secret`)        |
| `BETTER_AUTH_URL`    | Public base URL of the app, e.g. `http://localhost:3000` |

Variables are validated at startup in `src/env.ts`.

## Project structure

```
drizzle.config.ts          drizzle-kit config (reads .env.local)
drizzle/                   generated SQL migrations (committed)
src/
  env.ts                   server env validation (zod)
  db/
    index.ts               Drizzle client (Neon HTTP driver)
    schema/index.ts        schema barrel — add tables here
    schema/catalog.ts      categories + products (stock_quantity on products)
    seed.ts, seed-data.ts  sample data loader (npm run db:seed)
  lib/
    products.ts            cached server-side product queries
    catalog.ts             client-safe Product type, stock + price helpers
    content.ts             homepage editorial copy and imagery
    auth.ts                Better Auth server instance
    auth-client.ts         Better Auth React client
  app/
    page.tsx               homepage
    products/[slug]/       product details page
    api/auth/[...all]/     Better Auth route handler
```

## Scripts

| Script                  | Does                                                      |
| ----------------------- | --------------------------------------------------------- |
| `npm run dev`           | Start the dev server                                      |
| `npm run build`         | Production build                                          |
| `npm run lint`          | ESLint                                                    |
| `npm run typecheck`     | TypeScript check                                          |
| `npm run auth:generate` | Generate Better Auth tables into `src/db/schema/auth.ts`  |
| `npm run db:generate`   | Generate SQL migrations from the schema                   |
| `npm run db:migrate`    | Apply migrations over Neon's HTTPS endpoint               |
| `npm run db:migrate:tcp`| Same, via drizzle-kit over Postgres TCP (port 5432)       |
| `npm run db:seed`       | Upsert sample categories and products (idempotent)        |
| `npm run db:push`       | Push schema directly (prototyping only)                   |
| `npm run db:studio`     | Open Drizzle Studio                                       |

## Adding auth tables (when you're ready)

1. Enable a sign-in method in `src/lib/auth.ts` (e.g. `emailAndPassword: { enabled: true }`).
2. `npm run auth:generate`, then add `export * from "./auth";` to `src/db/schema/index.ts`.
3. `npm run db:generate && npm run db:migrate`.
