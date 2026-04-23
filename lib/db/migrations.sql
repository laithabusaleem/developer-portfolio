-- Run against your Vercel Postgres, Neon, or local PostgreSQL
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT,
  mdx_content TEXT NOT NULL,
  published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS posts_published_idx ON posts (published, updated_at DESC);

CREATE TABLE IF NOT EXISTS post_view_counts (
  slug TEXT PRIMARY KEY,
  count BIGINT NOT NULL DEFAULT 0
);
