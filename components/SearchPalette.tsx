"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { SearchItem } from "@/lib/chapters";
import { scoreItem } from "@/lib/search";

export default function SearchPalette({ index, onClose }: { index: SearchItem[]; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const typed = !!query.trim();
  const results = useMemo(() => typed ? index.map((item) => ({ item, score: scoreItem(item, query) })).filter((result) => result.score >= 0).sort((a, b) => b.score - a.score).slice(0, 12).map((result) => result.item) : index.slice(0, 8), [index, query, typed]);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    dialog.current?.showModal(); input.current?.focus(); document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; if (previous?.isConnected) previous.focus(); };
  }, []);
  useEffect(() => { list.current?.querySelector(`#search-option-${active}`)?.scrollIntoView({ block: "nearest" }); }, [active]);
  function go(item: SearchItem) { onClose(); router.push(item.href); }
  return <dialog ref={dialog} className="palette" aria-label="Search chapters" onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => {
    if (event.target !== event.currentTarget) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
  }}>
    <div className="palette-field"><input ref={input} type="search" value={query} onChange={(event) => { setQuery(event.target.value); setActive(0); }} onKeyDown={(event) => {
      if (event.key === "ArrowDown" && results.length) { event.preventDefault(); setActive((value) => (value + 1) % results.length); }
      if (event.key === "ArrowUp" && results.length) { event.preventDefault(); setActive((value) => (value - 1 + results.length) % results.length); }
      if (event.key === "Enter" && results[active]) { event.preventDefault(); go(results[active]); }
    }} placeholder="Title, Japanese title, or 7-54B" aria-label="Search chapters" role="combobox" aria-expanded={results.length > 0} aria-controls="search-results" aria-autocomplete="list" aria-activedescendant={results[active] ? `search-option-${active}` : undefined} autoComplete="off" spellCheck={false} />
      <button type="button" className="quiet-button" onClick={onClose}>Close</button>
    </div>
    <div className="palette-list" ref={list}><p className="palette-group">{typed ? `${results.length} ${results.length === 1 ? "match" : "matches"}` : "Browse chapters"}</p>
      <div id="search-results" role="listbox" aria-label="Search results">{results.map((item, position) => <button key={item.href} id={`search-option-${position}`} type="button" role="option" aria-selected={position === active} tabIndex={-1} onClick={() => go(item)} onMouseMove={() => setActive(position)} className="palette-option">
        <span className="opt-title spoiler-title">{item.title}</span><span className="opt-title title-fallback">{item.context}</span>{item.titleJa && <span className="opt-ja spoiler-title" lang="ja">{item.titleJa}</span>}<span className="opt-context">{item.context}</span>
      </button>)}</div>
      {!results.length && <p className="palette-empty">No published chapter matches “{query.trim()}”. Try a title or a number such as 7-54B.</p>}
    </div><p className="palette-foot">↑ ↓ to move · Enter to open · Esc to close</p>
  </dialog>;
}
