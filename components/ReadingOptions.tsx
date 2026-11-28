"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  THEMES,
  THEME_COLOR,
  TEXT_ZOOM_MAX,
  TEXT_ZOOM_MIN,
  TEXT_ZOOM_STEP,
  setDialogueAttribution,
  setTextZoom,
  setTheme,
  useDialogueAttribution,
  useTextZoom,
  useTheme,
} from "@/lib/readingPrefs";

/* Reading settings behind one small "Aa" button beside the breadcrumb, so the
   prose starts on the first screen. All of them are presentation only. The
   pre-paint script in the root layout applies the saved values before the
   first frame; these effects keep <html> in step when they change. */

export default function ReadingOptions({ hasSpeakerMap = false }: { hasSpeakerMap?: boolean }) {
  const id = useId();
  const attribution = useDialogueAttribution();
  const zoom = useTextZoom();
  const theme = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.documentElement.style.setProperty("--text-zoom", String(zoom));
  }, [zoom]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-dialogue-attribution", attribution);
  }, [attribution]);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === "dark") delete html.dataset.theme;
    else html.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  }, [theme]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        root.current?.querySelector<HTMLButtonElement>(".aa-trigger")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="aa" ref={root}>
      <button type="button" className="aa-trigger" aria-expanded={open} aria-controls={`${id}-panel`} onClick={() => setOpen(!open)}>
        <span aria-hidden="true">Aa</span>
        <span className="sr-only">Reading settings</span>
      </button>
      <div id={`${id}-panel`} className="aa-panel" role="group" aria-label="Reading settings" hidden={!open}>
        <div className="aa-row">
          <span>Text size</span>
          <span className="tool">
            <Step direction={-1} label="Smaller text" disabled={!mounted || zoom <= TEXT_ZOOM_MIN} onPress={() => setTextZoom(zoom - TEXT_ZOOM_STEP)} />
            <span aria-live="polite" className="tool-value">{mounted ? `${Math.round(zoom * 100)}%` : "100%"}</span>
            <Step direction={1} label="Larger text" disabled={!mounted || zoom >= TEXT_ZOOM_MAX} onPress={() => setTextZoom(zoom + TEXT_ZOOM_STEP)} />
          </span>
        </div>
        <div className="aa-row">
          <span id={`${id}-theme`}>Theme</span>
          <span className="aa-segments" role="radiogroup" aria-labelledby={`${id}-theme`}>
            {THEMES.map((option) => (
              <button key={option.value} type="button" role="radio" aria-checked={mounted && theme === option.value} onClick={() => setTheme(option.value)}>
                {option.label}
              </button>
            ))}
          </span>
        </div>
        {hasSpeakerMap && (
          <div className="aa-row">
            <Switch label="Dialogue Attribution" enabled={attribution} disabled={!mounted} onToggle={() => setDialogueAttribution(!attribution)} />
          </div>
        )}
      </div>
    </div>
  );
}

/* One step of the text size: goes dim rather than disappearing at either limit. */
function Step({ direction, label, disabled, onPress }: { direction: -1 | 1; label: string; disabled: boolean; onPress: () => void }) {
  return (
    <button type="button" aria-label={label} disabled={disabled} onClick={onPress} className="tool-step">
      <span aria-hidden="true">{direction === 1 ? "+" : "−"}</span>
    </button>
  );
}

function Switch({ label, enabled, disabled, onToggle }: { label: string; enabled: boolean; disabled: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      disabled={disabled}
      onClick={onToggle}
      className="tool-switch"
      title="Shows who is speaking before each line of dialogue. The translation itself doesn't change."
    >
      <span>{label}</span>
      <span aria-hidden="true" className="track"><span className="thumb" /></span>
    </button>
  );
}
