import type { User } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { isAdminUser } from "@/lib/admin-auth";

/**
 * Server-only Data Access Layer guard for /admin routes.
 * Validates the Supabase session server-side and redirects unauthorized callers to /admin/login.
 */
export async function requireAdminUser(): Promise<User> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !isAdminUser(user)) {
    redirect("/admin/login");
  }

  return user;
}
