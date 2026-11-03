"use client";

import { useMemo, useSyncExternalStore } from "react";

/* Where the reader left off, and which chapters they have finished. Both live in
   localStorage only: nothing leaves the browser, and a reader without storage
   simply sees no "continue" card and no read marks. */

export interface LastRead {
  href: string;
  title: string;
  kindLabel: string;
  context: string;
}

export interface ReadingPosition {
  paragraph: string;
  /** Fraction of the paragraph above the reading line, independent of text size. */
  offset: number;
}

const LAST_KEY = "rezero-last-read";
const positionKey = (href: string) => `rezero-position:${href}`;
// The old rezero-read key counted visits; keep it untouched, but never treat
// those visits as completed chapters.
const READ_KEY = "rezero-completed";
const CHANGE = "rezero-progress-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE, callback);
  };
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

// Snapshots are the raw strings, so React compares them by value and never
// sees a freshly parsed object as a change.
function useRaw(key: string) {
  return useSyncExternalStore(subscribe, () => read(key), () => null);
}

export function useLastRead(): LastRead | null {
  const raw = useRaw(LAST_KEY);
  return useMemo(() => {
    if (!raw) return null;
    try {
      const value = JSON.parse(raw) as LastRead;
      return typeof value?.href === "string" && typeof value?.title === "string" ? value : null;
    } catch {
      return null;
    }
  }, [raw]);
}

function parsePosition(raw: string | null): ReadingPosition | null {
  try {
    const value = JSON.parse(raw ?? "null") as ReadingPosition | null;
    return value && typeof value.paragraph === "string" && /^p-\d+$/.test(value.paragraph) && Number.isFinite(value.offset) && value.offset >= 0 && value.offset <= 1 ? value : null;
  } catch {
    return null;
  }
}

export function getReadingPosition(href: string): ReadingPosition | null {
  return parsePosition(read(positionKey(href)));
}

export function useReadingPosition(href?: string): ReadingPosition | null {
  const raw = useRaw(positionKey(href ?? ""));
  return useMemo(() => parsePosition(raw), [raw]);
}

export function saveReadingPosition(entry: LastRead, position: ReadingPosition) {
  try {
    window.localStorage.setItem(positionKey(entry.href), JSON.stringify(position));
    recordVisit(entry);
  } catch {
    /* progress is optional */
  }
}

export function useReadSet(): Set<string> {
  const raw = useRaw(READ_KEY);
  return useMemo(() => {
    try {
      const value = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(value) ? value.filter((v) => typeof v === "string") : []);
    } catch {
      return new Set<string>();
    }
  }, [raw]);
}

export function recordVisit(entry: LastRead) {
  try {
    window.localStorage.setItem(LAST_KEY, JSON.stringify(entry));
    window.dispatchEvent(new Event(CHANGE));
  } catch {
    /* progress is optional */
  }
}

export function setCompleted(href: string, completed: boolean) {
  try {
    let current: unknown;
    try { current = JSON.parse(read(READ_KEY) ?? "[]"); } catch { current = []; }
    const list = new Set<string>(Array.isArray(current) ? current.filter((value) => typeof value === "string") : []);
    if (completed) list.add(href);
    else list.delete(href);
    window.localStorage.setItem(READ_KEY, JSON.stringify([...list]));
    window.dispatchEvent(new Event(CHANGE));
  } catch {
    /* progress is optional */
  }
}
