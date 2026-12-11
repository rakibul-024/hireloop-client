/**
 * Single source of truth for account roles (client + server safe, no imports
 * from server-only modules so components can use it freely).
 */
export const ROLES = ["job-seeker", "recruiter", "admin"] as const;

export type Role = (typeof ROLES)[number];

/**
 * Roles a visitor can pick on the sign-up form. `admin` is intentionally
 * missing — the sign-up API rejects it (see `lib/auth.ts`), so admin accounts
 * must be created directly in the database.
 */
export const SIGN_UP_ROLES = ["job-seeker", "recruiter"] as const;

export type SignUpRole = (typeof SIGN_UP_ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  "job-seeker": "Job Seeker",
  recruiter: "Recruiter",
  admin: "Admin",
};

export const ROLE_BLURBS: Record<SignUpRole, string> = {
  "job-seeker": "Find your next opportunity",
  recruiter: "Hire top talent",
};

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}
