import Link from "next/link";
import { SOURCE_SITE_LABEL, SOURCE_WORK_URL } from "@/lib/source";

/**
 * Disclosure that every page of this reader is AI-translated, paired with a
 * link back to the Japanese source it was translated from. Two shapes: the
 * full banner for index pages, a single quiet line for reading pages.
 *
 * Both shapes route to /about, which carries the creator's note explaining
 * what the rules are and what they do and do not touch. The banner is the
 * first thing a reader meets, so the explanation has to be one click from it.
 *
 * `sourceUrl` is the deep link to the exact episode a page was rendered from;
 * it falls back to the work's index where there is no verified mapping.
 */

function SourceLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-baseline gap-1 font-medium text-amber-300/90 underline decoration-amber-300/30 underline-offset-2 transition hover:text-amber-200 hover:decoration-amber-300/70"
    >
      {label}
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function AboutLink({ label }: { label: string }) {
  return (
    <Link
      href="/about"
      className="font-medium text-amber-300/90 underline decoration-amber-300/30 underline-offset-2 transition hover:text-amber-200 hover:decoration-amber-300/70"
    >
      {label}
    </Link>
  );
}

export function TranslationNotice({ sourceUrl = SOURCE_WORK_URL }: { sourceUrl?: string }) {
  return (
    <section
      aria-label="About these translations"
      className="mb-10 border-l-2 border-amber-400/40 bg-amber-400/[0.035] py-4 pl-5 pr-4"
    >
      <p className="mb-2 font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-amber-300/90">
        AI-translated · independent fan project
      </p>
      <p className="font-sans text-sm leading-relaxed text-stone-300">
        Every chapter here is <strong className="font-semibold text-stone-100">translated by AI</strong>{" "}
        directly from the original Japanese web novel, then rewritten so it reads as{" "}
        <strong className="font-semibold text-stone-100">natural English prose</strong>
        {" — "}restructured sentences and paragraphs, English punctuation and typesetting, rather than a literal
        line-by-line gloss. Nothing in the plot, the characters, or the author&rsquo;s meaning is
        changed. This is an unofficial, independent project with no affiliation to the author,
        publishers, or any official English release, and it is not a professional human translation.
      </p>
      <p className="mt-3 font-sans text-sm text-stone-300">
        <AboutLink label="Read the full note on how this is made →" />
      </p>
      <p className="mt-3 font-sans text-sm text-stone-400">
        Read the original on {SOURCE_SITE_LABEL}:{" "}
        <SourceLink href={sourceUrl} label="Re:ゼロから始める異世界生活" />
      </p>
    </section>
  );
}

export function TranslationNoticeLine({ sourceUrl = SOURCE_WORK_URL }: { sourceUrl?: string }) {
  return (
    <p className="mb-10 border-l-2 border-amber-400/40 bg-amber-400/[0.04] py-2 pl-3 pr-2 font-sans text-xs leading-relaxed text-stone-400">
      <span className="font-semibold text-amber-300/90">AI-translated.</span> Rendered from the
      Japanese raw by AI and restructured for natural English prose, with nothing of the plot or
      meaning changed. Independent fan project — unofficial, and not a professional human
      translation. <AboutLink label="About this project" /> ·{" "}
      <SourceLink href={sourceUrl} label="Read the Japanese original" />
    </p>
  );
}
