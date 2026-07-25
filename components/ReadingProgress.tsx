"use client";

import { useEffect, useState } from "react";

/**
 * A hairline progress bar pinned under the sticky header, showing how far
 * through a chapter the reader is. Chapters here run long (some are 8,000+
 * words), and the scrollbar alone is a poor gauge of that on a page whose
 * chrome is otherwise deliberately minimal.
 *
 * Purely decorative, so it is hidden from assistive tech and disappears
 * entirely when the page is too short to scroll.
 */
export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    let frame = 0;

    function measure() {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollable(max > 200);
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    }

    function onScroll() {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    }

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (!scrollable) return null;

  return (
    // Sits on the header's bottom border and must out-rank it (the header is
    // z-40), otherwise that border paints over the bar.
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[var(--header-h)] z-50 h-0.5 bg-transparent"
    >
      <div
        className="h-full bg-amber-300/80 transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
