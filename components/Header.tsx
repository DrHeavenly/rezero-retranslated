import Link from "next/link";
import { getSearchIndex } from "@/lib/chapters";
import { getIfSearchIndex } from "@/lib/ifStories";
import SearchBox from "@/components/SearchBox";
import WipBadge from "@/components/WipBadge";
import { SOURCE_WORK_URL } from "@/lib/source";

/** The site's own four-pointed device, at wordmark scale. */
function Mark() {
  return (
    <svg
      viewBox="0 0 100 100"
      width={17}
      height={17}
      aria-hidden="true"
      className="shrink-0 text-accent/80"
      fill="currentColor"
    >
      <path d="M50 6 Q56 44 94 50 Q56 56 50 94 Q44 56 6 50 Q44 44 50 6 Z" />
    </svg>
  );
}

export default function Header() {
  const ifIndex = getIfSearchIndex();
  const index = [...getSearchIndex(), ...ifIndex];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-paper/90 backdrop-blur-sm">
      <nav
        aria-label="Primary"
        className="relative mx-auto flex h-[var(--header-h)] max-w-5xl items-center gap-2.5 px-4 sm:gap-5 sm:px-6"
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 font-serif text-[0.9375rem] tracking-wide text-ink transition-colors hover:text-ink"
        >
          <Mark />
          <span className="hidden sm:inline">Re:Zero Re:Translated</span>
          <span className="sm:hidden">Re:Zero</span>
        </Link>
        {ifIndex.length > 0 && (
          <Link
            href="/if"
            className="hidden shrink-0 items-center gap-1.5 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-faint transition-colors hover:text-accent/80 lg:inline-flex"
          >
            IF Routes
            <WipBadge />
          </Link>
        )}
        <Link
          href="/compare"
          className="hidden shrink-0 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-faint transition-colors hover:text-accent/80 lg:inline"
        >
          Comparisons
        </Link>
        <Link
          href="/about"
          className="hidden shrink-0 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-faint transition-colors hover:text-accent/80 lg:inline"
        >
          About
        </Link>
        {/* The Japanese web novel this whole project is translated from. */}
        <a
          href={SOURCE_WORK_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="Read the original Japanese web novel on 小説家になろう"
          className="hidden shrink-0 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-faint transition-colors hover:text-accent/80 lg:inline"
        >
          Japanese Source ↗
        </a>
        {/* Not `relative`: the panel below anchors to the nav instead, so on a
            phone it spans the screen rather than hanging off the left edge. */}
        <details className="shrink-0 lg:hidden">
          <summary className="-my-2 flex cursor-pointer list-none items-center py-2 font-sans text-[0.625rem] uppercase tracking-[0.14em] text-faint marker:content-none [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute left-0 top-[calc(100%+0.5rem)] z-40 w-full max-w-sm border border-[var(--rule-strong)] bg-[var(--raised)] py-1.5 shadow-2xl shadow-black/30">
            {ifIndex.length > 0 && (
              <Link href="/if" className="flex items-center justify-between gap-2 px-4 py-3 text-xs text-body hover:bg-[var(--hover)] hover:text-accent">
                IF Routes
                <WipBadge />
              </Link>
            )}
            <Link href="/compare" className="block px-4 py-3 text-xs text-body hover:bg-[var(--hover)] hover:text-accent">
              Comparisons
            </Link>
            <Link href="/about" className="block px-4 py-3 text-xs text-body hover:bg-[var(--hover)] hover:text-accent">
              About
            </Link>
            <a
              href={SOURCE_WORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-t border-[var(--rule)] px-4 py-3 text-xs text-muted hover:bg-[var(--hover)] hover:text-accent"
            >
              Japanese Source ↗
            </a>
          </div>
        </details>
        <div className="ml-auto min-w-0 flex-1">
          <SearchBox index={index} />
        </div>
      </nav>
    </header>
  );
}
