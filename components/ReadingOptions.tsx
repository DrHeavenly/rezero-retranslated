"use client";

import { useEffect, useRef, useState } from "react";
import { setDialogueAssist, setHideTitles, setLineHeight, setReadingFont, setReadingWidth, setTextZoom, setTheme,
  useDialogueAssist, useHideTitles, useLineHeight, useReadingFont, useReadingWidth, useTextZoom, useTheme, TEXT_ZOOM_MAX, TEXT_ZOOM_MIN, type Theme } from "@/lib/readingPrefs";

export default function ReadingOptions({ hasSpeakerMap = false }: { hasSpeakerMap?: boolean }) {
  const zoom = useTextZoom(), font = useReadingFont(), spacing = useLineHeight(), width = useReadingWidth(), theme = useTheme(), spoilers = useHideTitles(), dialogue = useDialogueAssist();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    dialog.current?.showModal(); document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; trigger.current?.focus(); };
  }, [open]);
  return <>
    <button ref={trigger} type="button" className="quiet-button settings-trigger" onClick={() => setOpen(true)} aria-label="Reading settings" aria-haspopup="dialog"><span aria-hidden="true">Aa</span> <span>Reading settings</span></button>
    {open && <dialog ref={dialog} className="reader-settings" aria-labelledby="settings-title" onCancel={(event) => { event.preventDefault(); setOpen(false); }}>
      <div className="dialog-heading"><h2 id="settings-title">Reading settings</h2><button type="button" className="quiet-button" onClick={() => setOpen(false)}>Close</button></div>
      <div className="settings-grid">
        <div className="size-setting"><span>Text size</span><div className="tool"><button type="button" className="tool-step" aria-label="Smaller text" disabled={zoom <= TEXT_ZOOM_MIN} onClick={() => setTextZoom(zoom - .1)}>−</button><output>{Math.round(zoom * 100)}%</output><button type="button" className="tool-step" aria-label="Larger text" disabled={zoom >= TEXT_ZOOM_MAX} onClick={() => setTextZoom(zoom + .1)}>+</button></div></div>
        <label>Typeface<select value={font} onChange={(event) => setReadingFont(event.target.value as "serif" | "sans")}><option value="serif">Serif</option><option value="sans">Sans serif</option></select></label>
        <label>Line spacing<select value={spacing} onChange={(event) => setLineHeight(Number(event.target.value))}><option value={1.5}>Compact</option><option value={1.72}>Comfortable</option><option value={2}>Spacious</option></select></label>
        <label>Column width<select value={width} onChange={(event) => setReadingWidth(Number(event.target.value))}><option value={34}>Narrow</option><option value={42}>Standard</option><option value={50}>Wide</option></select></label>
        <label>Theme<select value={theme} onChange={(event) => setTheme(event.target.value as Theme | "system")}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option><option value="warm">Warm</option></select></label>
        <label className="setting-check"><input type="checkbox" checked={spoilers} onChange={(event) => setHideTitles(event.target.checked)} />Hide chapter titles while browsing</label>
        {hasSpeakerMap && <label className="setting-check"><input type="checkbox" checked={dialogue} onChange={(event) => setDialogueAssist(event.target.checked)} />Show who’s speaking</label>}
      </div>
      <button type="button" className="quiet-button" onClick={() => { setTextZoom(1); setReadingFont("serif"); setLineHeight(1.72); setReadingWidth(42); }}>Reset text settings</button>
    </dialog>}
  </>;
}
