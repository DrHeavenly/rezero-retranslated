import Link from "next/link";
import { getArcs } from "@/lib/chapters";
import ArcBanner from "@/components/art/ArcBanner";

export default function LibraryPage() {
  const arcs = getArcs();
  const count = arcs.reduce((total, arc) => total + arc.chapterCount, 0);
  return (
    <main className="page-shell library-page">
      <header className="library-intro">
        <div><p className="eyebrow"><span className="eyebrow-line" /> The library</p><h1>Main story</h1><p>The Re:Zero web novel, one chapter at a time.</p></div>
        <p className="library-total"><span className="status-dot" aria-hidden="true" />{count} {count === 1 ? "chapter" : "chapters"} available</p>
      </header>
      <nav className="arc-jump-nav" aria-label="Jump to an arc">{arcs.map(arc => <a key={arc.arc} href={`#arc-${arc.arc}`}>{arc.shortTitle}<span aria-hidden="true">↓</span></a>)}</nav>
      <div className="library-arcs">
        {arcs.map(arc => (
          <section key={arc.arc} id={`arc-${arc.arc}`} className="library-arc" aria-labelledby={`arc-${arc.arc}-title`}>
            <ArcBanner arc={arc.arc} action={<span className={`arc-status${arc.chapterCount ? " ready" : ""}`}>{arc.chapterCount ? `${arc.chapterCount} ${arc.chapterCount === 1 ? "chapter" : "chapters"}` : "Coming soon"}</span>}>
              <p className="eyebrow">{arc.shortTitle}</p>
              <h2 id={`arc-${arc.arc}-title`}><Link href={`/arc/${arc.arcSlug}`}>{arc.name ?? arc.title}</Link></h2>
            </ArcBanner>
            {arc.entries.length ? <ul className="library-chapters">{arc.entries.map(entry => <li key={entry.slug}><Link className="library-chapter" href={`/arc/${entry.arcSlug}/${entry.slug}`}><span className="chapter-number">{entry.kindLabel}</span><span className="chapter-name">{entry.title}</span><span className="chapter-read">Read <span aria-hidden="true">↗</span></span></Link></li>)}</ul> : <p className="arc-empty"><span aria-hidden="true">—</span>No chapters translated in this arc yet.</p>}
          </section>
        ))}
      </div>
    </main>
  );
}
