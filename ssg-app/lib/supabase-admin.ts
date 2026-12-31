// lib/supabase-admin.ts
// Admin Supabase client — uses the service role key to bypass Row Level Security (RLS).
// SERVER-SIDE ONLY. Never import this in client components or expose to the browser.

import { createClient } from "@supabase/supabase-js";

if (typeof window !== "undefined") {
  throw new Error("supabaseAdmin must only be used on the server.");
}

export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);
