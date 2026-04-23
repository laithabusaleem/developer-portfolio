import type { TocItem } from "@/lib/mdx/extract-toc";
import { cn } from "@/lib/cn";

type Props = { items: TocItem[]; className?: string };

export function TableOfContents({ items, className }: Props) {
  if (items.length === 0) {
    return null;
  }
  return (
    <nav
      aria-label="On this page"
      className={cn(
        "rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 text-sm dark:border-zinc-800 dark:bg-zinc-900/50",
        className,
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
        On this page
      </p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className={cn(
              "text-zinc-700 dark:text-zinc-200",
              item.depth === 3 && "pl-3",
            )}
          >
            <a
              href={`#${item.id}`}
              className="hover:underline"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
