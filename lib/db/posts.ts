import { getSql } from "./client";

export type PostRow = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  mdx_content: string;
  published: boolean;
  created_at: Date;
  updated_at: Date;
};

export async function listPublishedPosts() {
  const sql = getSql();
  if (!sql) {
    return [] as PostRow[];
  }
  return sql<PostRow[]>`
    SELECT * FROM posts
    WHERE published = true
    ORDER BY updated_at DESC
  `;
}

export async function listAllPosts() {
  const sql = getSql();
  if (!sql) {
    return [] as PostRow[];
  }
  return sql<PostRow[]>`
    SELECT * FROM posts
    ORDER BY updated_at DESC
  `;
}

export async function getPostBySlug(
  slug: string,
  opts?: { includeDrafts?: boolean },
) {
  const sql = getSql();
  if (!sql) {
    return null;
  }
  if (opts?.includeDrafts) {
    const [row] = await sql<PostRow[]>`
      SELECT * FROM posts WHERE slug = ${slug} LIMIT 1
    `;
    return row ?? null;
  }
  const [row] = await sql<PostRow[]>`
    SELECT * FROM posts WHERE slug = ${slug} AND published = true LIMIT 1
  `;
  return row ?? null;
}

export async function getPostById(id: string) {
  const sql = getSql();
  if (!sql) {
    return null;
  }
  const [row] = await sql<PostRow[]>`
    SELECT * FROM posts WHERE id = ${id}::uuid LIMIT 1
  `;
  return row ?? null;
}

export async function getViewCount(slug: string) {
  const sql = getSql();
  if (!sql) {
    return 0;
  }
  const [row] = await sql<{ count: string }[]>`
    SELECT count FROM post_view_counts WHERE slug = ${slug} LIMIT 1
  `;
  return row ? Number(row.count) : 0;
}

export async function incrementViewCount(slug: string) {
  const sql = getSql();
  if (!sql) {
    return 0;
  }
  const [row] = await sql<{ count: string }[]>`
    INSERT INTO post_view_counts (slug, count) VALUES (${slug}, 1)
    ON CONFLICT (slug) DO UPDATE SET count = post_view_counts.count + 1
    RETURNING count
  `;
  return row ? Number(row.count) : 0;
}

export async function createPost(data: {
  slug: string;
  title: string;
  description: string;
  mdxContent: string;
  published: boolean;
}) {
  const sql = getSql();
  if (!sql) {
    throw new Error("Database not configured");
  }
  const [row] = await sql<PostRow[]>`
    INSERT INTO posts (slug, title, description, mdx_content, published)
    VALUES (
      ${data.slug},
      ${data.title},
      ${data.description},
      ${data.mdxContent},
      ${data.published}
    )
    RETURNING *
  `;
  return row;
}

export async function updatePost(
  id: string,
  data: {
    slug: string;
    title: string;
    description: string;
    mdxContent: string;
    published: boolean;
  },
) {
  const sql = getSql();
  if (!sql) {
    throw new Error("Database not configured");
  }
  const [row] = await sql<PostRow[]>`
    UPDATE posts SET
      slug = ${data.slug},
      title = ${data.title},
      description = ${data.description},
      mdx_content = ${data.mdxContent},
      published = ${data.published},
      updated_at = now()
    WHERE id = ${id}::uuid
    RETURNING *
  `;
  return row;
}

export async function deletePost(id: string) {
  const sql = getSql();
  if (!sql) {
    throw new Error("Database not configured");
  }
  await sql`DELETE FROM posts WHERE id = ${id}::uuid`;
}
