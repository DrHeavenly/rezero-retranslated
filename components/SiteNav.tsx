"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SearchBox from "@/components/SearchBox";
import type { SearchItem } from "@/lib/chapters";
import { SOURCE_WORK_URL } from "@/lib/source";

const tabs = [
  { href: "/", label: "Library" },
  { href: "/if", label: "IF routes" },
  { href: "/compare", label: "Comparisons" },
  { href: "/about", label: "Info" },
];

export default function SiteNav({ index }: { index: SearchItem[] }) {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === "dark"); }, []);
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("rezero-theme", next ? "dark" : "light"); } catch { /* preferences are optional */ }
  }
  return (
    <div className="nav-shell glass">
      <Link href="/" className="wordmark" aria-label="Re:Zero Re:Translated — library">
        <span className="brand-mark" aria-hidden="true">✧</span>
        <span>Re:Zero <span className="wordmark-sub">Re:Translated</span></span>
      </Link>
      <nav className="site-tabs" aria-label="Primary">
        {tabs.map(({ href, label }) => {
          const active = pathname === href || (href === "/" && pathname.startsWith("/arc/")) || (href === "/if" && pathname.startsWith("/if/"));
          return <Link key={href} href={href} className={active ? "site-tab active" : "site-tab"} aria-current={active ? "page" : undefined}>{label}</Link>;
        })}
      </nav>
      <div className="nav-actions">
        <button type="button" className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} title={`Switch to ${dark ? "light" : "dark"} theme`}>
          {dark ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/></svg>}
        </button>
        <a className="source-button" href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">Original Japanese <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
      </div>
      {index.length > 0 && <div className="nav-search"><SearchBox index={index} /></div>}
    </div>
  );
}
