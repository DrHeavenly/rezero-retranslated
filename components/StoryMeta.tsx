import { formatReadingTime, formatWords } from "@/lib/readingStats";

/**
 * The quiet line of context under a reading page's title: where this piece
 * sits, how long it is, and — for IF routes — what it actually is.
 *
 * It answers "what am I opening, and how long is it?" before the first
 * paragraph, which is more useful than a progress bar while reading.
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
    <>
      <p className="chapter-meta" aria-label="About this entry">
        <span>{context}</span>
        <span>{formatWords(wordCount)}</span>
        <span>{formatReadingTime(wordCount)}</span>
      </p>
      {blurb && <p className="chapter-blurb">{blurb}</p>}
    </>
  );
}
