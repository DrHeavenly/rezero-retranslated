import Link from "next/link";
import type { ChapterEntry } from "@/lib/chapters";
import { formatMinutes } from "@/lib/readingStats";
import { ReadMark } from "@/components/ReadingProgress";

/** An arc's chapters, in reading order, with the original title beside each. */
export default function ChapterToc({ entries }: { entries: ChapterEntry[] }) {
  return (
    <ol className="toc">
      {entries.map((entry) => {
        const href = `/arc/${entry.arcSlug}/${entry.slug}`;
        const interlude = entry.kind === "interlude";
        return (
          <li key={entry.slug}>
            <Link className="toc-row" href={href}>
              <span className="toc-num">{interlude ? "" : entry.number}</span>
              <span className="toc-titles">
                <span className="toc-title">{interlude ? `${entry.kindLabel}: ` : ""}{entry.title}</span>
                {entry.titleJa && <span className="toc-ja" lang="ja">{entry.titleJa}</span>}
              </span>
              <span className="toc-side"><ReadMark href={href} /><span>{formatMinutes(entry.wordCount)}</span></span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
