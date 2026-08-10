"use client";

import { useEffect, useState } from "react";
import {
  setDialogueAssist,
  setReaderMode,
  useDialogueAssist,
  useReaderMode,
} from "@/lib/readingPrefs";

/* The two reading preferences, as one hairline-separated block above the
   chapter plate. Both are presentation only: neither touches the text. */

export default function ReadingOptions() {
  const dialogue = useDialogueAssist();
  const reader = useReaderMode();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Reader Mode restyles the whole reading column, not just the prose, so it
  // rides on the document element. The class is left in place on unmount —
  // every rule it drives is scoped to the chapter page's own elements, so it
  // costs nothing elsewhere, and not removing it keeps a client-side
  // navigation from flashing the narrow column between two chapters.
  useEffect(() => {
    document.documentElement.classList.toggle("reader-mode", reader);
  }, [reader]);

  return (
    <div className="border-y border-[var(--rule)] font-sans">
      <ToggleRow
        label="Reader Mode"
        description="A wider, framed column set tighter, with the site dimmed around it — more of the chapter on screen at once."
        enabled={reader}
        mounted={mounted}
        onChange={setReaderMode}
      />
      <ToggleRow
        label="Dialogue Assist"
        description="Shows the speaker with every quote WCT-style. I personally don't recommend this if you want an authentic reading experience."
        enabled={dialogue}
        mounted={mounted}
        onChange={setDialogueAssist}
        className="border-t border-[var(--rule)]"
      />
    </div>
  );
}

function ToggleRow({
  label,
  description,
  enabled,
  mounted,
  onChange,
  className = "",
}: {
  label: string;
  description: string;
  enabled: boolean;
  mounted: boolean;
  onChange: (enabled: boolean) => void;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-3 py-3.5 ${className}`}>
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{label}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-faint">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label={label}
        disabled={!mounted}
        onClick={() => onChange(!enabled)}
        // `-my-2 py-2` keeps the row's height while giving the switch a
        // thumb-sized hit area on a phone.
        className="-my-2 inline-flex shrink-0 items-center gap-2 py-2 text-xs font-medium text-muted transition-colors hover:text-ink disabled:opacity-50"
      >
        <span
          aria-hidden="true"
          className={`relative h-5 w-9 rounded-full border transition-colors ${
            enabled
              ? "border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_30%,transparent)]"
              : "border-rule bg-sunken"
          }`}
        >
          <span
            className={`absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-full bg-inverse transition-transform ${
              enabled ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </span>
        <span className="w-6 text-left">{enabled ? "On" : "Off"}</span>
      </button>
    </div>
  );
}
