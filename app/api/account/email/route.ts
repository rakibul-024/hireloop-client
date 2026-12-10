import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

/**
 * POST /api/account/email  { email: string }
 *
 * better-auth's built-in `/change-email` endpoint needs a working email
 * service (SMTP/Resend) to send the verification link, and this project
 * doesn't have one yet. So we update the user's email directly through
 * better-auth's own internal adapter — the session cookie is not cached
 * (cookieCache is only enabled for DB-less setups), so the new email is
 * visible on the very next request.
 *
 * TODO: switch to `authClient.changeEmail()` once an email provider is set up,
 * so changes require clicking a verification link.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session) {
    return NextResponse.json({ error: "You must be signed in." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }

  const context = await auth.$context;
  const existing = await context.internalAdapter.findUserByEmail(email);

  if (existing && String(existing.user.id) !== String(session.user.id)) {
    return NextResponse.json(
      { error: "That email address is already in use." },
      { status: 409 },
    );
  }

  await context.internalAdapter.updateUser(session.user.id, {
    email,
    // The new address was never verified.
    emailVerified: false,
  });

  return NextResponse.json({ ok: true, email });
}
