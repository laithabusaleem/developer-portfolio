import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostEditor } from "@/components/admin/post-editor";
import { getPostById } from "@/lib/db/posts";

type Props = { params: { id: string } };

export const metadata: Metadata = {
  title: "Edit post",
  robots: { index: false, follow: false },
};

export const revalidate = 0;

export default async function EditPostPage({ params }: Props) {
  const post = await getPostById(params.id);
  if (!post) {
    notFound();
  }
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Edit post</h1>
      <PostEditor
        mode="edit"
        postId={post.id}
        initial={{
          title: post.title,
          slug: post.slug,
          description: post.description || "",
          mdx: post.mdx_content,
          published: post.published,
        }}
      />
    </div>
  );
}
