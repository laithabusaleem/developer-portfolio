import { NextResponse } from "next/server";
import { incrementViewCount } from "@/lib/db/posts";

type Ctx = { params: { slug: string } };

export async function POST(_req: Request, ctx: Ctx) {
  const slug = decodeURIComponent(ctx.params.slug);
  const count = await incrementViewCount(slug);
  return NextResponse.json({ count });
}
