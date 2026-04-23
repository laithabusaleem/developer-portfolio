import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProjects } from "@/lib/projects";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected work with stack, links, and screenshots.",
  openGraph: {
    title: `Projects — ${siteConfig.name}`,
    description: "Selected work with stack, links, and screenshots.",
    url: `${siteConfig.url}/projects`,
  },
  twitter: {
    title: `Projects — ${siteConfig.name}`,
    description: "Selected work with stack, links, and screenshots.",
  },
};

export default function ProjectsPage() {
  const projects = getProjects();
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Projects
        </h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-300">
          A few things I have shipped or maintain. Replace the JSON in{" "}
          <code className="rounded bg-zinc-100 px-1 py-0.5 text-sm dark:bg-zinc-900">
            data/projects.json
          </code>{" "}
          with your own work and add PNG or WebP screenshots under{" "}
          <code className="rounded bg-zinc-100 px-1 py-0.5 text-sm dark:bg-zinc-900">
            public/projects
          </code>
          .
        </p>
      </header>
      <ul className="space-y-12">
        {projects.map((p) => (
          <li
            key={p.slug}
            className="grid gap-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                {p.name}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-300">{p.description}</p>
              <div className="flex flex-wrap gap-3 text-sm">
                <Link
                  href={p.github}
                  className="font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-100"
                  rel="noreferrer"
                  target="_blank"
                >
                  GitHub
                </Link>
                <Link
                  href={p.live}
                  className="font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-100"
                  rel="noreferrer"
                  target="_blank"
                >
                  Live site
                </Link>
              </div>
            </div>
            <div className="space-y-3">
              {p.screenshots.map((src) => (
                <div
                  key={src}
                  className="relative aspect-[1200/630] w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800"
                >
                  <Image
                    src={src}
                    alt={`${p.name} screenshot`}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 400px, 100vw"
                    priority={false}
                  />
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
