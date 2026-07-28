import Link from "next/link";
import { getSearchIndex } from "@/lib/chapters";
import { getIfSearchIndex } from "@/lib/ifStories";
import SearchBox from "@/components/SearchBox";
import { SOURCE_WORK_URL } from "@/lib/source";

export default function Header() {
  const ifIndex = getIfSearchIndex();
  const index = [...getSearchIndex(), ...ifIndex];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#161514]/90 backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[var(--header-h)] max-w-5xl items-center gap-3 px-4 sm:gap-4 sm:px-6"
      >
        <Link
          href="/"
          className="shrink-0 font-sans text-sm font-semibold tracking-wide text-stone-200 hover:text-white"
        >
          Re:Zero Re:Translated
        </Link>
        {ifIndex.length > 0 && (
          <Link
            href="/if"
            className="hidden shrink-0 font-sans text-xs uppercase tracking-wide text-stone-500 hover:text-stone-300 sm:inline"
          >
            IF Stories
          </Link>
        )}
        <Link
          href="/about"
          className="hidden shrink-0 font-sans text-xs uppercase tracking-wide text-stone-500 hover:text-stone-300 sm:inline"
        >
          About
        </Link>
        {/* The Japanese web novel this whole project is translated from. */}
        <a
          href={SOURCE_WORK_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="Read the original Japanese web novel on 小説家になろう"
          className="hidden shrink-0 font-sans text-xs uppercase tracking-wide text-stone-500 hover:text-amber-300/90 md:inline"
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
