import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { getAllChapters, getChapter, getAdjacentChapters } from "@/lib/chapters";
import { arcFullTitle, arcShortTitle } from "@/lib/arcs";
import { arcAccent } from "@/lib/palette";
import ChapterProse from "@/components/ChapterProse";
import StoryMeta from "@/components/StoryMeta";
import { SOURCE_WORK_URL, chapterSourceUrl } from "@/lib/source";
import { getDialogueSpeakers } from "@/lib/dialogueAssist";
import ReadingOptions from "@/components/ReadingOptions";
import Pager from "@/components/Pager";
import { VisitRecorder } from "@/components/ReadingProgress";
import { ArcSigil, Ornament } from "@/components/art/Sigil";
import Star from "@/components/art/Star";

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
  return { title: entry ? entry.heading : "Chapter" };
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
  const link = (e: typeof prev) => e && { href: `/arc/${e.arcSlug}/${e.slug}`, label: e.arc === entry.arc ? e.kindLabel : `${arcShortTitle(e.arc)} · ${e.kindLabel}`, title: e.title };

  return (
    <main className="reader" data-arc={entry.arc} style={{ "--section-accent": arcAccent(entry.arc) } as CSSProperties}>
      <VisitRecorder href={href} title={entry.title} kindLabel={entry.kindLabel} context={arcShortTitle(entry.arc)} />
      <div className="shell-narrow">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/">Library</Link><span className="sep" aria-hidden="true">/</span>
          <Link href={`/arc/${entry.arcSlug}`}>{arcShortTitle(entry.arc)}</Link><span className="sep" aria-hidden="true">/</span>
          <span aria-current="page">{entry.kindLabel}</span>
        </nav>

        <header className="chapter-head">
          <span className="chapter-head-art" aria-hidden="true"><ArcSigil arc={entry.arc} size={60} /></span>
          <p className="label arc-label">{entry.kindLabel}</p>
          <h1>{entry.title}</h1>
          <StoryMeta context={arcFullTitle(entry.arc)} wordCount={entry.wordCount} />
        </header>

        <ReadingOptions hasSpeakerMap={speakers.length > 0} />
      </div>

      <div className="shell-narrow">
        <ChapterProse markdown={entry.body} speakers={speakers} />

        <footer className="chapter-end">
          <div className="end-mark">
            <Star />
            <span className="label">End of {entry.kindLabel}</span>
          </div>
          <div>
            {/* The episode this chapter was rendered from. A reader who wants to
                check the translation against the original should not have to hunt. */}
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="source-link">
              Read this chapter in the original Japanese
              <span className="arrow arrow-up" aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </footer>

        <Pager label="Chapter navigation" prev={link(prev)} next={link(next)} />
        <div className="back-row"><Link className="text-link" href={`/arc/${entry.arcSlug}`}><Ornament className="h-3 w-12" /> All of {arcShortTitle(entry.arc)}</Link></div>
      </div>
    </main>
  );
}
