"use client";

import { useEffect, useRef } from "react";

/**
 * Reader-only behaviour for the site header: it slides away while the reader
 * scrolls down through the prose and comes back on any scroll up, and while it
 * is back it carries a hairline of how far through the chapter they are. Both
 * are driven by attributes on <html> (see `.site-header` in globals.css).
 */
export default function ReaderChrome() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const html = document.documentElement;
    const header = document.querySelector<HTMLElement>(".site-header");
    // Next can keep an inactive page's DOM around, so find this page's prose from here.
    const prose = marker.current?.closest(".reader")?.querySelector<HTMLElement>(".prose-body");
    if (!header || !prose) return;
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      const proseTop = prose.getBoundingClientRect().top + y;
      const past = y > proseTop - header.offsetHeight;
      if (!past || header.contains(document.activeElement)) html.removeAttribute("data-header-hidden");
      else if (dy > 2) html.setAttribute("data-header-hidden", "");
      else if (dy < -2) html.removeAttribute("data-header-hidden");
      html.toggleAttribute("data-reading", past);
      const span = Math.max(1, prose.offsetHeight - window.innerHeight);
      html.style.setProperty("--read-progress", String(Math.min(1, Math.max(0, (y - proseTop + header.offsetHeight) / span))));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const onFocus = () => html.removeAttribute("data-header-hidden");

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", onFocus);
      html.removeAttribute("data-header-hidden");
      html.removeAttribute("data-reading");
      html.style.removeProperty("--read-progress");
    };
  }, []);
  return <span ref={marker} hidden />;
}
