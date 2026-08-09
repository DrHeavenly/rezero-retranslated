"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "rezero-dialogue-assist";
const CHANGE_EVENT = "rezero-dialogue-assist-change";

function subscribe(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY) === "true";
}

export function useDialogueAssist() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

function savePreference(enabled: boolean) {
  window.localStorage.setItem(STORAGE_KEY, String(enabled));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export default function DialogueAssistToggle() {
  const enabled = useDialogueAssist();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[var(--rule)] py-3.5 font-sans">
      <div className="min-w-0">
        <p className="text-sm font-medium text-stone-200">Dialogue Assist</p>
        <p className="mt-0.5 text-xs leading-relaxed text-stone-500">
          Shows the speaker with every quote WCT-style. I personally don&apos;t recommend
          this if you want an authentic reading experience.
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        disabled={!mounted}
        onClick={() => savePreference(!enabled)}
        // `-my-2 py-2` keeps the row's height while giving the switch a
        // thumb-sized hit area on a phone.
        className="-my-2 inline-flex shrink-0 items-center gap-2 py-2 text-xs font-medium text-stone-400 transition-colors hover:text-stone-100 disabled:opacity-50"
      >
        <span
          aria-hidden="true"
          className={`relative h-5 w-9 rounded-full border transition-colors ${
            enabled
              ? "border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_30%,transparent)]"
              : "border-stone-700 bg-stone-900"
          }`}
        >
          <span
            className={`absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-full bg-stone-200 transition-transform ${
              enabled ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </span>
        <span className="w-6 text-left">{enabled ? "On" : "Off"}</span>
      </button>
    </div>
  );
}
