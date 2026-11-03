import Link from "next/link";
import type { Metadata } from "next";
import { getArcs, arcCountLabel } from "@/lib/chapters";
import { ARC_DESCRIPTIONS } from "@/lib/arcs";
import { getUpdates, updateTitle, formatDate } from "@/lib/updates";
import { ContinueLink, ArcProgress, ProgressTools } from "@/components/ReadingProgress";
import Genko from "@/components/Genko";
import ArcEmblem, { ArcBackdrop } from "@/components/art/ArcEmblem";
import { SpoilerToggle } from "@/components/Preferences";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function LibraryPage() {
  const arcs = getArcs();
  const available = arcs.filter((arc) => arc.chapterCount > 0);
  const first = available[0]?.entries[0];
  const entries = available.flatMap((arc) => arc.entries.map((entry) => ({ href: `/arc/${entry.arcSlug}/${entry.slug}`, title: entry.title, kindLabel: entry.kindLabel, context: `Arc ${entry.arc}`, revision: entry.revision })));
  const latest = getUpdates()[0];
  return <main>
    <section className="shell hero" aria-labelledby="hero-title"><div>
      <h1 id="hero-title">Re:Zero<span className="hero-subtitle">Starting Life in Another World</span></h1>
      <p className="hero-lede">A new English translation of Tappei Nagatsuki’s web novel.</p>
      <div className="hero-actions"><ContinueLink entries={entries} button />{first && <Link className="btn btn-ink start-action" href={`/arc/${first.arcSlug}/${first.slug}`}>Read Arc {first.arc}</Link>}<Link className="hero-guide" href="/start">Where should I start? →</Link></div>
      <p className="hero-coverage">{available.map((arc) => `Arc ${arc.arc}`).join(" · ") || "Chapters coming soon"}{available.length > 0 && " available"}</p>
    </div><Genko className="hero-genko" text="Re:ゼロから始める異世界生活" rows={4} cell={52} label="Re:ゼロから始める異世界生活, the novel's Japanese title" /></section>

    <section className="shell library-overview" id="arcs" aria-labelledby="arcs-title"><div className="section-heading"><h2 id="arcs-title">The library</h2><SpoilerToggle /></div>
      <div className="arc-cards">{available.map((arc) => {
        const first = arc.entries[0];
        return <article className="arc-card" key={arc.arc} data-arc={arc.arc}>
          <div className="arc-card-art spoiler-art" aria-hidden="true"><ArcBackdrop arc={arc.arc} /><ArcEmblem arc={arc.arc} size={96} /></div>
          <div className="arc-card-content"><p className="arc-card-eyebrow">Arc {arc.arc}<span>{arc.complete ? "Complete" : "In progress"}</span></p>
            <h3><Link href={`/arc/${arc.arcSlug}`}><span className="spoiler-title">{arc.name}</span><span className="title-fallback">Arc {arc.arc}</span></Link></h3>
            {ARC_DESCRIPTIONS[arc.arc] && <p className="arc-card-description spoiler-title">{ARC_DESCRIPTIONS[arc.arc]}</p>}
            <p className="arc-card-facts">{arcCountLabel(arc)} <ArcProgress hrefs={arc.entries.map((entry) => `/arc/${entry.arcSlug}/${entry.slug}`)} /></p>
            <ContinueLink entries={entries} arc={arc.arc} />
            <div className="arc-card-actions"><Link className="btn btn-ink" href={`/arc/${arc.arcSlug}`}>Browse chapters</Link><Link className="quiet-button" href={`/arc/${arc.arcSlug}/${first.slug}`}>From the beginning →</Link></div>
          </div>
        </article>;
      })}</div>
      {arcs.some((arc) => !arc.chapterCount) && <div className="upcoming-arcs">{arcs.filter((arc) => !arc.chapterCount).map((arc) => <Link href={`/arc/${arc.arcSlug}`} key={arc.arc} data-arc={arc.arc}><span>Arc {arc.arc}</span><span className="spoiler-title">{arc.name}</span><span className="availability">Not available here yet</span></Link>)}</div>}
    </section>
    <section className="shell library-utilities">{latest && <div className="latest-update"><div><p>Latest update</p><Link href="/updates">{updateTitle(latest)}</Link></div><time dateTime={latest.date}>{formatDate(latest.date)}</time></div>}<div className="library-tools"><ProgressTools /><Link className="quiet-button" href="/offline">Offline library</Link><Link className="quiet-button" href="/updates">All updates →</Link></div></section>
  </main>;
}
