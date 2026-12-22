"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { SearchItem } from "@/lib/chapters";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { searchText, warmTextSearch, type TextHit } from "@/lib/fullTextSearch";
import { useLastRead } from "@/lib/readingProgress";

// The title index is a static file (app/search-index.json), fetched once on first open.
let titleIndex: Promise<SearchItem[]> | null = null;
function loadTitleIndex(): Promise<SearchItem[]> {
  titleIndex ??= fetch("/search-index.json")
    .then((response) => (response.ok ? response.json() : []))
    .catch(() => {
      titleIndex = null;
      return [];
    });
  return titleIndex;
}

/** Fetches the chapter titles, all that opening the palette needs. */
export function warmTitles() {
  loadTitleIndex();
}

/** Fetches everything a search needs before the palette opens. */
export function warm() {
  warmTitles();
  warmTextSearch();
}

type Option = { kind: "title"; item: SearchItem } | { kind: "text"; hit: TextHit };
const optionHref = (option: Option) => (option.kind === "title" ? option.item.href : option.hit.href);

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

/** Command-palette search: chapter titles and numbers first, then matches in the text. */
export default function SearchPalette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [index, setIndex] = useState<SearchItem[]>([]);
  const [query, setQuery] = useState("");
  const [textHits, setTextHits] = useState<{ query: string; hits: TextHit[] }>({ query: "", hits: [] });
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const trimmed = query.trim();
  const typed = trimmed.length > 0;
  // Where the reader is in the library, or -1 for a first visit.
  const last = useLastRead();
  const place = index.findIndex((item) => item.href === last?.href);

  useEffect(() => {
    let live = true;
    loadTitleIndex().then((items) => { if (live) setIndex(items); });
    return () => { live = false; };
  }, []);

  const titles = useMemo(() => {
    // Before anything is typed, offer the chapters from the reader's place on,
    // or the last eight when the place is nearer the end than that.
    if (!typed) {
      const from = Math.max(0, Math.min(place, index.length - 8));
      return index.slice(from, from + 8);
    }
    return index
      .map((item) => ({ item, score: scoreItem(item, query) }))
      .filter((r) => r.score > -1)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((r) => r.item);
  }, [index, query, typed, place]);

  // Full-text matches, for queries long enough to mean something.
  useEffect(() => {
    if (trimmed.length < 3) return;
    let live = true;
    const timer = setTimeout(() => {
      searchText(trimmed).then((hits) => { if (live) setTextHits({ query: trimmed, hits }); });
    }, 160);
    return () => { live = false; clearTimeout(timer); };
  }, [trimmed]);
  const hits = trimmed.length >= 3 && textHits.query === trimmed ? textHits.hits : [];
  const searching = trimmed.length >= 3 && textHits.query !== trimmed;

  const options: Option[] = useMemo(() => [
    ...titles.map((item) => ({ kind: "title" as const, item })),
    ...hits.map((hit) => ({ kind: "text" as const, hit })),
  ], [titles, hits]);

  useEffect(() => {
    inputRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, []);

  useEffect(() => {
    listRef.current?.querySelector(`#search-option-${activeIdx}`)?.scrollIntoView({ block: "nearest" });
  }, [activeIdx]);

  function goTo(option: Option) {
    onClose();
    router.push(optionHref(option));
  }

  const titleCount = options.filter((o) => o.kind === "title").length;
  const empty = typed && options.length === 0 && !searching;

  return (
    <div className="palette-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Search chapters">
        <div className="palette-field">
          <SearchIcon />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveIdx(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" && options.length) {
                e.preventDefault();
                setActiveIdx((i) => (i + 1) % options.length);
              } else if (e.key === "ArrowUp" && options.length) {
                e.preventDefault();
                setActiveIdx((i) => (i - 1 + options.length) % options.length);
              } else if (e.key === "Enter" && options[activeIdx]) {
                goTo(options[activeIdx]);
              } else if (e.key === "Escape") {
                onClose();
              } else if (e.key === "Tab") {
                e.preventDefault();
              }
            }}
            placeholder="Title, number (7-3), or words from the text"
            aria-label="Search chapters"
            role="combobox"
            aria-expanded={options.length > 0}
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={options.length ? `search-option-${activeIdx}` : undefined}
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" className="icon-btn" tabIndex={-1} aria-label="Close search" onClick={onClose}><CloseIcon /></button>
        </div>
        <div className="palette-list" ref={listRef}>
          {empty ? (
            <p className="palette-empty">Nothing matches “{trimmed}”.</p>
          ) : (
            <div id="search-results" role="listbox" aria-label="Search results">
              {options.map((option, i) => (
                <div key={`${option.kind}:${optionHref(option)}`} role="presentation">
                  {i === 0 && option.kind === "title" && <p className="palette-group" role="presentation">{typed ? "Chapters" : place > 0 ? "Near where you are" : "Start of the library"}</p>}
                  {i === titleCount && option.kind === "text" && <p className="palette-group" role="presentation">In the text</p>}
                  <button
                    type="button"
                    id={`search-option-${i}`}
                    role="option"
                    aria-selected={i === activeIdx}
                    tabIndex={-1}
                    onClick={() => goTo(option)}
                    onMouseMove={() => setActiveIdx(i)}
                    className="palette-option"
                  >
                    {option.kind === "title" ? (
                      <>
                        <span className="opt-title">{option.item.title}</span>
                        <span className="opt-context">{option.item.context}</span>
                      </>
                    ) : (
                      <>
                        <span className="opt-title">{option.hit.title}</span>
                        <span className="opt-context">{option.hit.context}</span>
                        {/* Pagefind escapes the text; the only markup is <mark>. */}
                        <span className="opt-excerpt" dangerouslySetInnerHTML={{ __html: option.hit.excerpt }} />
                      </>
                    )}
                  </button>
                </div>
              ))}
              {searching && <p className="palette-group" role="presentation">Searching the text…</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
