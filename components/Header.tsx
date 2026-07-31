import Link from "next/link";
import { getSearchIndex } from "@/lib/chapters";
import { getIfSearchIndex } from "@/lib/ifStories";
import SearchBox from "@/components/SearchBox";
import { SOURCE_WORK_URL } from "@/lib/source";

/** The site's own four-pointed device, at wordmark scale. */
function Mark() {
  return (
    <svg
      viewBox="0 0 100 100"
      width={17}
      height={17}
      aria-hidden="true"
      className="shrink-0 text-amber-200/70"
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
    <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[#14130f]/92 backdrop-blur-sm">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[var(--header-h)] max-w-5xl items-center gap-3 px-4 sm:gap-5 sm:px-6"
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 font-serif text-[0.9375rem] tracking-wide text-stone-200 transition-colors hover:text-white"
        >
          <Mark />
          <span className="hidden sm:inline">Re:Zero Re:Translated</span>
          <span className="sm:hidden">Re:Zero</span>
        </Link>
        {ifIndex.length > 0 && (
          <Link
            href="/if"
            className="hidden shrink-0 items-center gap-1.5 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-stone-500 transition-colors hover:text-amber-200/80 sm:inline-flex"
          >
            IF Routes
            <span className="rounded-sm border border-amber-400/50 bg-amber-400/10 px-1 py-px text-[0.5625rem] font-semibold tracking-[0.12em] text-amber-300">
              WIP
            </span>
          </Link>
        )}
        <Link
          href="/compare"
          className="hidden shrink-0 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-stone-500 transition-colors hover:text-amber-200/80 md:inline"
        >
          Comparisons
        </Link>
        <Link
          href="/about"
          className="hidden shrink-0 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-stone-500 transition-colors hover:text-amber-200/80 sm:inline"
        >
          About
        </Link>
        {/* The Japanese web novel this whole project is translated from. */}
        <a
          href={SOURCE_WORK_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="Read the original Japanese web novel on 小説家になろう"
          className="hidden shrink-0 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-stone-500 transition-colors hover:text-amber-200/80 md:inline"
        >
          Japanese Source ↗
        </a>
        <div className="ml-auto min-w-0 flex-1">
          <SearchBox index={index} />
        </div>
      </nav>
    </header>
  );
}
