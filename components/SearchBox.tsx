"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { SearchItem } from "@/lib/chapters";
import WipBadge from "@/components/WipBadge";

function scoreItem(item: SearchItem, query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return -1;

  // "6-3", "6.3", "arc 6 ch 3" style lookups by arc/number (arc content only).
  const pair = q.match(/(\d+)\D+(\d+)/);
  if (pair && item.arc !== undefined && item.number !== undefined) {
    const [, a, n] = pair;
    if (item.arc === parseInt(a, 10) && item.number === parseInt(n, 10)) return 100;
  }

  const haystacks = [
    item.arc !== undefined ? `arc ${item.arc}` : "",
    item.arc !== undefined ? `${item.arc}` : "",
    item.kind ?? "",
    item.kindLabel.toLowerCase(),
    item.number !== undefined ? `chapter ${item.number}` : "",
    item.number !== undefined ? `interlude ${item.number}` : "",
    item.context.toLowerCase(),
    item.title.toLowerCase(),
    item.heading.toLowerCase(),
  ].filter(Boolean);

  for (const haystack of haystacks) {
    if (haystack === q) return 90;
  }
  for (const haystack of haystacks) {
    const idx = haystack.indexOf(q);
    if (idx !== -1) return 50 - idx;
  }
  return -1;
}

export default function SearchBox({ index }: { index: SearchItem[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return index
      .map((item) => ({ item, score: scoreItem(item, query) }))
      .filter((r) => r.score > -1)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((r) => r.item);
  }, [index, query]);

  // The full placeholder does not fit the field on the narrowest phones, where
  // it would sit clipped mid-word. Resolved after mount, so the markup this
  // renders on the server matches what hydrates.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 380px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Keep the keyboard-selected row inside the scrollable panel.
  useEffect(() => {
    listRef.current?.children[activeIdx]?.scrollIntoView({ block: "nearest" });
  }, [activeIdx]);

  // "/" and ⌘K/Ctrl-K jump to the search field from anywhere, so a reader deep
  // in a chapter can look one up without reaching for the mouse.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const slash = e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey;
      const cmdK = e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey);
      if (!slash && !cmdK) return;

      const el = document.activeElement as HTMLElement | null;
      const typing =
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        el?.isContentEditable === true;
      if (slash && typing) return;

      e.preventDefault();
      inputRef.current?.focus();
      inputRef.current?.select();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  function goTo(item: SearchItem) {
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
    router.push(item.href);
  }

  const typed = query.trim().length > 0;
  const expanded = open && results.length > 0;
  // The panel also shows the empty state, so a query that matches nothing reads
  // as "no matches" rather than as the dropdown flickering out.
  const showPanel = open && typed;

  return (
    <div
      className="relative ml-auto w-full max-w-xs"
      // Closing on focus leaving the whole widget — rather than on a timeout
      // after the input blurs — means a click on a result is never a race.
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <input
        ref={inputRef}
        id="chapter-search"
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActiveIdx(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && results.length) {
            e.preventDefault();
            setActiveIdx((i) => (i + 1) % results.length);
          } else if (e.key === "ArrowUp" && results.length) {
            e.preventDefault();
            setActiveIdx((i) => (i - 1 + results.length) % results.length);
          } else if (e.key === "Enter" && results[activeIdx]) {
            goTo(results[activeIdx]);
          } else if (e.key === "Escape") {
            setOpen(false);
            inputRef.current?.blur();
          }
        }}
        placeholder={narrow ? "Search…" : "Search chapters…"}
        aria-label="Search chapters"
        role="combobox"
        aria-expanded={showPanel}
        aria-controls="chapter-search-results"
        aria-autocomplete="list"
        aria-activedescendant={expanded ? `chapter-search-option-${activeIdx}` : undefined}
        autoComplete="off"
        // `text-base` below the sm breakpoint on purpose: iOS Safari zooms the
        // whole page in when a focused field is under 16px, which is what made
        // the layout jump out of the viewport on a phone.
        className="w-full border-0 border-b border-[var(--rule)] bg-transparent py-2 pl-1 pr-9 text-base text-stone-200 transition-colors placeholder:text-stone-600 hover:border-[var(--rule-strong)] focus:border-amber-200/60 focus:outline-none sm:py-1.5 sm:text-sm"
      />
      {/* Shortcut hint, hidden once the field is in use so it never overlaps text. */}
      {!query && (
        <kbd
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 border border-[var(--rule)] px-1.5 py-0.5 font-sans text-[0.625rem] text-stone-600 sm:block"
        >
          /
        </kbd>
      )}
      {showPanel && (
        <ul
          ref={listRef}
          id="chapter-search-results"
          role="listbox"
          aria-label="Search results"
          className="absolute right-0 top-[calc(100%+0.5rem)] z-30 max-h-[min(24rem,60vh)] w-[max(100%,min(22rem,calc(100vw-2rem)))] overflow-y-auto overscroll-contain border border-[var(--rule-strong)] bg-[var(--paper-raised)] shadow-2xl shadow-black/60"
        >
          {results.length === 0 && (
            <li className="px-3 py-3 text-sm text-stone-500">No chapters match “{query.trim()}”.</li>
          )}
          {results.map((item, i) => (
            <li key={item.href} className="border-t border-[var(--rule)] first:border-t-0">
              <button
                type="button"
                id={`chapter-search-option-${i}`}
                role="option"
                aria-selected={i === activeIdx}
                // Select on press rather than on click: the row commits the
                // moment the pointer goes down, including on touch.
                onPointerDown={(e) => {
                  e.preventDefault();
                  goTo(item);
                }}
                onMouseEnter={() => setActiveIdx(i)}
                className={`block w-full cursor-pointer px-3 py-2.5 text-left text-sm transition-colors ${
                  i === activeIdx ? "bg-white/[0.07] text-white" : "text-stone-300"
                }`}
              >
                <div className="flex items-center gap-2 text-[0.625rem] uppercase tracking-[0.14em] text-stone-500">
                  {item.context}
                  {item.context === "IF Story" && <WipBadge />}
                </div>
                <div className="truncate">{item.title}</div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
