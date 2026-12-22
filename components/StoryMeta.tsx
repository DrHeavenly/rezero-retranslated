import { formatAbout } from "@/lib/readingStats";

/**
 * How long a piece takes, said once under its title, and for IF routes what the
 * route actually is.
 */
export default function StoryMeta({ blurb, wordCount }: { blurb?: string; wordCount: number }) {
  return (
    <>
      <p className="reader-facts">{formatAbout(wordCount).replace(/^a/, "A")}</p>
      {blurb && <p className="reader-blurb">{blurb}</p>}
    </>
  );
}
