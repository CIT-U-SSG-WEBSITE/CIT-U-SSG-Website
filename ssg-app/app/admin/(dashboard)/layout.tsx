import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { logoutAdmin } from "@/app/admin/actions/auth";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { isAdminUser } from "@/lib/admin-auth";
import {
  Users,
  FileText,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

const navLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/officers", label: "Officers", icon: Users },
  { href: "/admin/resolutions", label: "Resolutions", icon: FileText },
];

export default async function AdminDashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!isAdminUser(user)) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* ── Sidebar ── */}
      <aside className="w-56 shrink-0 bg-maroon text-near-white flex flex-col py-8 px-4 gap-8">
        {/* Brand */}
        <div className="flex items-center gap-3 px-2">
          <Image
            src="/icon_logo.png"
            alt="SSG logo"
            width={32}
            height={32}
            className="h-8 w-auto"
            style={{ width: "auto" }}
          />
          <span className="font-serif text-sm font-bold leading-tight">
            SSG Admin
          </span>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col gap-1 flex-1">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-near-white/80 hover:bg-white/10 hover:text-near-white transition"
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <form action={logoutAdmin}>
          <button
            type="submit"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-near-white/60 hover:bg-white/10 hover:text-near-white transition w-full cursor-pointer"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </form>
      </aside>

      {/* ── Main content ── */}
      <main className="flex-1 overflow-auto p-8 lg:p-12">
        {children}
      </main>
    </div>
  );
}
