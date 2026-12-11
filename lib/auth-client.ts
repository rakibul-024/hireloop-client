import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { auth } from "./auth";

/**
 * Single browser client (same-origin by default, so no NEXT_PUBLIC_ url is
 * needed). Every helper below shares this one instance — creating a second
 * `createAuthClient()` would give you a client with a different config.
 *
 * `inferAdditionalFields<typeof auth>()` copies the server's
 * `user.additionalFields` (i.e. `role`) into the client types, so
 * `signUp.email({ ..., role })` type-checks and `session.user.role` is typed.
 */
export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>()],
});

export const { signIn, signUp, signOut, useSession } = authClient;
