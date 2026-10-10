"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { SearchItem } from "@/lib/chapters";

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

/** Command-palette search over every published chapter and IF route. */
export default function SearchPalette({ index, onClose }: { index: SearchItem[]; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const typed = query.trim().length > 0;

  const results = useMemo(() => {
    // Before anything is typed, offer the start of the library to browse.
    if (!typed) return index.slice(0, 8);
    return index
      .map((item) => ({ item, score: scoreItem(item, query) }))
      .filter((r) => r.score > -1)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((r) => r.item);
  }, [index, query, typed]);

  useEffect(() => {
    inputRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, []);

  useEffect(() => {
    listRef.current?.querySelector(`#search-option-${activeIdx}`)?.scrollIntoView({ block: "nearest" });
  }, [activeIdx]);

  function goTo(item: SearchItem) {
    onClose();
    router.push(item.href);
  }

  return (
    <div className="palette-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Search chapters">
        <div className="palette-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveIdx(0); }}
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
                onClose();
              } else if (e.key === "Tab") {
                e.preventDefault();
              }
            }}
            placeholder="Chapter title, or a number like 7-3"
            aria-label="Search chapters"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={results.length ? `search-option-${activeIdx}` : undefined}
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        <div className="palette-list" ref={listRef}>
          {results.length === 0 ? (
            <p className="palette-empty">No chapter titles match “{query.trim()}”. Try part of a title, or an arc and chapter number like 7-3.</p>
          ) : (
            <>
              <p className="palette-group">{typed ? `${results.length} ${results.length === 1 ? "match" : "matches"}` : "Start of the library"}</p>
              <div id="search-results" role="listbox" aria-label="Search results">
                {results.map((item, i) => (
                  <button
                    key={item.href}
                    type="button"
                    id={`search-option-${i}`}
                    role="option"
                    aria-selected={i === activeIdx}
                    tabIndex={-1}
                    onClick={() => goTo(item)}
                    onMouseMove={() => setActiveIdx(i)}
                    className="palette-option"
                  >
                    <span className="opt-title">{item.title}</span>
                    {item.titleJa ? <span className="opt-ja" lang="ja">{item.titleJa}</span> : <span />}
                    <span className="opt-context">{item.context}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        <p className="palette-foot" aria-hidden="true">Arrow keys to move, <kbd>Enter</kbd> to open, <kbd>Esc</kbd> to close.</p>
      </div>
    </div>
  );
}
