import { createAuthClient } from "better-auth/react";

/**
 * Better Auth browser client. Uses the current origin + /api/auth by default.
 */
export const authClient = createAuthClient();
