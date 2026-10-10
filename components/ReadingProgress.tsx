"use client";

import Link from "next/link";
import { useEffect } from "react";
import { recordVisit, useLastRead, useReadSet, type LastRead } from "@/lib/readingProgress";

/** Records the open chapter as the reader's place. Renders nothing. */
export function VisitRecorder(props: LastRead) {
  const { href, title, kindLabel, context } = props;
  useEffect(() => {
    recordVisit({ href, title, kindLabel, context });
  }, [href, title, kindLabel, context]);
  return null;
}

/** A small "read" tag beside a chapter the reader has already opened. */
export function ReadMark({ href }: { href: string }) {
  const read = useReadSet();
  if (!read.has(href)) return null;
  return <span className="read-mark">Read</span>;
}

/** "Pick up where you left off", shown only once there is somewhere to return to. */
export function ContinueCard() {
  const last = useLastRead();
  if (!last) return null;
  return (
    <Link href={last.href} className="continue-card">
      <span className="continue-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" />
          <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5" />
        </svg>
      </span>
      <span>
        <span className="label">Continue · {last.context} · {last.kindLabel}</span>
        <span className="continue-title">{last.title}</span>
      </span>
      <span className="arrow" aria-hidden="true">→</span>
    </Link>
  );
}
