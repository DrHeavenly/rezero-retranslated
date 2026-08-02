import Link from "next/link";
import type { Metadata } from "next";
import { SOURCE_SITE_LABEL, SOURCE_WORK_URL } from "@/lib/source";

export const metadata: Metadata = {
  title: "About This Project",
  description:
    "Why this translation exists, how it is produced, and what is and is not changed from the original Japanese.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 pb-20 sm:px-6">
      <nav aria-label="Breadcrumb" className="pt-8">
        <Link href="/" className="eyebrow transition-colors hover:text-stone-300">
          ← Library
        </Link>
      </nav>

      <header className="border-b border-[var(--rule)] pb-8 pt-6">
        <h1 className="font-serif text-3xl text-stone-100 sm:text-4xl">About This Project</h1>
        <p className="mt-3 font-sans text-sm text-stone-500">A note from the creator.</p>
      </header>

      <div className="mt-10 space-y-6 font-serif text-[1.0625rem] leading-[1.78] text-stone-300">
        <p>
          The purpose of this site is to create an English translation of the Re:Zero web novel
          that is faithful, clear, and reads the way the author wrote it — rather than a rough
          draft or a screenplay.
        </p>
        <p>
          The translation follows a professional translation system: AI works under the same
          objective rules and methods that professional Japanese-to-English literary translators
          commit themselves to. Absolutely none of the plot, character&rsquo;s intentions,
          author&rsquo;s original meaning, etc, are changed. The Japanese is carried into clear
          English — meaning and effect, never word-by-word form — with the author&apos;s
          structure, quirks, and deliberate ambiguities preserved.
        </p>
        <p>
          Every chapter passes through the three stages professional publishing uses. A
          translator produces the full translation from the Japanese source. A separate bilingual
          reviser then compares the English against the Japanese sentence by sentence — the
          accuracy step required by the professional translation standard (ISO 17100). Finally, a
          separate English editor, who never sees the Japanese, edits the result the way a
          publishing house edits a manuscript: clarity, grammar, and consistent terminology, with
          anything meaning-dependent sent back to the reviser rather than guessed at.
        </p>
        <p>
          Originally, this project was going to be a complete reformatting of the Witch Cult
          Translations, as I felt the way it read on their website was rough and more of a raw,
          word-by-word translation to English without an extensive editing process (of course, I do
          not know how much work they put in, this is just based on my observations of what they
          have). However, after experimenting with rules and restraints, I found that AI can do a
          lot better than just reformatting when given the actual Japanese source. The main
          differences you&apos;ll notice in this rendition are natural English, clear dialogue,
          distinct character voices, and consistent terminology, all while preserving the
          source&apos;s structure, plot beats, repetitions, and deliberate ambiguities.
        </p>
        <p>Translations are prepared by AI agents, including Claude Code and Codex.</p>
      </div>

      <div className="mt-14 space-y-4 border-t border-[var(--rule)] pt-8 font-sans text-sm leading-relaxed text-stone-400">
        <p>
          This is an unofficial, independent fan project. It has no affiliation with the author, the
          publishers, or any official English release, and it is not a professional human
          translation.
        </p>
        <p>
          The source text is the original Japanese web novel, read on {SOURCE_SITE_LABEL}:{" "}
          <a
            href={SOURCE_WORK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-baseline gap-1 font-medium text-amber-300/90 underline decoration-amber-300/30 underline-offset-2 transition hover:text-amber-200 hover:decoration-amber-300/70"
          >
            Re:ゼロから始める異世界生活
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          . Every chapter and IF route on this site links back to the exact episode it was translated
          from, where that episode is known. Please support the official releases.
        </p>
      </div>

      <div className="mt-14 border-t border-[var(--rule)] pt-8 text-center font-sans text-sm">
        <Link href="/" className="text-stone-500 transition-colors hover:text-stone-200">
          ← Back to the library
        </Link>
      </div>
    </main>
  );
}
