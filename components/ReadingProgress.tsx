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

/** "Read" beside a chapter the reader has already opened. */
export function ReadMark({ href }: { href: string }) {
  const read = useReadSet();
  if (!read.has(href)) return null;
  return <span className="read-mark">Read</span>;
}

/** "Pick up where you left off", shown only once there is somewhere to return to. */
export function ContinueLink() {
  const last = useLastRead();
  if (!last) return null;
  return (
    <Link href={last.href} className="continue">
      <span>Pick up where you left off</span>
      <strong>{last.context}, {last.kindLabel.toLowerCase()}: {last.title}</strong>
    </Link>
  );
}
