import type { Metadata } from "next";
import Link from "next/link";
import { listPublishedPosts } from "@/lib/db/posts";
import { siteConfig } from "@/lib/env";
import { hasDatabase } from "@/lib/db/client";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on shipping software, the web, and the tools I use.",
  openGraph: {
    title: `Blog — ${siteConfig.name}`,
    description: "Notes on shipping software, the web, and the tools I use.",
    url: `${siteConfig.url}/blog`,
  },
  twitter: {
    title: `Blog — ${siteConfig.name}`,
    description: "Notes on shipping software, the web, and the tools I use.",
  },
};

export const revalidate = 60;

export default async function BlogIndexPage() {
  const db = hasDatabase();
  const posts = db ? await listPublishedPosts() : [];
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Blog
        </h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-300">
          Long-form writing about building on the web. Posts are stored in
          Postgres and rendered with MDX.
        </p>
      </header>
      {!db && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          Connect <code>DATABASE_URL</code> and run the SQL in{" "}
          <code>lib/db/migrations.sql</code> to show posts. Use the admin panel
          to publish.
        </p>
      )}
      {posts.length === 0 && db && (
        <p className="text-zinc-600 dark:text-zinc-300">
          No published posts yet. Add one in the admin.
        </p>
      )}
      <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {posts.map((p) => (
          <li key={p.id} className="py-6">
            <Link
              href={`/blog/${p.slug}`}
              className="group block space-y-1"
            >
              <h2 className="text-lg font-semibold text-zinc-900 group-hover:underline dark:text-zinc-50">
                {p.title}
              </h2>
              {p.description && (
                <p className="text-sm text-zinc-600 dark:text-zinc-300">
                  {p.description}
                </p>
              )}
              <p className="text-xs text-zinc-500">
                Updated{" "}
                {new Date(p.updated_at).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
