"use client";

import { useEffect, useState } from "react";
import {
  TEXT_ZOOM_MAX,
  TEXT_ZOOM_MIN,
  TEXT_ZOOM_STEP,
  setDialogueAssist,
  setTextZoom,
  useDialogueAssist,
  useTextZoom,
} from "@/lib/readingPrefs";

/* The reading preferences, as one hairline-separated block above the chapter
   plate. Both are presentation only: neither touches the text. */

export default function ReadingOptions() {
  const dialogue = useDialogueAssist();
  const zoom = useTextZoom();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Text size multiplies into the prose from the document element, which is
  // also where the pre-paint script in the root layout sets it — so the
  // chapter is already at the reader's size on the first frame.
  useEffect(() => {
    document.documentElement.style.setProperty("--text-zoom", String(zoom));
  }, [zoom]);

  return (
    <div className="border-y border-[var(--rule)] font-sans">
      <Row
        label="Text Size"
        description="Sets the chapter's type, and nothing else on the page. Kept for every chapter you read after."
      >
        <div className="flex items-center gap-1.5">
          <Step
            direction={-1}
            label="Smaller text"
            disabled={!mounted || zoom <= TEXT_ZOOM_MIN}
            onPress={() => setTextZoom(zoom - TEXT_ZOOM_STEP)}
          />
          <span
            aria-live="polite"
            className="w-10 text-center text-xs tabular-nums text-faint"
          >
            {mounted ? `${Math.round(zoom * 100)}%` : "—"}
          </span>
          <Step
            direction={1}
            label="Larger text"
            disabled={!mounted || zoom >= TEXT_ZOOM_MAX}
            onPress={() => setTextZoom(zoom + TEXT_ZOOM_STEP)}
          />
        </div>
      </Row>

      <Row
        label="Dialogue Assist"
        description="Shows the speaker with every quote WCT-style. I personally don't recommend this if you want an authentic reading experience."
        className="border-t border-[var(--rule)]"
      >
        <Switch
          label="Dialogue Assist"
          enabled={dialogue}
          disabled={!mounted}
          onToggle={() => setDialogueAssist(!dialogue)}
        />
      </Row>
    </div>
  );
}

function Row({
  label,
  description,
  className = "",
  children,
}: {
  label: string;
  description: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-3 py-3.5 ${className}`}>
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{label}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-faint">{description}</p>
      </div>
      {children}
    </div>
  );
}

/* One step of the text size. Deliberately quiet: a hairline square that only
   comes up on hover, and goes dim rather than disappearing at either limit. */
function Step({
  direction,
  label,
  disabled,
  onPress,
}: {
  direction: -1 | 1;
  label: string;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onPress}
      className="flex h-7 w-7 items-center justify-center rounded border border-[color-mix(in_oklab,var(--rule)_60%,transparent)] text-ghost transition-colors hover:border-[var(--rule)] hover:text-body disabled:pointer-events-none disabled:opacity-35"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="h-3 w-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      >
        <path d="M2.5 6h7" />
        {direction === 1 && <path d="M6 2.5v7" />}
      </svg>
    </button>
  );
}

function Switch({
  label,
  enabled,
  disabled,
  onToggle,
}: {
  label: string;
  enabled: boolean;
  disabled: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      disabled={disabled}
      onClick={onToggle}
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
  );
}
