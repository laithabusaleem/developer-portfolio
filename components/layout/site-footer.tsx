import Link from "next/link";
import { siteConfig } from "@/lib/env";

export function SiteFooter() {
  const y = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-10 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {y} {siteConfig.name}
        </p>
        <p className="flex gap-4">
          <Link className="hover:underline" href={siteConfig.links.github}>
            GitHub
          </Link>
          <Link
            className="hover:underline"
            href={`${siteConfig.url}/feed.xml`}
            prefetch={false}
          >
            RSS
          </Link>
        </p>
      </div>
    </footer>
  );
}
