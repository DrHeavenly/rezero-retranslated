"use client";

import { useLayoutEffect, useRef } from "react";
import { getReadingPosition, saveReadingPosition, type LastRead, type ReadingPosition } from "@/lib/readingProgress";

/** Saves a paragraph and the reader's place within it. Only Continue requests restoration. */
export default function ReadingPositionRecorder(entry: LastRead) {
  const { href, title, kindLabel, context } = entry;
  const marker = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const reader = marker.current?.closest<HTMLElement>(".reader");
    const prose = reader?.querySelector<HTMLElement>(".prose-body");
    if (!prose || !reader) return;
    const paragraphs = Array.from(prose.querySelectorAll<HTMLElement>("p[id]"));
    const saved = getReadingPosition(href);
    let pending: ReadingPosition | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let frame = 0;
    let active = true;
    let interacted = false;
    let paused = false;
    const readingLine = () => (document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0) + 24;

    const flush = () => {
      clearTimeout(timer);
      if (pending) {
        saveReadingPosition({ href, title, kindLabel, context }, pending);
        pending = null;
      }
    };
    const capture = () => {
      // Next can retain inactive chapter DOM while navigating between pages.
      if (paused || window.location.pathname !== href || !prose.getClientRects().length || reader.hasAttribute("data-resuming") || document.visibilityState !== "visible") return;
      const line = readingLine();
      if (prose.getBoundingClientRect().top > line) return;
      // The first paragraph ending below the line. They run down the page in order,
      // so halve the search rather than measure every one on each scrolled frame.
      let low = 0;
      let high = paragraphs.length - 1;
      while (low < high) {
        const middle = (low + high) >> 1;
        if (paragraphs[middle].getBoundingClientRect().bottom > line) high = middle;
        else low = middle + 1;
      }
      const paragraph = paragraphs[low];
      if (!paragraph?.getClientRects().length) return;
      const rect = paragraph.getBoundingClientRect();
      pending = { paragraph: paragraph.id, offset: Math.max(0, Math.min(1, (line - rect.top) / Math.max(1, rect.height))) };
      clearTimeout(timer);
      timer = setTimeout(flush, 250);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(capture);
    };
    const onIntent = () => { interacted = true; paused = false; };
    // Save before an action can navigate or change the page height. Resume
    // tracking on the next scroll gesture rather than recording a scroll reset.
    const pause = () => { paused = true; cancelAnimationFrame(frame); flush(); };
    const onAction = (event: Event) => {
      interacted = true;
      if (event.target instanceof Element && event.target.closest("a, button, input, textarea, summary")) pause();
      else paused = false;
    };
    const onKey = (event: KeyboardEvent) => {
      interacted = true;
      if (event.key === "Enter") pause();
      else if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) paused = false;
    };
    const onHide = () => { if (document.visibilityState === "hidden") flush(); };
    const restore = () => {
      if (!active || interacted || !saved || window.location.pathname !== href || window.location.hash !== "#resume") return;
      // Ids count characters into the chapter, so an edit shifts the ones after it:
      // the nearest is then within a line or two of the saved place.
      const at = (id: string) => Number(id.slice(2));
      const paragraph = paragraphs.reduce<HTMLElement | undefined>((best, p) => (best && Math.abs(at(best.id) - at(saved.paragraph)) <= Math.abs(at(p.id) - at(saved.paragraph)) ? best : p), undefined);
      if (!paragraph?.getClientRects().length) return;
      reader.setAttribute("data-resuming", "");
      const rect = paragraph.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + rect.top + saved.offset * rect.height - readingLine(), behavior: "instant" });
      requestAnimationFrame(() => requestAnimationFrame(() => reader.removeAttribute("data-resuming")));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onIntent, { passive: true });
    window.addEventListener("touchmove", onIntent, { passive: true });
    document.addEventListener("pointerdown", onAction, true);
    document.addEventListener("click", onAction, true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", pause);
    window.addEventListener("hashchange", restore);
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onHide);
    requestAnimationFrame(restore);
    // Fonts, saved text size and viewport width can all change paragraph heights.
    const resize = new ResizeObserver(restore);
    resize.observe(prose);
    return () => {
      active = false;
      resize.disconnect();
      cancelAnimationFrame(frame);
      reader.removeAttribute("data-resuming");
      flush();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onIntent);
      window.removeEventListener("touchmove", onIntent);
      document.removeEventListener("pointerdown", onAction, true);
      document.removeEventListener("click", onAction, true);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", pause);
      window.removeEventListener("hashchange", restore);
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [href, title, kindLabel, context]);

  return <span ref={marker} hidden />;
}
