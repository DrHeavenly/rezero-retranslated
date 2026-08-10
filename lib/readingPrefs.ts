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

  const getSnapshot = () => read(window.localStorage.getItem(storageKey));

  return {
    // The server has no localStorage, so every preference renders at its
    // fallback and corrects itself on hydration.
    useValue: () => useSyncExternalStore(subscribe, getSnapshot, () => fallback),
    setValue(value: T) {
      window.localStorage.setItem(storageKey, String(value));
      window.dispatchEvent(new Event(changeEvent));
    },
  };
}

/* Text size. Out is held tight — the chapter is already set at a comfortable
   size and there is nothing to gain from making it small — while in runs a long
   way, for reading at a distance or with tired eyes. */
export const TEXT_ZOOM_MIN = 0.9;
export const TEXT_ZOOM_MAX = 1.8;
export const TEXT_ZOOM_STEP = 0.1;

export function clampTextZoom(value: number) {
  if (!Number.isFinite(value)) return 1;
  const stepped = Math.round(value * 100) / 100;
  return Math.min(TEXT_ZOOM_MAX, Math.max(TEXT_ZOOM_MIN, stepped));
}

const dialogueAssist = createPreference("rezero-dialogue-assist", (raw) => raw === "true", false);
const textZoom = createPreference(
  "rezero-text-zoom",
  (raw) => (raw === null ? 1 : clampTextZoom(Number.parseFloat(raw))),
  1,
);

export const useDialogueAssist = dialogueAssist.useValue;
export const setDialogueAssist = dialogueAssist.setValue;

export const useTextZoom = textZoom.useValue;
export const setTextZoom = (value: number) => textZoom.setValue(clampTextZoom(value));
