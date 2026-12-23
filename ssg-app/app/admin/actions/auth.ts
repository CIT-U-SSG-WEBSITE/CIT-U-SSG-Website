"use server";

import { createSupabaseServerClient } from "@/lib/supabase-server";
import { isAdminUser } from "@/lib/admin-auth";
import { redirect } from "next/navigation";

// ---------------------------------------------------------------------------
// loginAdmin — validates email/password against Supabase Auth & admin role
// ---------------------------------------------------------------------------
export async function loginAdmin(
  _prevState: { error?: string } | null,
  formData: FormData
): Promise<{ error: string }> {
  const email = (formData.get("email") as string | null)?.trim() || "";
  const password = (formData.get("password") as string | null) || "";

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: "Invalid email or password." };
  }

  if (!isAdminUser(data.user)) {
    await supabase.auth.signOut();
    return { error: "Account is not authorized for admin access." };
  }

  redirect("/admin");
}

// ---------------------------------------------------------------------------
// logoutAdmin — clears the Supabase session cookie
// ---------------------------------------------------------------------------
export async function logoutAdmin() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
