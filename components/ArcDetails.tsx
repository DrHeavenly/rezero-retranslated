"use client";

import { useCallback, useId, useRef, useState } from "react";
import { useReadSet } from "@/lib/readingProgress";
import { formatAbout } from "@/lib/readingStats";
import { useDismiss } from "@/lib/useDismiss";

/**
 * An arc's premise and figures, behind a button at the top right of its page. `stats` are
 * fixed at build time; the time left appears once the reader has finished a
 * chapter here.
 */
export default function ArcDetails({ blurb, stats, chapters }: { blurb?: string; stats: [label: string, value: string][]; chapters: { href: string; words: number }[] }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useDismiss(open, useCallback(() => setOpen(false), []), root, trigger);

  const read = useReadSet();
  const unread = chapters.filter((chapter) => !read.has(chapter.href));
  const wordsLeft = unread.reduce((sum, chapter) => sum + chapter.words, 0);
  const rows = unread.length && unread.length < chapters.length ? [...stats, ["Time left", formatAbout(wordsLeft)]] : stats;

  return (
    <div className="arc-details" ref={root}>
      <button ref={trigger} type="button" className="details-btn" aria-expanded={open} aria-controls={`${id}-panel`} onClick={() => setOpen(!open)}>Arc details</button>
      <div id={`${id}-panel`} className="details-panel" hidden={!open}>
        {blurb && <p>{blurb}</p>}
        <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </div>
  );
}
