"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export function PostViewClient({ slug }: { slug: string }) {
  const sent = useRef(false);
  const router = useRouter();
  useEffect(() => {
    if (sent.current) {
      return;
    }
    sent.current = true;
    void (async () => {
      await fetch(`/api/posts/${encodeURIComponent(slug)}/view`, {
        method: "POST",
        keepalive: true,
      });
      router.refresh();
    })();
  }, [slug, router]);
  return null;
}
