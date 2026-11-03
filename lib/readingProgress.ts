"use client";

import { useMemo, useSyncExternalStore } from "react";

/* Where the reader left off, and which chapters they have opened. Both live in
   localStorage only: nothing leaves the browser, and a reader without storage
   simply sees no "continue" card and no read marks. */

export interface LastRead {
  href: string;
  title: string;
  kindLabel: string;
  context: string;
}

const LAST_KEY = "rezero-last-read";
const READ_KEY = "rezero-read";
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
    const current = JSON.parse(read(READ_KEY) ?? "[]");
    const list: string[] = Array.isArray(current) ? current : [];
    if (!list.includes(entry.href)) {
      list.push(entry.href);
      window.localStorage.setItem(READ_KEY, JSON.stringify(list));
    }
    window.dispatchEvent(new Event(CHANGE));
  } catch {
    /* progress is optional */
  }
}
