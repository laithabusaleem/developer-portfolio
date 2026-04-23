import type { MDXComponents } from "mdx/types";
import { cn } from "@/lib/cn";

export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1
      className={cn(
        "mt-8 scroll-m-20 text-3xl font-bold tracking-tight first:mt-0",
        props.className,
      )}
      {...props}
    />
  ),
  h2: (props) => (
    <h2
      className={cn(
        "mt-10 scroll-m-20 border-b border-zinc-200 pb-1 text-2xl font-semibold tracking-tight first:mt-0 dark:border-zinc-800",
        props.className,
      )}
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className={cn("mt-8 scroll-m-20 text-xl font-semibold", props.className)}
      {...props}
    />
  ),
  p: (props) => <p className="leading-7 [&:not(:first-child)]:mt-4" {...props} />,
  a: (props) => (
    <a
      className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-500 dark:text-zinc-100 dark:decoration-zinc-600"
      {...props}
    />
  ),
  ul: (props) => (
    <ul className="my-4 list-disc pl-6 marker:text-zinc-500" {...props} />
  ),
  ol: (props) => (
    <ol className="my-4 list-decimal pl-6 marker:text-zinc-500" {...props} />
  ),
  li: (props) => <li className="mt-1" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="mt-4 border-l-4 border-zinc-200 pl-4 text-zinc-600 italic dark:border-zinc-700 dark:text-zinc-300"
      {...props}
    />
  ),
  hr: (props) => (
    <hr className="my-8 border-zinc-200 dark:border-zinc-800" {...props} />
  ),
  table: (props) => (
    <div className="my-4 w-full overflow-x-auto">
      <table
        className="w-full min-w-full border border-zinc-200 text-left text-sm dark:border-zinc-800"
        {...props}
      />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-zinc-200 bg-zinc-50 px-3 py-2 font-medium dark:border-zinc-800 dark:bg-zinc-900"
      {...props}
    />
  ),
  td: (props) => (
    <td
      className="border-b border-zinc-200 px-3 py-2 dark:border-zinc-800"
      {...props}
    />
  ),
  strong: (props) => <strong className="font-semibold" {...props} />,
  code: (props) => {
    const { className, children, ...rest } = props;
    if (typeof className === "string" && className.includes("language-")) {
      return (
        <code className={className} {...rest}>
          {children}
        </code>
      );
    }
    return (
      <code
        className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
        {...rest}
      >
        {children}
      </code>
    );
  },
  pre: (props) => (
    <pre
      className="my-4 overflow-x-auto rounded-lg border border-zinc-200 p-4 text-sm dark:border-zinc-800"
      {...props}
    />
  ),
  img: (props) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="my-4 h-auto w-full max-w-3xl rounded-md border border-zinc-200 dark:border-zinc-800"
      alt=""
      loading="lazy"
      {...props}
    />
  ),
};
