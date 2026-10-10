import Link from "next/link";

export interface PagerLink {
  href: string;
  label: string;
  title: string;
}

/** Previous / next, as two cards. Either side may be missing. */
export default function Pager({ prev, next, label = "More reading" }: { prev?: PagerLink; next?: PagerLink; label?: string }) {
  if (!prev && !next) return null;
  return (
    <nav className="pager" aria-label={label}>
      {prev && (
        <Link href={prev.href} className="pager-card prev" rel="prev">
          <span className="label"><span className="arrow" aria-hidden="true" style={{ transform: "none" }}>←</span> {prev.label}</span>
          <span className="pager-title">{prev.title}</span>
        </Link>
      )}
      {next && (
        <Link href={next.href} className="pager-card next" rel="next">
          <span className="label">{next.label} <span className="arrow" aria-hidden="true">→</span></span>
          <span className="pager-title">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
