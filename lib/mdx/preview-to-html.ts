import "server-only";

import { evaluate } from "@mdx-js/mdx";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import * as runtime from "react/jsx-runtime";
import { mdxRemoteOptions } from "./mdx-options";
import { mdxComponents } from "./mdx-components";

/**
 * Renders MDX to an HTML string for the admin preview panel.
 */
export async function mdxToPreviewHtml(mdx: string) {
  const opts = mdxRemoteOptions.mdxOptions;
  const { default: Mdx } = await evaluate(mdx, {
    ...runtime,
    format: "mdx",
    remarkPlugins: opts?.remarkPlugins,
    rehypePlugins: opts?.rehypePlugins,
  } as Parameters<typeof evaluate>[1]);
  return renderToString(
    createElement(Mdx, { components: mdxComponents }),
  );
}
