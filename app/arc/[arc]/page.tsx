import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { getArcs, getArcBySlug } from "@/lib/chapters";
import { arcGround } from "@/lib/palette";
import Genko from "@/components/Genko";
import ChapterToc from "@/components/ChapterToc";
import { SOURCE_WORK_URL } from "@/lib/source";
import { formatAbout, formatWords } from "@/lib/readingStats";
import { arcProgress } from "@/lib/libraryStatus";

export function generateStaticParams() {
  return getArcs().map((arc) => ({ arc: arc.arcSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ arc: string }>;
}): Promise<Metadata> {
  const { arc: arcParam } = await params;
  const arc = getArcBySlug(arcParam);
  if (!arc) return { title: "Arc" };
  const description = arc.chapterCount
    ? `${arc.title}, from the Re:Zero web novel, in English. ${arcProgress(arc)}.`
    : `${arc.title}, from the Re:Zero web novel. Not translated yet.`;
  const url = `/arc/${arc.arcSlug}`;
  return { title: arc.title, description, alternates: { canonical: url }, openGraph: { title: arc.title, description, url } };
}

export default async function ArcPage({ params }: { params: Promise<{ arc: string }> }) {
  const { arc: arcParam } = await params;
  const arc = getArcBySlug(arcParam);
  if (!arc) notFound();

  const arcs = getArcs();
  const idx = arcs.findIndex((a) => a.arcSlug === arc.arcSlug);
  const prevArc = idx > 0 ? arcs[idx - 1] : undefined;
  const nextArc = idx < arcs.length - 1 ? arcs[idx + 1] : undefined;
  const words = arc.entries.reduce((sum, e) => sum + e.wordCount, 0);
  const first = arc.entries[0];
  const { ground, on } = arcGround(arc.arc);
  const nameJa = arc.nameJa ?? "";
  // The title fills the band: short titles in one column of big squares,
  // long ones in two, so the paper always stands taller than it is wide.
  const twoColumns = nameJa.length > 5;
  const rows = twoColumns ? Math.ceil(nameJa.length / 2) : nameJa.length;
  const cell = twoColumns ? 84 : nameJa.length <= 3 ? 150 : 112;

  return (
    <main data-arc={arc.arc}>
      <header className="arc-title-page" style={{ "--ground": ground, "--on": on } as CSSProperties}>
        <nav aria-label="Breadcrumb" className="shell arc-crumb"><Link href="/">Library</Link> / Arc {arc.arc}</nav>
        <div className="shell arc-title-inner">
          <div>
            <span className="arc-num">Arc {arc.arc}</span>
            <h1>{arc.name ?? arc.shortTitle}</h1>
            <p className="arc-facts">
              {arc.chapterCount > 0
                ? `${arcProgress(arc)}. ${formatWords(words)}, ${formatAbout(words)} of reading.`
                : "Nothing from this arc is translated yet."}
            </p>
            <div className="hero-actions">
              {first
                ? <Link className="btn btn-ink" href={`/arc/${arc.arcSlug}/${first.slug}`}>Start with {first.kindLabel}</Link>
                : <a className="btn btn-line" href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">Read it in Japanese<span className="sr-only"> (opens in a new tab)</span></a>}
            </div>
          </div>
          {nameJa && <Genko text={nameJa} rows={rows} cell={cell} label={`${nameJa}, the arc's Japanese title`} />}
        </div>
      </header>

      <div className="shell arc-contents">
        {arc.entries.length
          ? <><h2>Chapters</h2><ChapterToc entries={arc.entries} /></>
          : <p className="nothing-yet">Chapters go up here as they’re finished. Until then, the arc is on <a href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">Syosetu</a> in the original Japanese.</p>}

        <nav className="arc-neighbours" aria-label="Other arcs">
          {prevArc ? <Link href={`/arc/${prevArc.arcSlug}`}>Previous arc<strong>{prevArc.name ?? prevArc.title}</strong></Link> : <span />}
          {nextArc ? <Link href={`/arc/${nextArc.arcSlug}`} style={{ textAlign: "right" }}>Next arc<strong>{nextArc.name ?? nextArc.title}</strong></Link> : <span />}
        </nav>
      </div>
    </main>
  );
}
