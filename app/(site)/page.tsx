import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/env";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Home",
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} — Home`,
    description: siteConfig.description,
    url: `${siteConfig.url}/`,
  },
  twitter: {
    title: `${siteConfig.name} — Home`,
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
          Developer portfolio
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          Building fast, accessible products on the web.
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-300">
          {siteConfig.description}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/projects"
            className={cn(
              "inline-flex items-center justify-center rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white",
              "shadow-sm transition hover:bg-zinc-800",
              "dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white",
            )}
          >
            View projects
          </Link>
          <Link
            href="/blog"
            className={cn(
              "inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium",
              "text-zinc-800 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50",
              "dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900",
            )}
          >
            Read the blog
          </Link>
        </div>
      </section>
      <section className="grid gap-6 sm:grid-cols-3">
        {[
          { k: "Stack", v: "Next.js · TypeScript · MDX" },
          { k: "Focus", v: "Performance, accessibility, DX" },
          { k: "Open", v: "Writing & OSS on GitHub" },
        ].map((item) => (
          <div
            key={item.k}
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
          >
            <p className="text-xs font-medium uppercase text-zinc-500">
              {item.k}
            </p>
            <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">
              {item.v}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
