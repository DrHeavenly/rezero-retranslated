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
      className="mb-12 border-y border-white/10 py-4 text-center"
    >
      <p className="font-sans text-xs uppercase tracking-wide text-stone-500">
        {context}
        <span aria-hidden="true" className="mx-2 text-stone-700">
          ·
        </span>
        {formatWords(wordCount)}
        <span aria-hidden="true" className="mx-2 text-stone-700">
          ·
        </span>
        {formatReadingTime(wordCount)}
      </p>
      {blurb && (
        <p className="mx-auto mt-3 max-w-[52ch] text-pretty font-sans text-sm leading-relaxed text-stone-400">
          {blurb}
        </p>
      )}
    </section>
  );
}
