import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { getAllChapters, getArcs, getChapter, getAdjacentChapters } from "@/lib/chapters";
import { arcFullTitle, arcShortTitle } from "@/lib/arcs";
import ChapterProse from "@/components/ChapterProse";
import StoryMeta from "@/components/StoryMeta";
import { SOURCE_WORK_URL, chapterSourceUrl } from "@/lib/source";
import { getDialogueSpeakers } from "@/lib/dialogueAssist";
import ReaderChrome from "@/components/ReaderChrome";
import { ChapterCompletion, VisitRecorder } from "@/components/ReadingProgress";
import ReadingPositionRecorder from "@/components/ReadingPosition";
import IntentLink from "@/components/IntentLink";
import JapaneseTitle from "@/components/JapaneseTitle";
import PassageReport from "@/components/PassageReport";
import ArcBody from "@/components/ArcBody";
import { tocAnchor } from "@/components/ChapterToc";
import { arcGround } from "@/lib/palette";
import { excerpt, formatMinutes, readingMinutes } from "@/lib/readingStats";

// Every page is built ahead; any other address is a 404.
export const dynamicParams = false;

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
  const image = { url: `/arc/${entry.arcSlug}/opengraph-image`, width: 1200, height: 630, alt: `${arcFullTitle(entry.arc)}, with its Japanese title on its cover` };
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

  const inList = `/arc/${entry.arcSlug}#${tocAnchor(entry)}`;
  const panel = next && arcGround(next.arc);

  return (
    <main className="reader">
      <VisitRecorder href={href} title={entry.title} kindLabel={entry.kindLabel} context={arcShortTitle(entry.arc)} />
      <ReadingPositionRecorder key={`position:${href}`} href={href} title={entry.title} kindLabel={entry.kindLabel} context={arcShortTitle(entry.arc)} />
      <ReaderChrome key={`chrome:${href}`} title={entry.title} backHref={inList} backLabel={arcShortTitle(entry.arc)} minutes={readingMinutes(entry.wordCount)} hasSpeakers={Object.keys(speakers).length > 0} nextHref={next && `/arc/${next.arcSlug}/${next.slug}`} />
      <div className="measure">
        <header className="reader-head">
          <p className="reader-crumb"><Link href={inList}>{arcFullTitle(entry.arc)}</Link>, {entry.kindLabel}</p>
          <h1>{entry.title}</h1>
          {entry.titleJa && <JapaneseTitle>{entry.titleJa}</JapaneseTitle>}
          <StoryMeta wordCount={entry.wordCount} />
        </header>

        <ChapterProse markdown={entry.body} speakers={speakers} search={{ title: entry.title, context: `${arcShortTitle(entry.arc)}, ${entry.kindLabel}` }} />

        <footer className="chapter-end">
          {next && panel && (
            <Link className="next-chapter" href={`/arc/${next.arcSlug}/${next.slug}`} rel="next" style={{ "--ground": panel.ground, "--on": panel.on } as CSSProperties}>
              <ArcBody arc={next.arc} crop="0 150 200 150" />
              <span className="next-where">Next: {where(next)}, {formatMinutes(next.wordCount)}</span>
              <strong>{next.title}</strong>
            </Link>
          )}
          {!next && (arcDone
            ? <p className="newest">That’s the end of {arcFullTitle(entry.arc)}.{nextArc && <> <Link className="text-link" href={`/arc/${nextArc.arcSlug}`}>{arcFullTitle(nextArc.arc)}</Link> is next.</>}</p>
            : <p className="newest">This is the newest chapter. The next one goes up as soon as it’s finished.</p>)}
          <div className="after-links">
            <ChapterCompletion key={href} href={href} />
            {prev && <IntentLink href={`/arc/${prev.arcSlug}/${prev.slug}`} rel="prev">Previous chapter</IntentLink>}
            <Link href={inList}>All chapters</Link>
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">Read in Japanese<span className="sr-only"> (opens in a new tab)</span></a>
            <PassageReport key={`report:${href}`} href={href} title={entry.title} kindLabel={entry.kindLabel} context={arcShortTitle(entry.arc)} />
          </div>
        </footer>
      </div>
    </main>
  );
}
