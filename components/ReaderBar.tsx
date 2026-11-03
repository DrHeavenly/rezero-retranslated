import Link from "next/link";
import ReadingOptions from "@/components/ReadingOptions";

export default function ReaderBar({ label, contentsHref, prev, next, hasSpeakerMap }: { label: string; contentsHref: string; prev?: string; next?: string; hasSpeakerMap: boolean }) {
  return <nav className="reader-bar" aria-label="Reader navigation"><div className="reader-bar-inner">
    <Link className="reader-location" href="#chapter-top">{label}</Link>
    <div className="reader-bar-actions"><Link className="quiet-button" href={contentsHref}>Contents</Link><ReadingOptions hasSpeakerMap={hasSpeakerMap} />
      {prev && <Link className="quiet-button reader-prev" href={prev} rel="prev" aria-label="Previous chapter">←</Link>}{next && <Link className="quiet-button" href={next} rel="next" aria-label="Next chapter">→</Link>}
    </div>
  </div></nav>;
}
