import Link from "next/link";
import type { Metadata } from "next";
import { getIfStories } from "@/lib/ifStories";
import { formatReadingTime } from "@/lib/readingStats";
import { TranslationNotice } from "@/components/TranslationNotice";
import IfSigil from "@/components/art/IfSigil";
import ArtCredit from "@/components/ArtCredit";
import { ifAccent } from "@/lib/palette";
import WipBadge from "@/components/WipBadge";
import IfWipNotice from "@/components/IfWipNotice";

export const metadata: Metadata = { title: "IF Stories" };

export default function IfLibraryPage() {
  const stories = getIfStories();

  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 sm:px-6">
      <nav aria-label="Breadcrumb" className="pt-8">
        <Link
          href="/"
          className="eyebrow tap transition-colors hover:text-stone-300"
        >
          ← Library
        </Link>
      </nav>

      <header className="border-b border-[var(--rule)] pb-10 pt-6 text-center">
        <div className="flex items-center justify-center gap-3">
          <h1 className="font-serif text-3xl text-stone-100 sm:text-4xl">IF Routes</h1>
          <WipBadge className="translate-y-0.5" />
        </div>
        <p className="mx-auto mt-4 max-w-[52ch] text-pretty font-sans text-sm leading-relaxed text-stone-400">
          Self-contained alternate-timeline side stories, kept separate from the main arcs. Each one
          asks what the story becomes if a single choice goes the other way.
        </p>
      </header>

      <div className="mt-8">
        <IfWipNotice />
      </div>

      <div className="mt-8">
        <TranslationNotice />
      </div>

      {stories.length === 0 ? (
        <p className="mt-8 border-y border-white/10 py-6 text-stone-400">
          No gated IF stories are ready to publish yet. Complete translation, bilingual revision,
          and ledger recording, then rebuild.
        </p>
      ) : (
        <>
          <ul className="mt-10">
            {stories.map((story) => (
              <li key={story.story}>
                <Link
                  href={`/if/${story.story}`}
                  className="row group flex gap-5 py-7 pl-4 pr-1 sm:pl-6"
                  style={{ "--accent": ifAccent(story.story) } as React.CSSProperties}
                >
                  <IfSigil
                    story={story.story}
                    size={60}
                    className="mt-1 hidden shrink-0 opacity-55 transition-opacity duration-200 group-hover:opacity-95 sm:block"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-4">
                      <span className="font-serif text-lg text-stone-100 sm:text-xl">
                        {story.label}
                      </span>
                      <span className="shrink-0 font-sans text-[0.6875rem] uppercase tracking-[0.14em] text-stone-600">
                        {formatReadingTime(story.wordCount)}
                      </span>
                    </span>
                    <span className="mt-1 block font-serif text-sm italic text-stone-400">
                      {story.title}
                    </span>
                    {story.blurb && (
                      <span className="mt-3 block max-w-[62ch] text-pretty font-sans text-sm leading-relaxed text-stone-500">
                        {story.blurb}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ArtCredit artKey="if-sigil" className="mt-6 text-right" />
        </>
      )}
    </main>
  );
}
