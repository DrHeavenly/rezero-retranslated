"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SearchPalette from "@/components/SearchPalette";

const TABS = [
  { href: "/", label: "Library" },
  { href: "/if", label: "IF routes" },
  { href: "/about", label: "About" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/" || pathname.startsWith("/arc/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** `showIf` is false while no IF route is published, so the nav doesn't lead to an empty page. */
export default function SiteNav({ showIf }: { showIf: boolean }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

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

  const tabs = showIf ? TABS : TABS.filter((tab) => tab.href !== "/if");
  const links = tabs.map(({ href, label }) => (
    <Link key={href} href={href} className="nav-link" aria-current={isActive(pathname, href) ? "page" : undefined}>{label}</Link>
  ));

  return (
    <>
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="wordmark" aria-label="Re:Zero Re:Translated, home">
          {/* 訳: "translation", in a single manuscript square. */}
          <span className="wordmark-seal" lang="ja" aria-hidden="true">訳</span>
          <span className="wordmark-name">Re:Zero <span>Re:Translated</span></span>
        </Link>
        <nav className="site-nav" aria-label="Main">{links}</nav>
        <div className="header-actions">
          <button type="button" className="search-trigger" onClick={() => setSearchOpen(true)} aria-label="Search chapters" aria-haspopup="dialog">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
            <span className="search-text">Search</span>
            <kbd aria-hidden="true">/</kbd>
          </button>
        </div>
      </div>
      <span className="read-progress" aria-hidden="true" />
      {searchOpen && <SearchPalette onClose={() => setSearchOpen(false)} />}
    </header>
    {/* Below the header rather than inside it, so on phones it scrolls away
        instead of holding a second row of the screen while reading. */}
    <nav className="mobile-nav" aria-label="Main">{links}</nav>
    </>
  );
}
