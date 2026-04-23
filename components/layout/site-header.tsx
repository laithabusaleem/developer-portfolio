import Link from "next/link";
import { siteConfig } from "@/lib/env";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/cn";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-white/80 backdrop-blur",
        "dark:border-zinc-800/80 dark:bg-zinc-950/80",
        className,
      )}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          {siteConfig.name}
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="md:hidden" aria-label="Menu">
          <details className="group relative text-right">
            <summary
              className="cursor-pointer list-none rounded-md border border-zinc-200 px-3 py-1.5 text-sm text-zinc-800 dark:border-zinc-800 dark:text-zinc-100"
            >
              Menu
            </summary>
            <div
              className="absolute right-0 top-full z-30 mt-2 w-40 rounded-md border border-zinc-200 bg-white p-1 shadow dark:border-zinc-800 dark:bg-zinc-950"
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-sm px-3 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
