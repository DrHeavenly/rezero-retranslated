import { formatAbout, formatWords } from "@/lib/readingStats";

/**
 * How long a piece is, said once under its title, and for IF routes what the
 * route actually is. Answering "how long is this?" before the first paragraph
 * is more use than a progress bar while reading.
 */
export default function StoryMeta({ blurb, wordCount }: { blurb?: string; wordCount: number }) {
  return (
    <>
      <p className="reader-facts">{formatWords(wordCount)}, {formatAbout(wordCount)} to read.</p>
      {blurb && <p className="reader-blurb">{blurb}</p>}
    </>
  );
}
