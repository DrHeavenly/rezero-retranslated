import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { getArcs, getArcBySlug } from "@/lib/chapters";
import { arcPalette } from "@/lib/palette";
import { ArcSigil } from "@/components/art/Sigil";
import { ArcBackdrop } from "@/components/art/ArcEmblem";
import ChapterToc from "@/components/ChapterToc";
import Pager from "@/components/Pager";
import { formatMinutes, formatWords } from "@/lib/readingStats";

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
  return { title: arc ? arc.title : "Arc" };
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
  const folio = String(arc.arc).padStart(2, "0");

  return (
    <main data-arc={arc.arc} style={{ "--arc-color": arcPalette(arc.arc).primary } as CSSProperties}>
      <header className="arc-hero">
        <ArcBackdrop arc={arc.arc} />
        <span className="arc-folio" aria-hidden="true">{folio}</span>
        <div className="shell">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/">Library</Link><span className="sep" aria-hidden="true">/</span><span aria-current="page">{arc.shortTitle}</span>
          </nav>
          <div className="arc-hero-inner">
            <div className="arc-hero-art" aria-hidden="true"><ArcSigil arc={arc.arc} size={150} /></div>
            <div>
              <p className="label arc-label">Arc {folio}</p>
              <h1>{arc.name ?? arc.shortTitle}</h1>
              {arc.chapterCount > 0
                ? <p className="arc-facts"><span>{arc.chapterCount} {arc.chapterCount === 1 ? "chapter" : "chapters"}</span><span>{formatWords(words)}</span><span>{formatMinutes(words)} of reading</span></p>
                : <p className="arc-facts"><span>Not yet translated</span></p>}
              {first && <div className="hero-actions"><Link className="btn btn-primary" href={`/arc/${arc.arcSlug}/${first.slug}`}>Begin with {first.kindLabel} <span className="arrow" aria-hidden="true">→</span></Link></div>}
            </div>
          </div>
        </div>
      </header>

      <div className="shell-narrow arc-body">
        {arc.entries.length
          ? <ChapterToc entries={arc.entries} />
          : <p className="empty-note">No chapters in this arc have finished review yet.</p>}
        <Pager
          label="Other arcs"
          prev={prevArc && { href: `/arc/${prevArc.arcSlug}`, label: prevArc.shortTitle, title: prevArc.name ?? prevArc.title }}
          next={nextArc && { href: `/arc/${nextArc.arcSlug}`, label: nextArc.shortTitle, title: nextArc.name ?? nextArc.title }}
        />
      </div>
    </main>
  );
}
