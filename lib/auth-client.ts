import { createAuthClient } from "better-auth/react";

/**
 * Single browser client (same-origin by default, so no NEXT_PUBLIC_ url is
 * needed). Every helper below shares this one instance — creating a second
 * `createAuthClient()` would give you a client with a different config.
 */
export const authClient = createAuthClient();

export const { signIn, signUp, signOut, useSession } = authClient;
