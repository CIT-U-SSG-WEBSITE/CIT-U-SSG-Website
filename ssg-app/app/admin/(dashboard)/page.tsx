import Link from "next/link";
import { requireAdminUser } from "@/lib/admin-auth-server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { CURRENT_ADMINISTRATION } from "@/backend/repositories/officerRepo";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await requireAdminUser();
  const [officersRes, sessionsRes, resolutionsRes, eoRes] = await Promise.all([
    supabaseAdmin.from("officers").select("*", { count: "exact", head: true }).eq("administration", CURRENT_ADMINISTRATION),
    supabaseAdmin.from("session").select("*", { count: "exact", head: true }),
    supabaseAdmin.from("resolution").select("*", { count: "exact", head: true }),
    supabaseAdmin.from("executive_order").select("*", { count: "exact", head: true }),
  ]);

  const stats = [
    { label: "Officers", count: officersRes.count ?? 0, href: "/admin/officers" },
    { label: "Sessions", count: sessionsRes.count ?? 0, href: "/actions/sessions" },
    { label: "Resolutions", count: resolutionsRes.count ?? 0, href: "/admin/resolutions" },
    { label: "Executive Orders", count: eoRes.count ?? 0, href: "/actions/eo" },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-4xl">
      <div className="flex flex-col gap-1">
        <h1 className="font-serif text-3xl font-bold text-dark-neutral">
          Dashboard
        </h1>
        <p className="text-sm text-dark-neutral/70">
          Overview of CIT-U Supreme Student Government records.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-near-white rounded-2xl p-6 shadow-sm border border-light-neutral hover:shadow-md transition flex flex-col gap-2"
          >
            <span className="text-sm text-dark-neutral/70">{stat.label}</span>
            <span className="font-serif text-3xl font-bold text-maroon">
              {stat.count}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
