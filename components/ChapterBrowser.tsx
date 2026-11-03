"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ChapterEntry } from "@/lib/chapters";
import { useProgress } from "@/lib/readingProgress";
import { formatMinutes } from "@/lib/readingStats";
import { ReadMark } from "@/components/ReadingProgress";
import { SpoilerToggle } from "@/components/Preferences";

export type TocItem = Pick<ChapterEntry, "arcSlug" | "slug" | "kind" | "number" | "kindLabel" | "title" | "titleJa" | "wordCount">;
const hrefFor = (item: TocItem) => `/arc/${item.arcSlug}/${item.slug}`;
const numberFor = (item: TocItem) => `${item.number}${item.slug.match(/\d([a-z])$/i)?.[1].toUpperCase() || ""}`;

export default function ChapterBrowser({ items }: { items: TocItem[] }) {
  const router = useRouter();
  const progress = useProgress();
  const [unread, setUnread] = useState(false);
  const [jump, setJump] = useState("");
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const groups = useMemo(() => {
    const result: { id: string; label: string; entries: TocItem[] }[] = [];
    for (const item of items) {
      const isB = /b$/i.test(item.slug);
      const previous = result.at(-1);
      if (!previous || (previous.id.endsWith("b") !== isB) || (!isB && previous.entries.length >= 20)) result.push({ id: item.slug, label: "", entries: [item] });
      else previous.entries.push(item);
    }
    for (const group of result) {
      const first = group.entries[0], last = group.entries.at(-1)!;
      group.label = group.id.endsWith("b") ? "B chapters" : first === last ? first.kindLabel : `Chapters ${numberFor(first)}–${numberFor(last)}`;
    }
    return result;
  }, [items]);
  useEffect(() => {
    const active = groups.find((group) => group.entries.some((item) => hrefFor(item) === progress.lastHref));
    if (active) setOpen(active.id);
  }, [groups, progress.lastHref]);

  return <div className="chapter-browser">
    <div className="catalog-tools">
      <form className="chapter-jump" onSubmit={(event) => {
        event.preventDefault(); const query = jump.trim().replace(/^chapter\s*/i, "").toLowerCase();
        const item = items.find((entry) => numberFor(entry).toLowerCase() === query);
        if (item) router.push(hrefFor(item)); else setMessage(`Chapter ${jump.trim() || "number"} is not available here.`);
      }}><label htmlFor={`jump-${items[0]?.arcSlug}`}>Jump to chapter</label><input id={`jump-${items[0]?.arcSlug}`} value={jump} onChange={(event) => setJump(event.target.value)} placeholder="54B" inputMode="text" autoComplete="off" /><button className="quiet-button" type="submit">Go</button></form>
      <div className="catalog-filters"><button type="button" className="quiet-button" aria-pressed={unread} onClick={() => setUnread(!unread)}>{unread ? "Show all chapters" : "Unread only"}</button><SpoilerToggle /></div>
    </div>
    <p role="status" className="utility-status">{message}</p>
    <div className="chapter-groups">{groups.map((group, index) => {
      const remaining = group.entries.filter((item) => !unread || progress.chapters[hrefFor(item)]?.status !== "completed");
      if (!remaining.length) return null;
      const completed = group.entries.filter((item) => progress.chapters[hrefFor(item)]?.status === "completed").length;
      return <details key={group.id} className="chapter-group" open={open === null ? index === 0 : open === group.id} onToggle={(event) => { if (event.currentTarget.open && open !== group.id) setOpen(group.id); else if (!event.currentTarget.open && (open === group.id || (open === null && index === 0))) setOpen(""); }}>
        <summary><span>{group.label}</span><span className="group-count">{completed ? `${completed}/${group.entries.length} read` : `${group.entries.length} chapters`}</span></summary>
        <ol className="toc">{remaining.map((item) => <li key={item.slug}><Link className="toc-row" href={hrefFor(item)}>
          <span className="toc-num">{item.kind === "interlude" ? "—" : numberFor(item)}</span>
          <span className="toc-titles"><span className="toc-title spoiler-title">{item.title}</span><span className="toc-title title-fallback">{item.kindLabel}</span>{item.titleJa && <span className="toc-ja spoiler-title" lang="ja">{item.titleJa}</span>}</span>
          <span className="toc-side"><ReadMark href={hrefFor(item)} /><span>{formatMinutes(item.wordCount)}</span></span>
        </Link></li>)}</ol>
      </details>;
    })}</div>
    {unread && items.every((item) => progress.chapters[hrefFor(item)]?.status === "completed") && <p className="nothing-yet">You’ve completed every chapter in this arc.</p>}
  </div>;
}
