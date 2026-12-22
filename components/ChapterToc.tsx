import type { ChapterEntry } from "@/lib/chapters";
import { formatMinutes } from "@/lib/readingStats";
import IntentLink from "@/components/IntentLink";
import { ReadMark } from "@/components/ReadingProgress";

export const tocAnchor = (entry: ChapterEntry) => `toc-${entry.slug}`;

function chapterNumber(entry: ChapterEntry): string {
  const suffix = entry.slug.match(/\d+([a-z])$/i)?.[1].toUpperCase() ?? "";
  return `${entry.number}${suffix}`;
}

/** The first row of each ten (1, 11, 21, …), where the list takes a breath. */
export function tenths(entries: ChapterEntry[]): ChapterEntry[] {
  return entries.filter((entry) => entry.kind === "chapter" && entry.number % 10 === 1 && !/b$/i.test(entry.slug));
}

function ChapterRow({ entry, tenth }: { entry: ChapterEntry; tenth: boolean }) {
  const href = `/arc/${entry.arcSlug}/${entry.slug}`;
  const interlude = entry.kind === "interlude";
  return (
    <li id={tocAnchor(entry)} data-tenth={tenth ? "" : undefined}>
      <IntentLink className="toc-row" href={href}>
        <span className="toc-num">{interlude ? "" : chapterNumber(entry)}</span>
        <span className="toc-title">{interlude ? `${entry.kindLabel}: ` : ""}{entry.title}</span>
        <span className="toc-side"><ReadMark href={href} /><span>{formatMinutes(entry.wordCount)}</span></span>
      </IntentLink>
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
  const starts = new Set(tenths(entries));
  const rows = (list: ChapterEntry[]) => list.map((entry) => <ChapterRow key={entry.slug} entry={entry} tenth={starts.has(entry)} />);

  return (
    <ol className="toc">
      {groups.map((group) => {
        const first = group.entries[0];
        if (!group.isB) return rows(group.entries);
        const labelId = `b-chapters-${first.arcSlug}-${first.slug}`;
        return (
          <li key={first.slug} className="toc-branch">
            <h3 id={labelId}>B chapters</h3>
            <ol aria-labelledby={labelId}>{rows(group.entries)}</ol>
          </li>
        );
      })}
    </ol>
  );
}
