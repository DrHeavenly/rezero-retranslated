import Link from "next/link";
import type { ChapterEntry } from "@/lib/chapters";
import { formatMinutes } from "@/lib/readingStats";
import { ReadMark } from "@/components/ReadingProgress";

function chapterNumber(entry: ChapterEntry): string {
  const suffix = entry.slug.match(/\d+([a-z])$/i)?.[1].toUpperCase() ?? "";
  return `${entry.number}${suffix}`;
}

function ChapterRow({ entry }: { entry: ChapterEntry }) {
  const href = `/arc/${entry.arcSlug}/${entry.slug}`;
  const interlude = entry.kind === "interlude";
  return (
    <li>
      <Link className="toc-row" href={href}>
        <span className="toc-num">{interlude ? "" : chapterNumber(entry)}</span>
        <span className="toc-titles">
          <span className="toc-title">{interlude ? `${entry.kindLabel}: ` : ""}{entry.title}</span>
          {entry.titleJa && <span className="toc-ja" lang="ja">{entry.titleJa}</span>}
        </span>
        <span className="toc-side"><ReadMark href={href} /><span>{formatMinutes(entry.wordCount)}</span></span>
      </Link>
    </li>
  );
}

/** An arc's chapters, in reading order, with parallel B chapters set apart. */
export default function ChapterToc({ entries }: { entries: ChapterEntry[] }) {
  const groups: { isB: boolean; entries: ChapterEntry[] }[] = [];
  for (const entry of entries) {
    const isB = entry.kind === "chapter" && /b$/i.test(entry.slug);
    const previous = groups.at(-1);
    if (previous?.isB === isB) previous.entries.push(entry);
    else groups.push({ isB, entries: [entry] });
  }

  return (
    <ol className="toc">
      {groups.map((group) => {
        const first = group.entries[0];
        if (!group.isB) return group.entries.map((entry) => <ChapterRow key={entry.slug} entry={entry} />);
        const last = group.entries[group.entries.length - 1];
        const labelId = `b-chapters-${first.arcSlug}-${first.slug}`;
        return (
          <li key={first.slug} className="toc-branch">
            <div className="toc-branch-head">
              <h3 id={labelId}>B chapters <span>{chapterNumber(first)}{first !== last ? `–${chapterNumber(last)}` : ""}</span></h3>
              <p>Parallel perspectives from elsewhere in the story, in the original publication order.</p>
            </div>
            <ol aria-labelledby={labelId}>
              {group.entries.map((entry) => <ChapterRow key={entry.slug} entry={entry} />)}
            </ol>
          </li>
        );
      })}
    </ol>
  );
}
