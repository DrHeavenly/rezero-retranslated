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
        <Link href="/" className="eyebrow tap transition-colors hover:text-stone-300">
          ← Library
        </Link>
      </nav>

      <header className="border-b border-[var(--rule)] pb-8 pt-6">
        <h1 className="font-serif text-3xl text-stone-100 sm:text-4xl">About This Project</h1>
        <p className="mt-3 font-sans text-sm text-stone-500">
          A note from DrHeavenly, the site&rsquo;s creator and editor.
        </p>
      </header>

      <section aria-labelledby="translation-process" className="mt-10">
        <div className="text-center">
          <p className="eyebrow">AI-assisted, human-finished</p>
          <h2 id="translation-process" className="mt-2 font-serif text-2xl text-stone-100">
            How a chapter is completed
          </h2>
        </div>

        <ol className="mt-7 grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:gap-4">
          <li className="border-y border-[var(--rule)] px-4 py-5 text-center">
            <span className="font-sans text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-amber-300/80">
              AI pass 01
            </span>
            <h3 className="mt-2 font-serif text-lg text-stone-100">Translation</h3>
            <p className="mt-2 font-sans text-xs leading-relaxed text-stone-500">
              Japanese source → complete English draft
            </p>
          </li>
          <li aria-hidden="true" className="flex items-center justify-center text-lg text-amber-200/40">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:inline">→</span>
          </li>
          <li className="border-y border-[var(--rule)] px-4 py-5 text-center">
            <span className="font-sans text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-amber-300/80">
              AI pass 02
            </span>
            <h3 className="mt-2 font-serif text-lg text-stone-100">Revision</h3>
            <p className="mt-2 font-sans text-xs leading-relaxed text-stone-500">
              Independent sentence-by-sentence accuracy check
            </p>
          </li>
          <li aria-hidden="true" className="flex items-center justify-center text-lg text-amber-200/40">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:inline">→</span>
          </li>
          <li className="border-y border-amber-300/30 bg-amber-300/[0.035] px-4 py-5 text-center">
            <span className="font-sans text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-amber-200">
              Human pass
            </span>
            <h3 className="mt-2 font-serif text-lg text-stone-100">Editing</h3>
            <p className="mt-2 font-sans text-xs leading-relaxed text-stone-400">
              I heavily edit the prose and complete the chapter
            </p>
          </li>
        </ol>

        <p className="mx-auto mt-5 max-w-[58ch] text-center font-sans text-xs leading-relaxed text-stone-500">
          AI performs the translation and independent bilingual revision. Every delivered chapter
          is then personally edited by me before it is complete.
        </p>
      </section>

      <div className="mt-12 space-y-6 border-t border-[var(--rule)] pt-10 font-serif text-[1.0625rem] leading-[1.78] text-stone-300">
        <p>
          The purpose of this site is to create an English translation of the Re:Zero web novel
          that is faithful, clear, and entertaining. In creating this translation, I aim to preserve the meaning and effect of the original Japanese, while also making it read less like a rough draft and more like a real novel.  To be clear: I do take some *minor* creative liberties when editing translations. It is for the sake of natural flow and readability, not to erase or change Tappei's intentions. I cannot guarantee for 100% certain that final edits will match Tappei's voice and intent perfectly. I do not speak Japanese, so I can't compare them side by side myself.
        </p>
        <p>
          The translation follows a professional translation system: AI works under the same
          objective rules and methods that professional Japanese-to-English literary translators
          commit themselves to. Absolutely none of the plot, character&rsquo;s intentions,
          author&rsquo;s original meaning, etc, are changed. The Japanese is carried into clear
          English, considering meaning and effect, not necessarily word-by-word form. The author&apos;s
          structure, quirks, and deliberate ambiguities are preserved.
        </p>
        <p>
          Every chapter receives two independent AI-assisted professional passes. A translator
          produces the full translation from the Japanese source. A separate bilingual reviser
          then compares the English against the Japanese sentence by sentence—the accuracy step
          required by the professional translation standard (ISO 17100). I then make the final,
          often substantial, English edits myself before the chapter is complete.
        </p>
        <p>
          Originally, this project was going to be a complete reformatting of the Witch Cult
          Translations, as I felt the way it read on their website was rough and lacked polish (of course, I do
          not know how much work they put in, this is just based on my observations of what they
          have. I'm not trying to pass on a judgment, just making it clear why I began this project). However, after experimenting around, I found that AI can do a
          lot better than just reformatting when given the actual Japanese source. The main
          differences you&apos;ll notice in this rendition are natural English, clear dialogue,
          distinct character voices, and consistent terminology, all while preserving the
          source&apos;s structure, plot beats, repetitions, and deliberate ambiguities.
        </p>
        <p>
          This is an AI-assisted translation project, not unreviewed AI output. AI agents,
          including Claude Code and Codex, handle translation and bilingual revision; I personally
          edit the chapters that readers receive.
        </p>
      </div>

      <section className="mt-14 border-t border-[var(--rule)] pt-8">
        <p className="eyebrow">Creator</p>
        <h2 className="mt-2 font-serif text-2xl text-stone-100">DrHeavenly</h2>
        <p className="mt-3 max-w-[58ch] font-sans text-sm leading-relaxed text-stone-400">
          I created and maintain this website, direct the translation process, and personally edit
          the finished chapters.
        </p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 font-sans text-sm">
          <a
            href="https://www.youtube.com/@DrHeavenly"
            target="_blank"
            rel="me noopener noreferrer"
            className="tap text-amber-300/90 underline decoration-amber-300/30 underline-offset-4 transition hover:text-amber-200 hover:decoration-amber-300/70"
          >
            YouTube: @DrHeavenly ↗
          </a>
          <span className="text-stone-400">Discord: DrHeavenly</span>
          <a
            href="https://twitter.com/crap_humans"
            target="_blank"
            rel="me noopener noreferrer"
            className="tap text-amber-300/90 underline decoration-amber-300/30 underline-offset-4 transition hover:text-amber-200 hover:decoration-amber-300/70"
          >
            Twitter: @crap_humans ↗
          </a>
        </div>
      </section>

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
        <Link href="/" className="tap text-stone-500 transition-colors hover:text-stone-200">
          ← Back to the library
        </Link>
      </div>
    </main>
  );
}
