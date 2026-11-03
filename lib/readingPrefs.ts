"use client";

import { useSyncExternalStore } from "react";

function createPreference<T>(key: string, parse: (raw: string | null) => T, fallback: T) {
  let memory: string | null = null;
  const event = `${key}-change`;
  function read() {
    try { return parse(window.localStorage.getItem(key) ?? memory); } catch { return parse(memory); }
  }
  function subscribe(callback: () => void) {
    const storage = (e: StorageEvent) => { if (e.key === key || e.key === null) callback(); };
    window.addEventListener("storage", storage);
    window.addEventListener(event, callback);
    return () => { window.removeEventListener("storage", storage); window.removeEventListener(event, callback); };
  }
  return {
    useValue: () => useSyncExternalStore(subscribe, read, () => fallback),
    setValue(value: T) {
      memory = String(value);
      try { window.localStorage.setItem(key, memory); } catch { /* Session-only preferences still work. */ }
      window.dispatchEvent(new Event(event));
    },
  };
}

export const TEXT_ZOOM_MIN = 0.8;
export const TEXT_ZOOM_MAX = 2;
export const TEXT_ZOOM_STEP = 0.1;
export function clampTextZoom(value: number) { return Number.isFinite(value) ? Math.min(TEXT_ZOOM_MAX, Math.max(TEXT_ZOOM_MIN, Math.round(value * 100) / 100)) : 1; }
export type Theme = "light" | "dark" | "warm";
const dialogue = createPreference("rezero-dialogue-assist", (raw) => raw === "true", false);
const zoom = createPreference("rezero-text-zoom", (raw) => raw === null ? 1 : clampTextZoom(Number(raw)), 1);
const spoilers = createPreference("rezero-hide-titles", (raw) => raw === "true", false);
const font = createPreference<"serif" | "sans">("rezero-font", (raw) => raw === "sans" ? "sans" : "serif", "serif");
const spacing = createPreference("rezero-line-height", (raw) => [1.5, 1.72, 2].includes(Number(raw)) ? Number(raw) : 1.72, 1.72);
const width = createPreference("rezero-width", (raw) => [34, 42, 50].includes(Number(raw)) ? Number(raw) : 42, 42);
const theme = createPreference<Theme | "system">("rezero-theme", (raw) => raw === "light" || raw === "dark" || raw === "warm" ? raw : "system", "system");

export const useDialogueAssist = dialogue.useValue;
export const setDialogueAssist = dialogue.setValue;
export const useTextZoom = zoom.useValue;
export const setTextZoom = (value: number) => zoom.setValue(clampTextZoom(value));
export const useHideTitles = spoilers.useValue;
export function setHideTitles(value: boolean) { document.documentElement.dataset.hideTitles = String(value); spoilers.setValue(value); }
export const useReadingFont = font.useValue;
export const setReadingFont = font.setValue;
export const useLineHeight = spacing.useValue;
export const setLineHeight = spacing.setValue;
export const useReadingWidth = width.useValue;
export const setReadingWidth = width.setValue;
export const useTheme = theme.useValue;
export function setTheme(value: Theme | "system") {
  document.documentElement.dataset.theme = value === "system" ? matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : value;
  theme.setValue(value);
}
