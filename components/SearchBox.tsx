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

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return index
      .map((item) => ({ item, score: scoreItem(item, query) }))
      .filter((r) => r.score > -1)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((r) => r.item);
  }, [index, query]);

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

  const expanded = open && results.length > 0;

  return (
    <div className="relative ml-auto w-full max-w-xs">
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
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIdx((i) => Math.min(i + 1, results.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIdx((i) => Math.max(i - 1, 0));
          } else if (e.key === "Enter" && results[activeIdx]) {
            goTo(results[activeIdx]);
          } else if (e.key === "Escape") {
            setOpen(false);
            inputRef.current?.blur();
          }
        }}
        placeholder="Search chapters…"
        aria-label="Search chapters"
        role="combobox"
        aria-expanded={expanded}
        aria-controls="chapter-search-results"
        aria-autocomplete="list"
        aria-activedescendant={expanded ? `chapter-search-option-${activeIdx}` : undefined}
        autoComplete="off"
        className="w-full border-0 border-b border-[var(--rule)] bg-transparent py-1.5 pl-1 pr-9 text-sm text-stone-200 transition-colors placeholder:text-stone-600 hover:border-[var(--rule-strong)] focus:border-amber-200/60 focus:outline-none"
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
      {expanded && (
        <ul
          id="chapter-search-results"
          role="listbox"
          aria-label="Search results"
          className="absolute right-0 z-30 mt-2 max-h-80 w-[min(21rem,calc(100vw-2rem))] overflow-y-auto border border-[var(--rule-strong)] bg-[#191712] shadow-2xl shadow-black/60"
        >
          {results.map((item, i) => (
            <li key={item.href}>
              <button
                type="button"
                id={`chapter-search-option-${i}`}
                role="option"
                aria-selected={i === activeIdx}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActiveIdx(i)}
                onClick={() => goTo(item)}
                className={`block w-full px-3 py-2 text-left text-sm ${
                  i === activeIdx ? "bg-white/10 text-white" : "text-stone-300"
                }`}
              >
                <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-stone-500">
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
