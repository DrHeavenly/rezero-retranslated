import Link from "next/link";
import type { ChapterEntry } from "@/lib/chapters";
import { formatMinutes } from "@/lib/readingStats";
import { ReadMark } from "@/components/ReadingProgress";

/** An arc's chapters as a printed contents page: folio, title, length. */
export default function ChapterToc({ entries }: { entries: ChapterEntry[] }) {
  return (
    <ol className="toc">
      {entries.map((entry, i) => {
        const href = `/arc/${entry.arcSlug}/${entry.slug}`;
        return (
          <li key={entry.slug}>
            <Link className="toc-row" href={href}>
              <span className="toc-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="toc-kind">{entry.kindLabel}<ReadMark href={href} /></span>
                <span className="toc-title">{entry.title}</span>
              </span>
              <span className="toc-time">{formatMinutes(entry.wordCount)}</span>
              <span className="toc-go arrow" aria-hidden="true">→</span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
