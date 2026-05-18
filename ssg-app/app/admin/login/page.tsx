"use client";

import { useActionState } from "react";
import { loginAdmin } from "@/app/admin/actions/auth";
import Image from "next/image";

export default function AdminLoginPage() {
  const [state, action, pending] = useActionState(loginAdmin, null);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-sm flex flex-col gap-8">
        {/* Logo + title */}
        <div className="flex flex-col items-center gap-3 text-center">
          <Image
            src="/icon_logo.png"
            alt="SSG logo"
            width={60}
            height={60}
            className="h-14 w-auto"
            style={{ width: "auto" }}
          />
          <div className="flex flex-col gap-1">
            <h1 className="font-serif text-2xl font-bold text-dark-neutral">
              SSG Admin Panel
            </h1>
            <p className="text-sm text-dark-neutral/60">
              CIT University Supreme Student Government
            </p>
          </div>
        </div>

        {/* Card */}
        <div className="bg-near-white rounded-3xl p-8 shadow-md flex flex-col gap-6">
          <form action={action} className="flex flex-col gap-4">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-sm font-medium text-dark-neutral"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                className="rounded-xl border border-light-neutral bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-maroon transition"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="password"
                className="text-sm font-medium text-dark-neutral"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="••••••••"
                className="rounded-xl border border-light-neutral bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-maroon transition"
              />
            </div>

            {/* Error message */}
            {state?.error && (
              <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-xl">
                {state.error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={pending}
              className="mt-2 w-full bg-maroon_gradient text-near-white font-medium py-2.5 rounded-xl transition hover:opacity-90 disabled:opacity-60 cursor-pointer"
            >
              {pending ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-dark-neutral/40">
          Access restricted to authorized SSG personnel only.
        </p>
      </div>
    </div>
  );
}
