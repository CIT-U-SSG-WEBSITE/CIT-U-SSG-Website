import { requireAdminUser } from "@/lib/admin-auth-server";

export const dynamic = "force-dynamic";

export default async function AdminResolutionsPage() {
  await requireAdminUser();

  return (
    <div className="flex flex-col gap-3 max-w-2xl">
      <h1 className="font-serif text-3xl font-bold text-dark-neutral">
        Resolutions Management
      </h1>
      <p className="text-sm text-dark-neutral/70">
        Resolution management tools will appear here. Use the Supabase dashboard or server-side admin actions to manage resolution records.
      </p>
    </div>
  );
}
