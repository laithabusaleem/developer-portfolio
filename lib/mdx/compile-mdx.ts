import readingTime from "reading-time";
import { extractToc, type TocItem } from "./extract-toc";

export function mdxMeta(source: string) {
  const content = String(source);
  const rt = readingTime(content);
  const toc = extractToc(content) as TocItem[];
  return {
    readingMinutes: Math.max(1, Math.ceil(rt.minutes || 0)),
    words: rt.words,
    toc,
  };
}
