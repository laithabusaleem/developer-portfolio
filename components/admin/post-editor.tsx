"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";

const Editor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="h-[420px] rounded-lg border border-zinc-200 dark:border-zinc-800" />
  ),
});

type Props = {
  mode: "create" | "edit";
  postId?: string;
  initial?: {
    title: string;
    slug: string;
    description: string;
    mdx: string;
    published: boolean;
  };
};

const defaultMdx = `## First section

This is a **sample** post. You can use MDX, code blocks, and GFM.

\`\`\`ts
export function greet(name: string) {
  return \`Hello, \${name}\`
}
\`\`\`

### Subheading

- Item one
- Item two
`;

export function PostEditor({ mode, postId, initial }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [mdx, setMdx] = useState(initial?.mdx || defaultMdx);
  const [published, setPublished] = useState(initial?.published || false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [preview, setPreview] = useState<string | null>(null);
  const [prevErr, setPrevErr] = useState("");

  async function save() {
    setSaving(true);
    setErr("");
    const path =
      mode === "create" ? "/api/admin/posts" : `/api/admin/posts/${postId}`;
    const method = mode === "create" ? "POST" : "PUT";
    const res = await fetch(path, {
      method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        title,
        slug,
        description,
        mdx,
        published,
      }),
    });
    const j = (await res.json().catch(() => ({}))) as { error?: unknown; post?: { id: string } };
    if (!res.ok) {
      setSaving(false);
      setErr(typeof j.error === "string" ? j.error : "Save failed");
      return;
    }
    if (j.post?.id) {
      router.push("/admin/posts");
      router.refresh();
    }
  }

  async function runPreview() {
    setPrevErr("");
    setPreview(null);
    const res = await fetch("/api/admin/preview", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mdx }),
    });
    const j = (await res.json().catch(() => ({}))) as {
      html?: string | null;
      error?: string;
    };
    if (!res.ok) {
      setPrevErr(j.error || "Preview failed");
      return;
    }
    if (j.html) {
      setPreview(j.html);
      setTab("preview");
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-xs font-medium text-zinc-500">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-500">Slug (url)</label>
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="my-post"
            className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-medium text-zinc-500">Description</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
          />
        </div>
        <div className="sm:col-span-2 flex items-center gap-2">
          <input
            id="pub"
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
          />
          <label htmlFor="pub" className="text-sm text-zinc-700 dark:text-zinc-200">
            Published
          </label>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-zinc-200 p-0.5 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => setTab("write")}
            className={cn(
              "rounded-md px-3 py-1 text-xs",
              tab === "write" ? "bg-zinc-100 dark:bg-zinc-900" : "text-zinc-500",
            )}
          >
            MDX
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("preview");
              if (!preview) {
                void runPreview();
              }
            }}
            className={cn(
              "rounded-md px-3 py-1 text-xs",
              tab === "preview" ? "bg-zinc-100 dark:bg-zinc-900" : "text-zinc-500",
            )}
          >
            Preview
          </button>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void runPreview()}
            className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium dark:border-zinc-800"
          >
            Refresh preview
          </button>
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="rounded-lg bg-zinc-900 px-4 py-1.5 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
      {err && (
        <p className="text-sm text-red-600 dark:text-red-400">{err}</p>
      )}
      {tab === "write" ? (
        <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
          <Editor
            height="420px"
            defaultLanguage="markdown"
            theme="vs-dark"
            value={mdx}
            onChange={(v) => setMdx(v || "")}
            options={{ minimap: { enabled: false }, fontSize: 14, wordWrap: "on" }}
          />
        </div>
      ) : (
        <div className="min-h-[420px] rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
          {prevErr && (
            <p className="text-sm text-red-600 dark:text-red-400">{prevErr}</p>
          )}
          {preview && (
            <div
              className="prose prose-sm prose-zinc max-w-none dark:prose-invert"
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{ __html: preview }}
            />
          )}
          {!preview && !prevErr && (
            <p className="text-sm text-zinc-500">Generate preview to see output.</p>
          )}
        </div>
      )}
    </div>
  );
}
