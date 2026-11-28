"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { recordVisit, setCompleted, useLastRead, useReadSet, useReadingPosition, type LastRead } from "@/lib/readingProgress";

/** Records the open chapter as the reader's place. Renders nothing. */
export function VisitRecorder(props: LastRead) {
  const { href, title, kindLabel, context } = props;
  useEffect(() => {
    recordVisit({ href, title, kindLabel, context });
  }, [href, title, kindLabel, context]);
  return null;
}

/** "Read" beside a chapter the reader has finished. */
export function ReadMark({ href }: { href: string }) {
  const read = useReadSet();
  if (!read.has(href)) return null;
  return <span className="read-mark">Read</span>;
}

/** Reaching the end after scrolling completes a chapter; opening it never does. */
export function ChapterCompletion({ href }: { href: string }) {
  const read = useReadSet();
  const completed = read.has(href);
  const end = useRef<HTMLDivElement>(null);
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
    <div ref={end} className="chapter-completion">
      <button type="button" aria-pressed={completed} onClick={() => {
        // An explicit choice lasts for this visit, even while still at the end.
        handled.current = true;
        setCompleted(href, !completed);
      }}>
        {completed ? "Read · Mark unread" : "Mark as read"}
      </button>
    </div>
  );
}

/** "Pick up where you left off", shown only once there is somewhere to return to. */
export function ContinueLink() {
  const last = useLastRead();
  const position = useReadingPosition(last?.href);
  if (!last) return null;
  return (
    <a href={`${last.href}${position ? "#resume" : ""}`} className="continue">
      <span>Pick up where you left off</span>
      <strong>{last.context}, {last.kindLabel}: {last.title}</strong>
    </a>
  );
}

/**
 * Above an arc's chapter list: the chapter the reader is on, linked to its row.
 * That is the last chapter they opened if it is in this arc, or else the
 * furthest one in this arc they have finished. Nothing shows for a new reader.
 */
export function TocJump({ rows }: { rows: { href: string; anchor: string; label: string }[] }) {
  const last = useLastRead();
  const read = useReadSet();
  const current = rows.find((row) => row.href === last?.href);
  const furthest = current ? undefined : rows.findLast((row) => read.has(row.href));
  const row = current ?? furthest;
  if (!row) return null;
  return (
    <p className="toc-jump">
      {current ? "Last read" : "Furthest read"}: <a href={`#${row.anchor}`}>{row.label}</a>
    </p>
  );
}
