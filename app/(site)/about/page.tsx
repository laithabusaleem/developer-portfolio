import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name}: background, experience, and what I build.`,
  openGraph: {
    title: `About — ${siteConfig.name}`,
    description: `About ${siteConfig.name} and the work I share.`,
    url: `${siteConfig.url}/about`,
  },
  twitter: {
    title: `About — ${siteConfig.name}`,
    description: `About ${siteConfig.name} and the work I share.`,
  },
};

export default function AboutPage() {
  return (
    <article className="prose prose-zinc max-w-3xl dark:prose-invert">
      <h1>About</h1>
      <p>
        I am {siteConfig.name}, a full-stack developer focused on shipping
        high-quality user interfaces backed by clear architecture and
        performant runtimes. This site is built with{" "}
        <strong>Next.js 14</strong> and a small Postgres-backed blog CMS to
        keep long-form content fast and versionable.
      </p>
      <h2>What I care about</h2>
      <ul>
        <li>Great Core Web Vitals and predictable UX</li>
        <li>Accessible, semantic HTML and resilient components</li>
        <li>Developer experience that makes iteration safe and fast</li>
      </ul>
      <h2>Contact</h2>
      <p>
        The fastest way to reach me is the{" "}
        <Link
          href="/contact"
          className="not-prose text-zinc-900 underline dark:text-zinc-100"
        >
          contact form
        </Link>
        . I also post updates on the blog and on GitHub.
      </p>
    </article>
  );
}
