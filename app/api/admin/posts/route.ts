import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";
import { createPost } from "@/lib/db/posts";
import { z } from "zod";

const schema = z.object({
  slug: z
    .string()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/i),
  title: z.string().min(1).max(200),
  description: z.string().max(500).optional().default(""),
  mdx: z.string().min(1),
  published: z.boolean().optional().default(false),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ ok: true });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400 },
    );
  }
  const { slug, title, description, mdx, published } = parsed.data;
  try {
    const post = await createPost({
      slug,
      title,
      description,
      mdxContent: mdx,
      published,
    });
    return NextResponse.json({ post });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Create failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
