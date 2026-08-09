import Link from "next/link";
import type { Metadata } from "next";
import { SOURCE_SITE_LABEL, SOURCE_WORK_URL } from "@/lib/source";

export const metadata: Metadata = {
  title: "About This Project",
  description:
    "Why this translation exists, how it is produced, and what is and is not changed from the original Japanese.",
};

const RULES = [
  {
    title: "Read the whole work first",
    detail: "The translator reads the entire chapter and the story's accumulated notes before writing a word.",
  },
  {
    title: "Meaning and effect, never form",
    detail: "What each sentence does — asserts, implies, withholds — is carried into real English, not word-shape.",
  },
  {
    title: "Nothing added, nothing dropped",
    detail: "Every image, claim, and hedge comes from the Japanese. No invented similes, no summarized beats.",
  },
  {
    title: "Structure is preserved 1:1",
    detail: "Paragraph rhythm, scene breaks, wordless beats, and repetition counts match the source exactly.",
  },
  {
    title: "Ambiguity stays ambiguous",
    detail: "A withheld name, an unplaced voice, a line with two live readings — what the author leaves open stays open.",
  },
  {
    title: "Voices stay individuated",
    detail: "A shared glossary binds names, terms, honorifics, and each character's register across every chapter.",
  },
];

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
          A note from DrHeavenly, the site&rsquo;s creator.
        </p>
      </header>

      <section aria-labelledby="translation-process" className="mt-10">
        <div className="text-center">
          <p className="eyebrow">AI-translated and revised, machine-verified</p>
          <h2 id="translation-process" className="mt-2 font-serif text-2xl text-stone-100">
            How a chapter is completed
          </h2>
        </div>

        <ol className="mt-7 grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:gap-4">
          <li className="border-y border-amber-300/30 bg-amber-300/[0.035] px-4 py-5 text-center">
            <span className="font-sans text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-amber-200">
              AI pass 01
            </span>
            <h3 className="mt-2 font-serif text-lg text-stone-100">Translation</h3>
            <p className="mt-2 font-sans text-xs leading-relaxed text-stone-400">
              One translator works the Japanese scene by scene — first a note on what each
              passage asserts, implies, and withholds, then English composed from that
              understanding, then a clause-by-clause check back against the source.
            </p>
          </li>
          <li aria-hidden="true" className="flex items-center justify-center text-lg text-amber-200/40">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:inline">→</span>
          </li>
          <li className="border-y border-amber-300/30 bg-amber-300/[0.035] px-4 py-5 text-center">
            <span className="font-sans text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-amber-200">
              AI pass 02
            </span>
            <h3 className="mt-2 font-serif text-lg text-stone-100">Revision</h3>
            <p className="mt-2 font-sans text-xs leading-relaxed text-stone-400">
              A second translator, working independently from the first, compares the
              English against the Japanese line by line and fixes anything the draft got
              wrong.
            </p>
          </li>
          <li aria-hidden="true" className="flex items-center justify-center text-lg text-amber-200/40">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:inline">→</span>
          </li>
          <li className="border-y border-[var(--rule)] px-4 py-5 text-center">
            <span className="font-sans text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-amber-300/80">
              Machine gate
            </span>
            <h3 className="mt-2 font-serif text-lg text-stone-100">Verification</h3>
            <p className="mt-2 font-sans text-xs leading-relaxed text-stone-500">
              Scripts count the chapter against the source — paragraphs, scene breaks,
              typographic beats, deliberate repetitions, typography. Any mismatch and the
              chapter does not publish.
            </p>
          </li>
        </ol>

        <div className="mt-8">
          <p className="eyebrow text-center">The rules the translator is bound by</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {RULES.map((r) => (
              <li key={r.title} className="border-l-2 border-amber-300/25 py-1 pl-4">
                <h3 className="font-serif text-base text-stone-200">{r.title}</h3>
                <p className="mt-1 font-sans text-xs leading-relaxed text-stone-500">{r.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-12 space-y-6 border-t border-[var(--rule)] pt-10 font-serif text-[1.0625rem] leading-[1.78] text-stone-300">
        <p>
          The purpose of this site is to create an English translation of the Re:Zero web novel
          that is faithful, clear, and entertaining. In creating this translation, I aim to
          preserve the meaning and effect of the original Japanese, while also making it read
          less like a rough draft and more like a real novel.
        </p>
        <p>
          The translation follows a professional translation system: AI works under the same
          objective rules and methods that professional Japanese-to-English literary translators
          commit themselves to. The rules are written down and binding, and the structural ones
          are checked by scripts, not by promise. Absolutely none of the plot, the
          characters&rsquo; intentions, or the author&rsquo;s original meaning is changed. The
          author&apos;s structure, quirks, and deliberate ambiguities are preserved.
        </p>
        <p>
          Every chapter also gets a full revision pass. A separate AI reviser, working
          independently from the translator, compares the English against the Japanese line by
          line and fixes anything the first pass got wrong. A chapter is not published until it
          has passed both revision and the machine checks.
        </p>
        <p>
          Originally, this project was going to be a complete reformatting of the Witch Cult
          Translations, as I felt the way it read on their website was rough and lacked polish (of
          course, I do not know how much work they put in — I&apos;m not trying to pass judgment,
          just making it clear why I began this project). After experimenting, I found that AI can
          do a lot better than reformatting when given the actual Japanese source. The main
          differences you&apos;ll notice in this rendition are natural English, clear dialogue,
          distinct character voices, and consistent terminology, all while preserving the
          source&apos;s structure, plot beats, repetitions, and deliberate ambiguities.
        </p>
        <p>
          To be clear: this is an AI translation project, produced by AI agents under a rule
          system that I direct and spot-check. I do not speak Japanese, so I can&apos;t compare
          the translation against the source myself. That is exactly why the system is built the
          way it is: the things a reader can&apos;t verify (structure, counts, consistency) are
          verified by machine, and accuracy is checked by a second, independent revision pass
          rather than by trusting a single translation.
        </p>
      </div>

      <section className="mt-14 border-t border-[var(--rule)] pt-8">
        <p className="eyebrow">Creator</p>
        <h2 className="mt-2 font-serif text-2xl text-stone-100">DrHeavenly</h2>
        <p className="mt-3 max-w-[58ch] font-sans text-sm leading-relaxed text-stone-400">
          I created and maintain this website and direct the translation process.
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
          This is an unofficial, independent fan project. It has no affiliation with the author,
          the publishers, or any official English release, and it is not a professional human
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
          . Every chapter and IF route on this site links back to the exact episode it was
          translated from, where that episode is known. Please support the official releases.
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
