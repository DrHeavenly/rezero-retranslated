"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  FACES,
  THEMES,
  THEME_COLOR,
  TEXT_ZOOM_MAX,
  TEXT_ZOOM_MIN,
  TEXT_ZOOM_STEP,
  keepPlace,
  setDialogueAttribution,
  setFace,
  setTextZoom,
  setTheme,
  useDialogueAttribution,
  useFace,
  useTextZoom,
  useTheme,
} from "@/lib/readingPrefs";
import { useDismiss } from "@/lib/useDismiss";

/* Reading settings behind the "Aa" button in the header, so they are one tap away
   from any line of a chapter. All of them are presentation only. The pre-paint
   script in the root layout applies the saved values before the first frame;
   these effects keep <html> in step when they change. */

export default function ReadingOptions() {
  const id = useId();
  const attribution = useDialogueAttribution();
  const zoom = useTextZoom();
  const theme = useTheme();
  const face = useFace();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.documentElement.style.setProperty("--text-zoom", String(zoom));
  }, [zoom]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-dialogue-attribution", attribution);
  }, [attribution]);

  useEffect(() => {
    if (face === "sans") document.documentElement.dataset.face = face;
    else delete document.documentElement.dataset.face;
  }, [face]);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === "auto") delete html.dataset.theme;
    else html.dataset.theme = theme;
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
      meta.content = THEME_COLOR[theme !== "auto" ? theme : meta.media.includes("dark") ? "dark" : "light"];
    });
  }, [theme]);

  useDismiss(open, useCallback(() => setOpen(false), []), root, trigger);

  return (
    <div className="aa" ref={root}>
      <button ref={trigger} type="button" className="icon-btn" aria-expanded={open} aria-controls={`${id}-panel`} onClick={() => setOpen(!open)}>
        <span className="aa-glyph" aria-hidden="true">Aa</span>
        <span className="sr-only">Reading settings</span>
      </button>
      <div id={`${id}-panel`} className="aa-panel" role="group" aria-label="Reading settings" hidden={!open}>
        <div className="themes" role="group" aria-label="Theme">
          {THEMES.map((option) => (
            <button key={option.value} type="button" aria-pressed={mounted && theme === option.value} onClick={() => setTheme(option.value)}>
              <span className={`theme-chip chip-${option.value}`} aria-hidden="true">Aa</span>
              {option.label}
            </button>
          ))}
        </div>
        <div className="aa-row">
          <span>Text size</span>
          <span className="segments">
            <button type="button" aria-label="Smaller text" disabled={!mounted || zoom <= TEXT_ZOOM_MIN} onClick={() => keepPlace(() => setTextZoom(zoom - TEXT_ZOOM_STEP))}>−</button>
            <span aria-live="polite" className="size-value">{mounted ? `${Math.round(zoom * 100)}%` : "100%"}</span>
            <button type="button" aria-label="Larger text" disabled={!mounted || zoom >= TEXT_ZOOM_MAX} onClick={() => keepPlace(() => setTextZoom(zoom + TEXT_ZOOM_STEP))}>+</button>
          </span>
        </div>
        <div className="aa-row">
          <span id={`${id}-face`}>Typeface</span>
          <span className="segments" role="group" aria-labelledby={`${id}-face`}>
            {FACES.map((option) => (
              <button key={option.value} type="button" aria-pressed={mounted && face === option.value} style={{ fontFamily: `var(--font-${option.value})` }} onClick={() => keepPlace(() => setFace(option.value))}>
                {option.label}
              </button>
            ))}
          </span>
        </div>
        {/* Shown only in a chapter that has a speaker map (see ReaderChrome). */}
        <button type="button" role="switch" className="aa-switch" aria-checked={mounted && attribution} disabled={!mounted} onClick={() => keepPlace(() => setDialogueAttribution(!attribution))}>
          Dialogue Attribution
          <span className="track" aria-hidden="true"><span className="thumb" /></span>
        </button>
      </div>
    </div>
  );
}
