"use client";

import { useSyncExternalStore } from "react";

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

/** Keeps the last result, so an arc's hundred-odd rows share one parsed copy. */
function parser<T>(parse: (value: unknown) => T): (raw: string | null) => T {
  let last: { raw: string | null; result: T } | undefined;
  return (raw) => {
    if (last?.raw !== raw || !last) {
      let value: unknown = null;
      try { value = JSON.parse(raw ?? "null"); } catch { /* unreadable counts as nothing saved */ }
      last = { raw, result: parse(value) };
    }
    return last.result;
  };
}

const parseLast = parser((value) => {
  const last = value as LastRead | null;
  return typeof last?.href === "string" && typeof last.title === "string" ? last : null;
});

const parsePosition = parser((value) => {
  const position = value as ReadingPosition | null;
  return typeof position?.paragraph === "string" && /^p-\d+$/.test(position.paragraph) && typeof position.offset === "number" && position.offset >= 0 && position.offset <= 1 ? position : null;
});

const parseRead = parser((value): ReadonlySet<string> => new Set(Array.isArray(value) ? value.filter((href) => typeof href === "string") : []));

export function useLastRead(): LastRead | null {
  return parseLast(useRaw(LAST_KEY));
}

export function getReadingPosition(href: string): ReadingPosition | null {
  return parsePosition(read(positionKey(href)));
}

export function useReadingPosition(href: string): ReadingPosition | null {
  return parsePosition(useRaw(positionKey(href)));
}

export function saveReadingPosition(entry: LastRead, position: ReadingPosition) {
  try {
    window.localStorage.setItem(positionKey(entry.href), JSON.stringify(position));
    recordVisit(entry);
  } catch {
    /* progress is optional */
  }
}

export function useReadSet(): ReadonlySet<string> {
  return parseRead(useRaw(READ_KEY));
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
    const list = new Set(parseRead(read(READ_KEY)));
    if (completed) list.add(href);
    else list.delete(href);
    window.localStorage.setItem(READ_KEY, JSON.stringify([...list]));
    window.dispatchEvent(new Event(CHANGE));
  } catch {
    /* progress is optional */
  }
}
