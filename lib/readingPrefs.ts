"use client";

import { useSyncExternalStore } from "react";

/* Reading preferences. Each one is kept in localStorage, shared by every
   component that reads it — and, because `storage` fires cross-document, by a
   second tab open on another chapter. */

function createPreference<T>(
  storageKey: string,
  read: (raw: string | null) => T,
  fallback: T,
) {
  const changeEvent = `${storageKey}-change`;
  let sessionValue = fallback;

  function subscribe(callback: () => void) {
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey) callback();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener(changeEvent, callback);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(changeEvent, callback);
    };
  }

  const getSnapshot = () => {
    try { return read(window.localStorage.getItem(storageKey)); }
    catch { return sessionValue; }
  };

  return {
    // The server has no localStorage, so every preference renders at its
    // fallback and corrects itself on hydration.
    useValue: () => useSyncExternalStore(subscribe, getSnapshot, () => fallback),
    setValue(value: T) {
      sessionValue = value;
      try { window.localStorage.setItem(storageKey, String(value)); }
      catch { /* Reading controls still work for this session. */ }
      window.dispatchEvent(new Event(changeEvent));
    },
  };
}

/* Text size: half again as large, down to half. */
export const TEXT_ZOOM_MIN = 0.5;
export const TEXT_ZOOM_MAX = 1.5;
export const TEXT_ZOOM_STEP = 0.1;

export function clampTextZoom(value: number) {
  if (!Number.isFinite(value)) return 1;
  const stepped = Math.round(value * 100) / 100;
  return Math.min(TEXT_ZOOM_MAX, Math.max(TEXT_ZOOM_MIN, stepped));
}

// Stored under the original Dialogue Assist key, so the reader's choice carries over.
const dialogueAttribution = createPreference("rezero-dialogue-assist", (raw) => raw === "true", false);

export type Theme = "auto" | "light" | "sepia" | "dark";
export const THEMES: { value: Theme; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "light", label: "Light" },
  { value: "sepia", label: "Sepia" },
  { value: "dark", label: "Dark" },
];
const theme = createPreference<Theme>("rezero-theme", (raw) => (raw === "light" || raw === "sepia" || raw === "dark" ? raw : "auto"), "auto");

export type Face = "serif" | "sans";
export const FACES: { value: Face; label: string }[] = [
  { value: "serif", label: "Serif" },
  { value: "sans", label: "Sans" },
];
const face = createPreference<Face>("rezero-face", (raw) => (raw === "sans" ? "sans" : "serif"), "serif");

const textZoom = createPreference(
  "rezero-text-zoom",
  (raw) => (raw === null ? 1 : clampTextZoom(Number.parseFloat(raw))),
  1,
);

export const useDialogueAttribution = dialogueAttribution.useValue;
export const setDialogueAttribution = dialogueAttribution.setValue;

export const useTheme = theme.useValue;
export const setTheme = theme.setValue;

export const useFace = face.useValue;
export const setFace = face.setValue;

/** Browser chrome colour for each theme; keep in step with --paper in globals.css. */
export const THEME_COLOR: Record<Exclude<Theme, "auto">, string> = { light: "#f8f8fb", sepia: "#f4ecdb", dark: "#1d1c25" };

export const useTextZoom = textZoom.useValue;
export const setTextZoom = (value: number) => textZoom.setValue(clampTextZoom(value));

/**
 * Runs a change that reflows the chapter and puts the reader back on the same
 * line of the same paragraph, again once any newly needed font has loaded.
 */
export function keepPlace(change: () => void) {
  const line = (document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0) + 24;
  const paragraph = Array.from(document.querySelectorAll<HTMLElement>(".prose-body p[id]")).find((p) => p.getBoundingClientRect().bottom > line);
  const before = paragraph?.getBoundingClientRect();
  change();
  // Above the prose there is no place to keep.
  if (!paragraph || !before || before.top > line + window.innerHeight / 2) return;
  const offset = (line - before.top) / Math.max(1, before.height);
  let expected: number | undefined;
  const settle = () => {
    // The reader has scrolled since: leave them where they are.
    if (expected !== undefined && Math.abs(window.scrollY - expected) > 80) return;
    const rect = paragraph.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + rect.top + offset * rect.height - line, behavior: "instant" });
    expected = window.scrollY;
  };
  requestAnimationFrame(() => {
    settle();
    document.fonts?.ready.then(() => requestAnimationFrame(settle));
  });
}
