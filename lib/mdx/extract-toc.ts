import GithubSlugger from "github-slugger";

export type TocItem = { id: string; text: string; depth: 2 | 3 };

/**
 * Fast heading extract for # / ## / ### outside fenced code blocks.
 */
export function extractToc(mdx: string): TocItem[] {
  const lines = mdx.split(/\r?\n/);
  const slugger = new GithubSlugger();
  const toc: TocItem[] = [];
  let inFence = false;
  const fence = /^(`{3,}|~{3,})/;

  for (const line of lines) {
    const fenceStart = line.match(fence);
    if (fenceStart) {
      inFence = !inFence;
      continue;
    }
    if (inFence) {
      continue;
    }
    const m = /^(##|###)\s+(.+?)\s*$/.exec(line.trim());
    if (!m) {
      continue;
    }
    const depth = m[1] === "##" ? 2 : 3;
    const text = m[2].replace(/\s+#+\s*$/, "").trim();
    if (!text) {
      continue;
    }
    if (text.startsWith("```") || text.startsWith("~")) {
      continue;
    }
    const id = slugger.slug(text);
    toc.push({ id, text, depth: depth as 2 | 3 });
  }
  return toc;
}
