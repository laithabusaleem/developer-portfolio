import type { Metadata } from "next";
import Link from "next/link";
import { hasDatabase } from "@/lib/db/client";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminHomePage() {
  const db = hasDatabase();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Dashboard
      </h1>
      {!db && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          Set <code>DATABASE_URL</code> in Vercel and run{" "}
          <code>lib/db/migrations.sql</code> so posts can be stored.
        </p>
      )}
      <ul className="list-disc pl-5 text-sm text-zinc-600 dark:text-zinc-300">
        <li>
          <Link className="underline" href="/admin/posts">
            Manage posts
          </Link>{" "}
          — create, edit, and publish MDX.
        </li>
        <li>Preview compiles the same MDX stack as the public blog (Shiki, GFM)</li>
      </ul>
    </div>
  );
}
