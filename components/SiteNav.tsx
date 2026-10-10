"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SearchPalette from "@/components/SearchPalette";
import Star from "@/components/art/Star";
import type { SearchItem } from "@/lib/chapters";

const tabs = [
  { href: "/", label: "Library" },
  { href: "/if", label: "IF Routes" },
  { href: "/compare", label: "Compare" },
  { href: "/about", label: "About" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/" || pathname.startsWith("/arc/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteNav({ index }: { index: SearchItem[] }) {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === "dark"); }, []);

  // "/" and ⌘K/Ctrl-K open search from anywhere, so a reader deep in a chapter
  // can look one up without reaching for the mouse.
  useEffect(() => {
    if (!index.length) return;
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
  }, [index.length]);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("rezero-theme", next ? "dark" : "light"); } catch { /* preferences are optional */ }
  }

  const links = tabs.map(({ href, label }) => {
    const active = isActive(pathname, href);
    return <Link key={href} href={href} className="nav-link" aria-current={active ? "page" : undefined}>{label}</Link>;
  });

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="wordmark" aria-label="Re:Zero Re:Translated — library">
          <Star className="wordmark-star" />
          <span className="wordmark-text">Re:Zero<em>Re:Translated</em></span>
        </Link>
        <nav className="site-nav" aria-label="Primary">{links}</nav>
        <div className="header-actions">
          {index.length > 0 && (
            <button type="button" className="search-trigger" onClick={() => setSearchOpen(true)} aria-label="Search chapters" aria-haspopup="dialog">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
              <span className="search-text">Search chapters</span>
              <kbd aria-hidden="true">/</kbd>
            </button>
          )}
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} title={`Switch to ${dark ? "light" : "dark"} theme`}>
            {dark
              ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2m0 15v2M2.5 12h2m15 0h2M5.3 5.3l1.4 1.4m10.6 10.6 1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></svg>
              : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" /></svg>}
          </button>
        </div>
      </div>
      <nav className="mobile-nav" aria-label="Primary">{links}</nav>
      {searchOpen && <SearchPalette index={index} onClose={() => setSearchOpen(false)} />}
    </header>
  );
}
