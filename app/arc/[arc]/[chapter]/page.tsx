import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllChapters, getArcs, getChapter, getAdjacentChapters } from "@/lib/chapters";
import { SOURCE_WORK_URL } from "@/lib/source";
import { formatMinutes } from "@/lib/readingStats";
import { formatDate } from "@/lib/updates";
import { getDialogueSpeakers } from "@/lib/dialogueAssist";
import ChapterProse from "@/components/ChapterProse";
import StoryMeta from "@/components/StoryMeta";
import ReaderBar from "@/components/ReaderBar";
import { VisitRecorder, CompletionButton } from "@/components/ReadingProgress";
import PassageActions from "@/components/PassageActions";
import Genko from "@/components/Genko";

export function generateStaticParams() { return getAllChapters().map((entry) => ({ arc: entry.arcSlug, chapter: entry.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ arc: string; chapter: string }> }): Promise<Metadata> {
  const { arc, chapter } = await params;
  const entry = getChapter(arc, chapter);
  return { title: entry ? `Arc ${entry.arc}, ${entry.kindLabel}` : "Chapter", description: entry ? `Read Arc ${entry.arc}, ${entry.kindLabel} of Re:Zero in English.` : undefined, alternates: { canonical: entry ? `/arc/${entry.arcSlug}/${entry.slug}` : undefined } };
}

export default async function ChapterPage({ params }: { params: Promise<{ arc: string; chapter: string }> }) {
  const { arc: arcParam, chapter: chapterParam } = await params;
  const entry = getChapter(arcParam, chapterParam);
  if (!entry) notFound();
  const { prev, next } = getAdjacentChapters(entry);
  const href = `/arc/${entry.arcSlug}/${entry.slug}`;
  const identity = { href, title: entry.title, kindLabel: entry.kindLabel, context: `Arc ${entry.arc}`, revision: entry.revision };
  const speakers = getDialogueSpeakers(entry.filePath);
  const arc = getArcs().find((item) => item.arc === entry.arc)!;
  const nextArc = getArcs().find((item) => item.arc === entry.arc + 1);
  return <main className="reader" data-arc={entry.arc}>
    <VisitRecorder {...identity} />
    <div className="measure"><header className="reader-head" id="chapter-top">
      <p className="reader-crumb"><Link href={`/arc/${entry.arcSlug}`}>Arc {entry.arc}</Link> / {entry.kindLabel}</p>
      <div className="reader-title"><div><h1>{entry.title}</h1><StoryMeta wordCount={entry.wordCount} /></div>{entry.titleJa && <Genko text={entry.titleJa} rows={Math.min(entry.titleJa.length, 4)} cell={30} />}</div>
    </header></div>
    <ReaderBar label={`Arc ${entry.arc} · ${entry.kindLabel}`} contentsHref={`/arc/${entry.arcSlug}`} prev={prev && `/arc/${prev.arcSlug}/${prev.slug}`} next={next && `/arc/${next.arcSlug}/${next.slug}`} hasSpeakerMap={speakers.length > 0} />
    <div className="measure"><ChapterProse markdown={entry.body} speakers={speakers} />
      <footer className="chapter-end"><p className="end-line">End of {entry.kindLabel}</p><div className="completion-action"><CompletionButton {...identity} /></div>
        {next ? <Link className="next-chapter" href={`/arc/${next.arcSlug}/${next.slug}`} rel="next"><span><span className="next-where">Next · {next.arc !== entry.arc && `Arc ${next.arc} · `}{next.kindLabel} · {formatMinutes(next.wordCount)}</span><strong className="spoiler-title">{next.title}</strong><strong className="title-fallback">Continue reading</strong>{next.titleJa && <em className="spoiler-title" lang="ja">{next.titleJa}</em>}</span><span className="go" aria-hidden="true">→</span></Link>
          : <div className="publication-edge"><p>{arc.complete ? `You’ve reached the end of Arc ${entry.arc}.` : "You’re up to date with this edition."}</p><div className="utility-actions">{nextArc && <Link className="quiet-button" href={`/arc/${nextArc.arcSlug}`}>Arc {nextArc.arc} →</Link>}<Link className="quiet-button" href="/updates">Follow updates →</Link><a className="quiet-button" href="https://witchculttranslation.com/table-of-content/" target="_blank" rel="noopener noreferrer">Other translations ↗</a></div></div>}
        <div className="after-links">{prev && <Link href={`/arc/${prev.arcSlug}/${prev.slug}`} rel="prev">← {prev.kindLabel}</Link>}<Link href={`/arc/${entry.arcSlug}`}>All chapters</Link><a href={entry.sourceUrl ?? SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">{entry.sourceUrl ? "This chapter in Japanese" : "Japanese novel index"} ↗</a></div>
        <PassageActions href={href} label={`Arc ${entry.arc}, ${entry.kindLabel}`} revision={entry.revision} />
        {entry.publishedAt && <details className="edition-dates"><summary>Chapter history</summary><p>Published <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time>{entry.revisedAt && <> · Revised <time dateTime={entry.revisedAt}>{formatDate(entry.revisedAt)}</time></>}</p></details>}
      </footer>
    </div>
  </main>;
}
