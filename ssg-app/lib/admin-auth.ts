import type { User } from "@supabase/supabase-js";

/**
 * Verifies whether a Supabase user is authorized to access /admin.
 * Requires either `app_metadata.role === "admin"` or a match in `ADMIN_EMAILS`.
 */
export function isAdminUser(user: User | null | undefined): boolean {
  if (!user) return false;

  if (user.app_metadata?.role === "admin") {
    return true;
  }

  const allowlist = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  if (allowlist.length > 0 && user.email) {
    return allowlist.includes(user.email.toLowerCase());
  }

  return false;
}
