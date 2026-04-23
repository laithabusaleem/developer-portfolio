import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { mdxRemoteOptions } from "./mdx-options";

export async function verifyMdx(
  mdx: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const opts = mdxRemoteOptions.mdxOptions;
    await evaluate(mdx, {
      ...runtime,
      format: "mdx",
      remarkPlugins: opts?.remarkPlugins,
      rehypePlugins: opts?.rehypePlugins,
    } as Parameters<typeof evaluate>[1]);
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : String(e),
    };
  }
}
