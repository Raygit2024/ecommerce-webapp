import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

import { db } from "@/db";
import * as schema from "@/db/schema";
import { env } from "@/env";

/**
 * Better Auth server instance.
 *
 * Minimal wiring only: no sign-in methods are enabled yet. When adding them
 * (e.g. `emailAndPassword`, `socialProviders`), run `npm run auth:generate`
 * to produce the matching Drizzle tables, then `npm run db:generate`.
 */
export const auth = betterAuth({
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
    camelCase: false,
  }),
  // Must stay last: lets server actions set auth cookies.
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
