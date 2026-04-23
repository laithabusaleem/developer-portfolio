import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";
import { mdxToPreviewHtml } from "@/lib/mdx/preview-to-html";
import { verifyMdx } from "@/lib/mdx/verify-mdx";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { mdx } = (await req.json().catch(() => ({}))) as { mdx?: string };
  if (typeof mdx !== "string") {
    return NextResponse.json({ error: "mdx is required" }, { status: 400 });
  }
  const v = await verifyMdx(mdx);
  if (!v.ok) {
    return NextResponse.json({ error: v.error, html: null }, { status: 400 });
  }
  try {
    const html = await mdxToPreviewHtml(mdx);
    return NextResponse.json({ ok: true, html });
  } catch (e) {
    return NextResponse.json(
      {
        error: e instanceof Error ? e.message : "Preview render failed",
        html: null,
      },
      { status: 500 },
    );
  }
}
