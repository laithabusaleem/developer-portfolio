import type { Metadata } from "next";
import { PostEditor } from "@/components/admin/post-editor";

export const metadata: Metadata = {
  title: "New post",
  robots: { index: false, follow: false },
};

export default function NewPostPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">New post</h1>
      <PostEditor mode="create" />
    </div>
  );
}
