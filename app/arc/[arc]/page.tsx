import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { getArcs, getArcBySlug, arcCountLabel, arcVersion } from "@/lib/chapters";
import { ARC_DESCRIPTIONS } from "@/lib/arcs";
import { arcGround } from "@/lib/palette";
import { formatAbout } from "@/lib/readingStats";
import { SOURCE_WORK_URL } from "@/lib/source";
import Genko from "@/components/Genko";
import { ArcBackdrop } from "@/components/art/ArcEmblem";
import ChapterToc from "@/components/ChapterToc";
import { ContinueLink, ArcProgress } from "@/components/ReadingProgress";
import { ArcDownloads } from "@/components/OfflineReading";

export function generateStaticParams() { return getArcs().map((arc) => ({ arc: arc.arcSlug })); }

export async function generateMetadata({ params }: { params: Promise<{ arc: string }> }): Promise<Metadata> {
  const { arc: slug } = await params;
  const arc = getArcBySlug(slug);
  return { title: arc ? `Arc ${arc.arc}` : "Arc", description: arc?.entries.length ? `Read Arc ${arc.arc} of the Re:Zero web novel in English. ${arcCountLabel(arc)}.` : "Browse available arcs of the Re:Zero web novel.", alternates: { canonical: arc ? `/arc/${arc.arcSlug}` : undefined }, robots: { index: !!arc?.entries.length, follow: true } };
}

export default async function ArcPage({ params }: { params: Promise<{ arc: string }> }) {
  const { arc: slug } = await params;
  const arc = getArcBySlug(slug);
  if (!arc) notFound();
  const arcs = getArcs(), index = arcs.findIndex((item) => item.arc === arc.arc);
  const prev = arcs[index - 1], next = arcs[index + 1];
  const first = arc.entries[0];
  const { ground, on } = arcGround(arc.arc);
  const entries = arc.entries.map((entry) => ({ href: `/arc/${entry.arcSlug}/${entry.slug}`, title: entry.title, kindLabel: entry.kindLabel, context: `Arc ${entry.arc}`, revision: entry.revision }));
  return <main data-arc={arc.arc}>
    <header className="arc-title-page" style={{ "--ground": ground, "--on": on } as CSSProperties}>
      <div className="spoiler-art"><ArcBackdrop arc={arc.arc} /></div>
      <nav className="shell arc-crumb" aria-label="Breadcrumb"><Link href="/">Library</Link> / Arc {arc.arc}</nav>
      <div className="shell arc-title-inner"><div><span className="arc-num">Arc {arc.arc}</span><h1><span className="spoiler-title">{arc.name ?? arc.shortTitle}</span><span className="title-fallback">Arc {arc.arc}</span></h1>
        {first && ARC_DESCRIPTIONS[arc.arc] && <p className="arc-description spoiler-title">{ARC_DESCRIPTIONS[arc.arc]}</p>}
        <p className="arc-facts">{first ? `${arc.complete ? "Complete · " : "Available · "}${arcCountLabel(arc)} · ${formatAbout(arc.entries.reduce((sum, entry) => sum + entry.wordCount, 0))}` : "Not available in this edition yet."}</p>
        {first && <div className="hero-actions"><ContinueLink entries={entries} arc={arc.arc} button /><Link className="btn btn-ink start-action" href={`/arc/${arc.arcSlug}/${first.slug}`}>Start reading</Link><a className="quiet-button" href="#chapters">Chapter list ↓</a></div>}
        <ArcProgress hrefs={entries.map((entry) => entry.href)} />
      </div>{arc.nameJa && <Genko className="spoiler-art" text={arc.nameJa} rows={Math.min(4, arc.nameJa.length)} cell={56} />}</div>
    </header>
    <div className="shell arc-contents" id="chapters">{first ? <>
      <ChapterToc entries={arc.entries} />
      <ArcDownloads arc={arc.arc} name={arc.name ?? arc.shortTitle} version={arcVersion(arc)} paths={entries.map((entry) => entry.href)} count={entries.length} />
    </> : <div className="unavailable-arc"><p>No English chapters from this arc are available here yet.</p><div className="utility-actions"><a className="btn btn-line" href={`https://witchculttranslation.com/arc-${arc.arc}/`} target="_blank" rel="noopener noreferrer">Read at WCT ↗</a><a className="quiet-button" href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">Japanese original ↗</a><Link className="quiet-button" href="/updates">Follow updates →</Link></div></div>}
      <nav className="arc-neighbours" aria-label="Other arcs">{prev ? <Link href={`/arc/${prev.arcSlug}`}>← Previous arc<strong>Arc {prev.arc}</strong></Link> : <span />}{next ? <Link href={`/arc/${next.arcSlug}`}>Next arc →<strong>Arc {next.arc}</strong></Link> : <span />}</nav>
    </div>
  </main>;
}
