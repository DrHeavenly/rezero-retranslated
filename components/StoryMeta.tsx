import { formatReadingTime, formatWords } from "@/lib/readingStats";

/**
 * The quiet block of context under a reading page's title: where this piece
 * sits, how long it is, and — for IF routes — what it actually is.
 *
 * This replaces the scroll-progress bar that used to ride under the header.
 * The bar answered "how far in am I?" while you read, which is a question the
 * scrollbar already answers; the more useful question is "what am I opening,
 * and how long is it?", which is worth answering before the first paragraph.
 */
export default function StoryMeta({
  context,
  blurb,
  wordCount,
}: {
  /** Where the piece sits, e.g. "Arc 6: The Pleiades Watchtower" or "Alternate-timeline IF route" */
  context: string;
  /** Premise line, IF routes only */
  blurb?: string;
  wordCount: number;
}) {
  return (
    <section
      aria-label="About this entry"
      className="mb-14 border-y border-[var(--rule)] py-5 text-center"
    >
      <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-stone-500">
        {context}
        <span aria-hidden="true" className="text-stone-700">
          ·
        </span>
        {formatWords(wordCount)}
        <span aria-hidden="true" className="text-stone-700">
          ·
        </span>
        {formatReadingTime(wordCount)}
      </p>
      {blurb && (
        <p className="mx-auto mt-4 max-w-[54ch] text-pretty font-sans text-sm leading-relaxed text-stone-400">
          {blurb}
        </p>
      )}
    </section>
  );
}
