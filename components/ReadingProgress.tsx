"use client";

import { useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { CheckIcon } from "@/components/icons";
import { recordVisit, setCompleted, useLastRead, useReadSet, useReadingPosition, type LastRead } from "@/lib/readingProgress";

/** Records the open chapter as the reader's place. Renders nothing. */
export function VisitRecorder(props: LastRead) {
  const { href, title, kindLabel, context } = props;
  useEffect(() => {
    recordVisit({ href, title, kindLabel, context });
  }, [href, title, kindLabel, context]);
  return null;
}

/** Beside a chapter: a check once it is finished, or a note that the reader is on it. */
export function ReadMark({ href }: { href: string }) {
  const read = useReadSet();
  const last = useLastRead();
  if (read.has(href)) return <span className="is-read"><CheckIcon /><span className="sr-only">Read</span></span>;
  if (last?.href === href) return <span className="is-here">Reading</span>;
  return null;
}

/** Reaching the end after scrolling completes a chapter; opening it never does. */
export function ChapterCompletion({ href }: { href: string }) {
  const read = useReadSet();
  const completed = read.has(href);
  const end = useRef<HTMLButtonElement>(null);
  const handled = useRef(false);

  useLayoutEffect(() => {
    handled.current = false;
    let scrolled = false;
    let frame = 0;
    const checkEnd = () => {
      if (!scrolled || handled.current || document.visibilityState !== "visible" || window.location.pathname !== href || !end.current?.getClientRects().length) return;
      if (end.current.getBoundingClientRect().top <= window.innerHeight) {
        handled.current = true;
        setCompleted(href, true);
      }
    };
    const onScroll = () => {
      if (window.scrollY <= 0 || end.current?.closest(".reader")?.hasAttribute("data-resuming")) return;
      scrolled = true;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(checkEnd);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", checkEnd);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", checkEnd);
    };
  }, [href]);

  return (
    <button ref={end} type="button" className="after-link" aria-pressed={completed} onClick={() => {
      // An explicit choice lasts for this visit, even while still at the end.
      handled.current = true;
      setCompleted(href, !completed);
    }}>
      {completed ? <><CheckIcon />Marked as read</> : "Mark as read"}
    </button>
  );
}

function ContinueButton({ href, place }: { href: string; place: string }) {
  const position = useReadingPosition(href);
  // Next loads the chapter ahead of time; #resume asks it to restore the place.
  return <Link href={`${href}${position ? "#resume" : ""}`} className="btn">Continue {place}</Link>;
}

/**
 * The homepage's one action: start the library, or pick up where the reader left
 * off. `sequences` are the main story and the IF routes, each in reading order, so
 * finishing something leads to the next of its own kind.
 */
export function StartOrContinue({ href, label, sequences }: { href: string; label: string; sequences: [href: string, place: string][][] }) {
  const last = useLastRead();
  const read = useReadSet();
  if (!last) return <Link className="btn start-first" href={href}>{label}</Link>;
  if (read.has(last.href)) {
    const chapters = sequences.find((sequence) => sequence.some(([chapter]) => chapter === last.href)) ?? [];
    const at = chapters.findIndex(([chapter]) => chapter === last.href);
    const next = chapters.slice(at + 1).find(([chapter]) => !read.has(chapter));
    if (next) return <ContinueButton href={next[0]} place={next[1]} />;
  }
  return <ContinueButton href={last.href} place={last.href.startsWith("/if/") ? last.kindLabel : `${last.context}, ${last.kindLabel}`} />;
}

export interface ArcRow { href: string; kindLabel: string }

/**
 * An arc's one action. The reader's place is the last chapter they opened, if it
 * is in this arc, or else the furthest one here they have finished; once that
 * chapter is read, the action moves on to the next unread one.
 */
export function ArcAction({ rows }: { rows: ArcRow[] }) {
  const last = useLastRead();
  const read = useReadSet();
  let at = rows.findIndex((row) => row.href === last?.href);
  if (at < 0) at = rows.findLastIndex((row) => read.has(row.href));
  if (at >= 0 && read.has(rows[at].href)) {
    at = rows.findIndex((row, i) => i > at && !read.has(row.href));
    if (at < 0) return <Link className="btn" href={rows[0].href}>Read again</Link>;
  }
  if (at < 0) return <Link className="btn" href={rows[0].href}>Start reading</Link>;
  return <ContinueButton href={rows[at].href} place={rows[at].kindLabel} />;
}

/** How much of an arc the reader has finished. Nothing shows until they have started. */
export function ArcMeter({ hrefs }: { hrefs: string[] }) {
  const read = useReadSet();
  const done = hrefs.filter((href) => read.has(href)).length;
  if (!done) return null;
  return (
    <p className="arc-read">
      {done === hrefs.length ? "All chapters read" : `${done} of ${hrefs.length} read`}
      <span className="meter" style={{ "--done": done / hrefs.length } as CSSProperties} />
    </p>
  );
}

/** The same count, in running text on the homepage. */
export function ArcReadCount({ hrefs }: { hrefs: string[] }) {
  const read = useReadSet();
  const done = hrefs.filter((href) => read.has(href)).length;
  if (!done) return null;
  return <span className="volume-facts"><span className="is-read">{done === hrefs.length ? "All read" : `${done} read`}</span></span>;
}
