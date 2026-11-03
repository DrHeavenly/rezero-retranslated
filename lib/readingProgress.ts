"use client";

import { useMemo, useSyncExternalStore } from "react";
import { EMPTY_PROGRESS, isChapterHref, mergeProgress, parseProgress, validateProgress, type LastRead, type ProgressData } from "@/lib/progressData";
export type { LastRead } from "@/lib/progressData";

const KEY = "rezero-progress-v2";
const CHANGE = "rezero-progress-change";
let memory: string | null = null;

function subscribe(callback: () => void) {
  const storage = (event: StorageEvent) => { if (event.key === KEY || event.key === null) callback(); };
  window.addEventListener("storage", storage);
  window.addEventListener(CHANGE, callback);
  return () => { window.removeEventListener("storage", storage); window.removeEventListener(CHANGE, callback); };
}

function read(): string | null {
  try {
    const stored = window.localStorage.getItem(KEY);
    if (stored || memory) return stored ?? memory;
    // The old "read" set represented visits, so migrate it as opened, never completed.
    const visits = JSON.parse(window.localStorage.getItem("rezero-read") || "[]");
    const last = JSON.parse(window.localStorage.getItem("rezero-last-read") || "null") as LastRead | null;
    const chapters: ProgressData["chapters"] = {};
    if (Array.isArray(visits)) for (const href of visits.slice(0, 6000)) {
      if (typeof href !== "string" || !isChapterHref(href)) continue;
      const match = href.match(/^\/arc\/(\d+)\/(ch|int)(\d+[a-z]?)$/);
      chapters[href] = { href, title: "", kindLabel: match ? `${match[2] === "ch" ? "Chapter" : "Interlude"} ${Number.parseInt(match[3])}${match[3].match(/[a-z]$/i)?.[0].toUpperCase() || ""}` : "IF route", context: match ? `Arc ${Number(match[1])}` : "IF routes", status: "in-progress", offset: 0, percent: 0, updatedAt: 0 };
    }
    if (last && typeof last.href === "string" && isChapterHref(last.href) && typeof last.title === "string" && typeof last.kindLabel === "string" && typeof last.context === "string") chapters[last.href] = { ...last, status: "in-progress", offset: 0, percent: 0, updatedAt: 1 };
    if (!Object.keys(chapters).length) return null;
    memory = JSON.stringify({ schema: 2, chapters, lastHref: last?.href && chapters[last.href] ? last.href : undefined });
    return memory;
  } catch { return memory; }
}

export function getProgress(): ProgressData { return parseProgress(read()); }

function persist(data: ProgressData) {
  memory = JSON.stringify(data);
  try { window.localStorage.setItem(KEY, memory); } catch { /* Keep session progress when persistent storage is unavailable. */ }
  window.dispatchEvent(new Event(CHANGE));
}

export function useProgress(): ProgressData {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  return useMemo(() => parseProgress(raw), [raw]);
}

export function useLastRead(): LastRead | null {
  const data = useProgress();
  return data.lastHref ? data.chapters[data.lastHref] ?? null : null;
}

export function useReadSet(): Set<string> {
  const data = useProgress();
  return useMemo(() => new Set(Object.values(data.chapters).filter((entry) => entry.status === "completed").map((entry) => entry.href)), [data]);
}

export function recordVisit(entry: LastRead) {
  if (!isChapterHref(entry.href)) return;
  const data = getProgress();
  const previous = data.chapters[entry.href];
  persist({ ...data, lastHref: entry.href, chapters: { ...data.chapters, [entry.href]: {
    ...previous, ...entry, status: previous?.status ?? "in-progress", offset: previous?.offset ?? 0, percent: previous?.percent ?? 0, updatedAt: Date.now(),
  } } });
}

export function savePlace(entry: LastRead, paragraph: string, offset: number, percent: number) {
  const data = getProgress();
  const previous = data.chapters[entry.href];
  persist({ ...data, lastHref: entry.href, chapters: { ...data.chapters, [entry.href]: {
    ...entry, status: previous?.status ?? "in-progress", paragraph, offset: Math.round(Math.max(0, Math.min(10000, offset))),
    percent: previous?.status === "completed" ? 100 : Math.max(0, Math.min(99, Math.round(percent))), updatedAt: Date.now(),
  } } });
}

export function setCompleted(entry: LastRead, completed: boolean) {
  const data = getProgress();
  const previous = data.chapters[entry.href];
  persist({ ...data, lastHref: entry.href, chapters: { ...data.chapters, [entry.href]: {
    ...previous, ...entry, status: completed ? "completed" : "in-progress", offset: previous?.offset ?? 0,
    percent: completed ? 100 : Math.min(99, previous?.percent ?? 0), updatedAt: Date.now(),
  } } });
}

export function importProgress(raw: string) {
  persist(mergeProgress(getProgress(), validateProgress(JSON.parse(raw))));
}

export function clearProgress() { persist(EMPTY_PROGRESS); }
