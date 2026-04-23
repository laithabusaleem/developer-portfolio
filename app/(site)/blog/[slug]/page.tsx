import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MdxContent } from "@/components/mdx/mdx-content";
import { PostViewClient } from "@/components/blog/post-view.client";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { BlogPostJsonLd } from "@/components/seo/json-ld";
import { getPostBySlug, getViewCount } from "@/lib/db/posts";
import { mdxMeta } from "@/lib/mdx/compile-mdx";
import { siteConfig } from "@/lib/env";

type Props = { params: { slug: string } };

export const revalidate = 60;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) {
    return { title: "Post" };
  }
  const path = `/blog/${post.slug}`;
  const desc = post.description || siteConfig.description;
  return {
    title: post.title,
    description: desc,
    openGraph: {
      title: post.title,
      description: desc,
      url: `${siteConfig.url}${path}`,
      type: "article",
      publishedTime: new Date(post.created_at).toISOString(),
      modifiedTime: new Date(post.updated_at).toISOString(),
    },
    twitter: {
      title: post.title,
      description: desc,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPostBySlug(params.slug);
  if (!post) {
    notFound();
  }
  const { readingMinutes, toc } = mdxMeta(post.mdx_content);
  const viewCount = await getViewCount(post.slug);
  const path = `/blog/${post.slug}`;

  return (
    <>
      <BlogPostJsonLd
        path={path}
        title={post.title}
        description={post.description || post.title}
        published={new Date(post.created_at)}
        modified={new Date(post.updated_at)}
      />
      <PostViewClient slug={post.slug} />
      <article className="max-w-3xl">
        <header className="mb-8 space-y-2">
          <p className="text-sm text-zinc-500">Blog</p>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {post.title}
          </h1>
          <p className="text-sm text-zinc-500">
            {readingMinutes} min read · {viewCount} views · Updated{" "}
            {new Date(post.updated_at).toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </header>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_220px]">
          <div className="prose prose-zinc max-w-none dark:prose-invert prose-pre:p-0 prose-pre:bg-transparent">
            <MdxContent source={post.mdx_content} />
          </div>
          <div className="lg:pt-0">
            <div className="lg:sticky lg:top-24">
              <TableOfContents items={toc} />
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
