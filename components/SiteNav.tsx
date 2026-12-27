"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ReadingOptions from "@/components/ReadingOptions";
import { SearchIcon } from "@/components/icons";

// Loaded on the first sign of a search, so other pages don't carry it.
const loadPalette = () => import("@/components/SearchPalette");
const SearchPalette = dynamic(loadPalette, { ssr: false });
const warmSearch = () => { loadPalette().then((palette) => palette.warm()); };

/** `showIf` is false while no IF route is published, so the nav doesn't lead to an empty page. */
export default function SiteNav({ showIf }: { showIf: boolean }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  // Once the page has settled, fetch the palette and its titles, so the keyboard
  // shortcuts, which give no warning, open it at once too.
  useEffect(() => {
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const timer = setTimeout(() => { loadPalette().then((palette) => palette.warmTitles(), () => {}); }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // "/" and ⌘K/Ctrl-K open search from anywhere, so a reader deep in a chapter
  // can look one up without reaching for the mouse.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const slash = e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey;
      const cmdK = e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey);
      if (!slash && !cmdK) return;
      const el = document.activeElement as HTMLElement | null;
      const typing = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el?.isContentEditable === true;
      if (slash && typing) return;
      e.preventDefault();
      setSearchOpen(true);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="wordmark" aria-label="Re:Zero Re:Translated, home">Re:Zero <span>Re:Translated</span></Link>
        {/* Filled by ReaderChrome once a chapter's prose begins. */}
        <div id="header-place" className="header-place" />
        <nav aria-label="Main">
          {showIf && <Link href="/if" className="nav-link nav-if" aria-current={current("/if")}>IF routes</Link>}
          <Link href="/about" className="nav-link nav-about" aria-current={current("/about")}>About</Link>
        </nav>
        <button type="button" className="icon-btn" onPointerEnter={warmSearch} onTouchStart={warmSearch} onFocus={warmSearch} onClick={() => setSearchOpen(true)} aria-label="Search chapters" aria-haspopup="dialog" title="Search (press /)">
          <SearchIcon />
        </button>
        <ReadingOptions />
      </div>
      <span className="read-progress" aria-hidden="true"><span /></span>
      {searchOpen && <SearchPalette onClose={() => setSearchOpen(false)} />}
    </header>
  );
}
