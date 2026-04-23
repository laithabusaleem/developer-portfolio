import type { Metadata } from "next";
import Link from "next/link";
import { loginAction } from "@/app/admin/actions";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { getAdminSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const s = await getAdminSession();
  if (s.isAdmin) {
    redirect("/admin");
  }
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/" className="text-sm text-zinc-500 hover:underline">
          ← Back to site
        </Link>
        <ThemeToggle />
      </div>
    <div className="mx-auto flex min-h-[50vh] max-w-sm flex-col justify-center">
      <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
        Admin
      </h1>
      <p className="mt-2 text-sm text-zinc-500">
        Sign in to manage blog posts.
      </p>
      <form action={loginAction} className="mt-6 space-y-3">
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
          Password
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-lg bg-zinc-900 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          Sign in
        </button>
      </form>
    </div>
    </div>
  );
}
