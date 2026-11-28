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

export type Theme = "dark" | "light" | "sepia";
export const THEMES: { value: Theme; label: string }[] = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "sepia", label: "Sepia" },
];
const theme = createPreference<Theme>("rezero-theme", (raw) => (raw === "light" || raw === "sepia" ? raw : "dark"), "dark");
const textZoom = createPreference(
  "rezero-text-zoom",
  (raw) => (raw === null ? 1 : clampTextZoom(Number.parseFloat(raw))),
  1,
);

export const useDialogueAttribution = dialogueAttribution.useValue;
export const setDialogueAttribution = dialogueAttribution.setValue;

export const useTheme = theme.useValue;
export const setTheme = theme.setValue;

/** Browser chrome colour for each theme; keep in step with --paper in globals.css. */
export const THEME_COLOR: Record<Theme, string> = { dark: "#141826", light: "#f6f4ee", sepia: "#f1e7d3" };

export const useTextZoom = textZoom.useValue;
export const setTextZoom = (value: number) => textZoom.setValue(clampTextZoom(value));
