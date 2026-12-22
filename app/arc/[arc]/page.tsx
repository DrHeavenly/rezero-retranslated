import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArcs, getArcBySlug } from "@/lib/chapters";
import ArcCover from "@/components/ArcCover";
import ChapterToc, { tenths, tocAnchor } from "@/components/ChapterToc";
import { ArcAction, ArcMeter } from "@/components/ReadingProgress";
import { SOURCE_WORK_URL } from "@/lib/source";
import { formatAbout } from "@/lib/readingStats";
import { arcProgress } from "@/lib/libraryStatus";

// Every page is built ahead; any other address is a 404.
export const dynamicParams = false;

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
  const rows = arc.entries.map((e) => ({ href: `/arc/${e.arcSlug}/${e.slug}`, kindLabel: e.kindLabel, title: e.title }));
  const ranges = tenths(arc.entries);

  return (
    <main className="shell">
      <div className="arc-layout">
        <aside className="arc-side">
          <div className="arc-stick">
            <ArcCover arc={arc.arc} nameJa={arc.nameJa} />
            <ArcMeter hrefs={rows.map((row) => row.href)} />
            {ranges.length > 3 && (
              <nav className="toc-ranges" aria-labelledby="toc-ranges-label">
                <p id="toc-ranges-label">Go to chapter</p>
                <ul>{ranges.map((e) => <li key={e.slug}><a href={`#${tocAnchor(e)}`}>{e.number}</a></li>)}</ul>
              </nav>
            )}
          </div>
        </aside>

        <header className="arc-head">
          <p className="arc-num">Arc {arc.arc}</p>
          <h1>{arc.name ?? arc.shortTitle}</h1>
          <p className="arc-facts">
            {rows.length
              ? `${arcProgress(arc)}. ${formatAbout(words).replace(/^a/, "A")} of reading.`
              : "Nothing from this arc is translated yet."}
          </p>
        </header>

        {rows.length > 0 && <div className="arc-action"><ArcAction rows={rows} /></div>}

        <div className="arc-chapters">
          {rows.length
            ? <ChapterToc entries={arc.entries} />
            : <p className="nothing-yet">Chapters go up here as they’re finished. Until then, the arc is on <a className="text-link" href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">Syosetu<span className="sr-only"> (opens in a new tab)</span></a> in the original Japanese.</p>}
          <nav className="neighbours" aria-label="Other arcs">
            {prevArc && <Link href={`/arc/${prevArc.arcSlug}`}><ArcCover arc={prevArc.arc} nameJa={prevArc.nameJa} /><span>Previous arc<strong>{prevArc.name ?? prevArc.title}</strong></span></Link>}
            {nextArc && <Link href={`/arc/${nextArc.arcSlug}`} style={prevArc ? undefined : { gridColumn: 2 }}><ArcCover arc={nextArc.arc} nameJa={nextArc.nameJa} /><span>Next arc<strong>{nextArc.name ?? nextArc.title}</strong></span></Link>}
          </nav>
        </div>
      </div>
    </main>
  );
}
