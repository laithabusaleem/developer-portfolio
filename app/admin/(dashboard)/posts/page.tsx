import type { Metadata } from "next";
import Link from "next/link";
import { listAllPosts } from "@/lib/db/posts";
import { hasDatabase } from "@/lib/db/client";

export const metadata: Metadata = {
  title: "Posts",
  robots: { index: false, follow: false },
};

export const revalidate = 0;

export default async function AdminPostsPage() {
  const db = hasDatabase();
  const posts = db ? await listAllPosts() : [];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Posts</h1>
        <Link
          href="/admin/posts/new"
          className="rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          New post
        </Link>
      </div>
      {!db && (
        <p className="text-sm text-amber-700 dark:text-amber-300">
          Database is not connected.
        </p>
      )}
      <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {posts.map((p) => (
          <li key={p.id} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium">{p.title}</p>
              <p className="text-sm text-zinc-500">/{p.slug}</p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span
                className={
                  p.published
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-zinc-500"
                }
              >
                {p.published ? "Published" : "Draft"}
              </span>
              <Link
                href={`/admin/posts/${p.id}/edit`}
                className="text-zinc-800 underline dark:text-zinc-200"
              >
                Edit
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
