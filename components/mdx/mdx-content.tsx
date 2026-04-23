import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxRemoteOptions } from "@/lib/mdx/mdx-options";
import { mdxComponents } from "@/lib/mdx/mdx-components";

type Props = { source: string };

export function MdxContent({ source }: Props) {
  return (
    <MDXRemote
      source={source}
      options={mdxRemoteOptions}
      components={mdxComponents}
    />
  );
}
