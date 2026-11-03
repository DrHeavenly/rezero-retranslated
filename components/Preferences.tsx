"use client";

import { useEffect, useState } from "react";
import { setHideTitles, useHideTitles, useLineHeight, useReadingFont, useReadingWidth, useTextZoom, useTheme } from "@/lib/readingPrefs";

export function PreferenceSync() {
  const zoom = useTextZoom();
  const font = useReadingFont();
  const spacing = useLineHeight();
  const width = useReadingWidth();
  const theme = useTheme();
  const hidden = useHideTitles();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.style.setProperty("--text-zoom", String(zoom));
    root.style.setProperty("--reading-line-height", String(spacing));
    root.style.setProperty("--reading-width", `${width}rem`);
    root.dataset.readingFont = font;
    root.dataset.hideTitles = String(hidden);
  }, [zoom, font, spacing, width, hidden, ready]);
  useEffect(() => {
    if (!ready) return;
    const update = () => { document.documentElement.dataset.theme = theme === "system" ? matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : theme; };
    update();
    if (theme !== "system") return;
    const media = matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [theme, ready]);
  return null;
}

export function SpoilerToggle() {
  const hidden = useHideTitles();
  return <button type="button" className="quiet-button spoiler-toggle" aria-pressed={hidden} onClick={() => setHideTitles(!hidden)}>{hidden ? "Show chapter titles" : "Hide chapter titles"}</button>;
}

export function ChapterTitle({ title, fallback, japanese, className = "" }: { title: string; fallback: string; japanese?: string; className?: string }) {
  return <span className={className}><span className="spoiler-title">{title}{japanese && <span className="toc-ja" lang="ja">{japanese}</span>}</span><span className="title-fallback">{fallback}</span></span>;
}
