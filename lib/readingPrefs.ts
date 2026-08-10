"use client";

import { useSyncExternalStore } from "react";

/* Reading preferences. Each one is a boolean kept in localStorage, shared by
   every component that reads it — and, because `storage` fires cross-document,
   by a second tab open on another chapter. */

function createPreference(storageKey: string) {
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

  const getSnapshot = () => window.localStorage.getItem(storageKey) === "true";

  return {
    // The server has no localStorage, so every preference renders off first and
    // corrects itself on hydration.
    useValue: () => useSyncExternalStore(subscribe, getSnapshot, () => false),
    setValue(enabled: boolean) {
      window.localStorage.setItem(storageKey, String(enabled));
      window.dispatchEvent(new Event(changeEvent));
    },
  };
}

const dialogueAssist = createPreference("rezero-dialogue-assist");
const readerMode = createPreference("rezero-reader-mode");

export const useDialogueAssist = dialogueAssist.useValue;
export const setDialogueAssist = dialogueAssist.setValue;

export const useReaderMode = readerMode.useValue;
export const setReaderMode = readerMode.setValue;
