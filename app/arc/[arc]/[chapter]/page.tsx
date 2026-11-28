import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllChapters, getArcs, getChapter, getAdjacentChapters } from "@/lib/chapters";
import { arcFullTitle, arcShortTitle } from "@/lib/arcs";
import ChapterProse from "@/components/ChapterProse";
import StoryMeta from "@/components/StoryMeta";
import { SOURCE_WORK_URL, chapterSourceUrl } from "@/lib/source";
import { getDialogueSpeakers } from "@/lib/dialogueAssist";
import ReadingOptions from "@/components/ReadingOptions";
import ReaderChrome from "@/components/ReaderChrome";
import { ChapterCompletion, VisitRecorder } from "@/components/ReadingProgress";
import ReadingPositionRecorder from "@/components/ReadingPosition";
import PassageReport from "@/components/PassageReport";
import Genko from "@/components/Genko";
import { excerpt, formatMinutes } from "@/lib/readingStats";

export function generateStaticParams() {
  return getAllChapters().map((entry) => ({ arc: entry.arcSlug, chapter: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ arc: string; chapter: string }>;
}): Promise<Metadata> {
  const { arc, chapter } = await params;
  const entry = getChapter(arc, chapter);
  if (!entry) return { title: "Chapter" };
  const description = excerpt(entry.body);
  const url = `/arc/${entry.arcSlug}/${entry.slug}`;
  const title = `${entry.title} (${arcShortTitle(entry.arc)}, ${entry.kindLabel})`;
  const image = { url: `/arc/${entry.arcSlug}/opengraph-image`, width: 1200, height: 630, alt: `${arcFullTitle(entry.arc)}, with its Japanese title on manuscript paper` };
  return {
    title,
    description,
    alternates: { canonical: url },
    // Setting openGraph here drops the arc's inherited image, so name it again.
    openGraph: { title, description, url, type: "article", images: [image] },
    twitter: { images: [image] },
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ arc: string; chapter: string }>;
}) {
  const { arc: arcParam, chapter: chapterParam } = await params;
  const entry = getChapter(arcParam, chapterParam);
  if (!entry) notFound();

  const { prev, next } = getAdjacentChapters(entry);
  const sourceUrl = chapterSourceUrl(entry.arc, entry.kind, entry.number) ?? SOURCE_WORK_URL;
  const speakers = getDialogueSpeakers(entry.filePath);
  const href = `/arc/${entry.arcSlug}/${entry.slug}`;
  const arcs = getArcs();
  const arcDone = !next && arcs.find((a) => a.arc === entry.arc)?.complete;
  const nextArc = arcs.find((a) => a.arc === entry.arc + 1);
  const where = (e: NonNullable<typeof next>) => (e.arc === entry.arc ? e.kindLabel : `${arcShortTitle(e.arc)}, ${e.kindLabel}`);

  return (
    <main className="reader" data-arc={entry.arc}>
      <VisitRecorder href={href} title={entry.title} kindLabel={entry.kindLabel} context={arcShortTitle(entry.arc)} />
      <ReadingPositionRecorder key={href} href={href} title={entry.title} kindLabel={entry.kindLabel} context={arcShortTitle(entry.arc)} />
      <ReaderChrome key={href} />
      <div className="measure">
        <header className="reader-head">
          <div className="reader-crumb-row">
            <p className="reader-crumb"><Link href={`/arc/${entry.arcSlug}`}>{arcFullTitle(entry.arc)}</Link>, {entry.kindLabel}</p>
            <ReadingOptions hasSpeakerMap={Object.keys(speakers).length > 0} />
          </div>
          <div className="reader-title">
            <div>
              <h1>{entry.title}</h1>
              <StoryMeta wordCount={entry.wordCount} />
            </div>
            {entry.titleJa && <Genko text={entry.titleJa} rows={Math.min(entry.titleJa.length, 6)} cell={entry.titleJa.length > 6 ? 30 : 40} label={`${entry.titleJa}, the chapter's Japanese title`} />}
          </div>
        </header>

        <ChapterProse markdown={entry.body} speakers={speakers} search={{ title: entry.title, context: `${arcShortTitle(entry.arc)}, ${entry.kindLabel}` }} />

        <footer className="chapter-end">
          <p className="end-line">End of {entry.kindLabel}</p>
          <ChapterCompletion key={href} href={href} />
          {next && (
            <Link className="next-chapter" href={`/arc/${next.arcSlug}/${next.slug}`} rel="next">
              <span>
                <span className="next-where">Next: {where(next)}, {formatMinutes(next.wordCount)}</span>
                <strong>{next.title}</strong>
                {next.titleJa && <em lang="ja">{next.titleJa}</em>}
              </span>
              <span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></span>
            </Link>
          )}
          {!next && (arcDone
            ? <p className="nothing-yet" style={{ marginTop: 32 }}>That’s the end of {arcFullTitle(entry.arc)}.{nextArc && <> <Link href={`/arc/${nextArc.arcSlug}`}>{arcFullTitle(nextArc.arc)}</Link> is next.</>}</p>
            : <p className="nothing-yet" style={{ marginTop: 32 }}>This is the newest chapter. The next one goes up as soon as it’s finished.</p>)}
          <div className="after-links">
            {prev ? <Link href={`/arc/${prev.arcSlug}/${prev.slug}`} rel="prev">Previous: {prev.title}</Link> : <Link href={`/arc/${entry.arcSlug}`}>All of {arcShortTitle(entry.arc)}</Link>}
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">Read this chapter in Japanese<span className="sr-only"> (opens in a new tab)</span></a>
            <PassageReport key={href} href={href} title={entry.title} kindLabel={entry.kindLabel} context={arcShortTitle(entry.arc)} />
          </div>
        </footer>
      </div>
    </main>
  );
}
