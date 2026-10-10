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

/* Reading settings, as one quiet line under the chapter title. Both are
   presentation only: neither touches the text. */

export default function ReadingOptions({ hasSpeakerMap = false }: { hasSpeakerMap?: boolean }) {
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
    <div className="reading-tools" role="group" aria-label="Reading settings">
      <span className="tool">
        Text size
        <Step
          direction={-1}
          label="Smaller text"
          disabled={!mounted || zoom <= TEXT_ZOOM_MIN}
          onPress={() => setTextZoom(zoom - TEXT_ZOOM_STEP)}
        />
        <span aria-live="polite" className="tool-value">
          {mounted ? `${Math.round(zoom * 100)}%` : "100%"}
        </span>
        <Step
          direction={1}
          label="Larger text"
          disabled={!mounted || zoom >= TEXT_ZOOM_MAX}
          onPress={() => setTextZoom(zoom + TEXT_ZOOM_STEP)}
        />
      </span>

      {hasSpeakerMap && (
        <Switch
          label="Show who's speaking"
          enabled={dialogue}
          disabled={!mounted}
          onToggle={() => setDialogueAssist(!dialogue)}
        />
      )}
    </div>
  );
}

/* One step of the text size: goes dim rather than disappearing at either limit. */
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
    <button type="button" aria-label={label} disabled={disabled} onClick={onPress} className="tool-step">
      <span aria-hidden="true">{direction === 1 ? "+" : "−"}</span>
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
      disabled={disabled}
      onClick={onToggle}
      className="tool-switch"
      title="Adds speaker names before lines of dialogue. The translation itself doesn't change."
    >
      <span aria-hidden="true" className="track"><span className="thumb" /></span>
      <span>{label}</span>
    </button>
  );
}
