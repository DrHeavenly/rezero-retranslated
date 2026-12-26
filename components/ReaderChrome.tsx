"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BackIcon } from "@/components/icons";

/**
 * Reader-only behaviour for the site header. Once the prose begins, the header
 * names the chapter, links back to its place in the list and says how long is
 * left; it slides away while the reader scrolls down and comes back on any
 * scroll up. Driven by attributes on <html> (see `.site-header` in globals.css).
 */
export default function ReaderChrome({ title, backHref, backLabel, minutes, hasSpeakers, nextHref }: { title: string; backHref: string; backLabel: string; minutes: number; hasSpeakers: boolean; nextHref?: string }) {
  const router = useRouter();
  const marker = useRef<HTMLSpanElement>(null);
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const [left, setLeft] = useState(minutes);

  useEffect(() => {
    const html = document.documentElement;
    const header = document.querySelector<HTMLElement>(".site-header");
    // Next can keep an inactive page's DOM around, so find this page's prose from here.
    const prose = marker.current?.closest(".reader")?.querySelector<HTMLElement>(".prose-body");
    if (!header || !prose) return;
    setSlot(document.getElementById("header-place"));
    html.toggleAttribute("data-has-speakers", hasSpeakers);
    const bar = header.querySelector<HTMLElement>(".read-progress > span");
    let lastY = window.scrollY;
    let frame = 0;
    let nextLoaded = false;

    const update = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      const proseTop = prose.getBoundingClientRect().top + y;
      const past = y > proseTop - header.offsetHeight;
      const held = header.querySelector(":focus-visible") !== null || header.querySelector('[aria-expanded="true"]') !== null;
      if (!past || held) html.removeAttribute("data-header-hidden");
      else if (dy > 2) html.setAttribute("data-header-hidden", "");
      else if (dy < -2) html.removeAttribute("data-header-hidden");
      html.toggleAttribute("data-reading", past);
      const span = Math.max(1, prose.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (y - proseTop + header.offsetHeight) / span));
      if (bar) bar.style.transform = `scaleX(${progress})`;
      // Halfway in, the reader will likely want the next chapter: have it ready.
      if (nextHref && !nextLoaded && progress > 0.5) {
        nextLoaded = true;
        router.prefetch(nextHref);
      }
      setLeft(Math.ceil(minutes * (1 - progress)));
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
      html.removeAttribute("data-has-speakers");
    };
  }, [minutes, hasSpeakers, nextHref, router]);

  return (
    <>
      <span ref={marker} hidden />
      {slot && createPortal(
        <>
          <Link className="place-back" href={backHref}><BackIcon />{backLabel}</Link>
          <span className="place-title">{title}</span>
          <span className="place-left">{left > 0 ? `${left} min left` : "Finished"}</span>
        </>,
        slot,
      )}
    </>
  );
}
