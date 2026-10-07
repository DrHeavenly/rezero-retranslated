import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllChapters, getChapter, getAdjacentChapters } from "@/lib/chapters";
import { arcFullTitle } from "@/lib/arcs";
import { arcAccent } from "@/lib/palette";
import ChapterProse from "@/components/ChapterProse";
import StoryMeta from "@/components/StoryMeta";
import { SOURCE_WORK_URL, chapterSourceUrl } from "@/lib/source";
import { getDialogueSpeakers } from "@/lib/dialogueAssist";
import ReadingOptions from "@/components/ReadingOptions";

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

  const accent = arcAccent(entry.arc);
  const speakers = getDialogueSpeakers(entry.filePath);

  return (
    <main
      className="mx-auto min-w-0 max-w-[var(--measure)] px-4 pb-20 sm:px-8"
      style={{ "--section-accent": accent } as React.CSSProperties}
    >
      <nav
        aria-label="Breadcrumb"
        className="flex items-center justify-between pt-8 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-faint"
      >
        <Link href="/" className="tap transition-colors hover:text-body">
          Library
        </Link>
        <Link
          href={`/arc/${entry.arcSlug}`}
          className="tap transition-colors hover:text-body"
        >
          Arc {entry.arc}
        </Link>
      </nav>

      <ReadingOptions hasSpeakerMap={speakers.length > 0} />

      {/* Nothing in this header carries the arc's colour. Where you are is said
          in words — the breadcrumb above, the arc title in the meta strip
          below — and the arc's colour is left to the sigil on its own page. */}
      <header className="pb-2 pt-8 text-center">
        <p className="eyebrow">{entry.kindLabel}</p>
        <h1 className="mt-2.5 font-serif text-2xl text-ink sm:text-3xl">{entry.title}</h1>
        <hr className="rule-center mx-auto mt-6 w-24" />
      </header>

      <StoryMeta context={arcFullTitle(entry.arc)} wordCount={entry.wordCount} />

      <ChapterProse markdown={entry.body} speakers={speakers} />

      {/* The episode this chapter was rendered from. A reader who wants to check
          the translation against the original should not have to hunt for it. */}
      <p className="mt-16 text-center font-sans text-xs text-ghost">
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="tap underline decoration-rule underline-offset-4 transition-colors hover:text-ink"
        >
          Read this chapter in the original Japanese
          <span aria-hidden="true"> ↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>

      <div className="mt-12 flex items-start justify-between gap-6 border-t border-[var(--rule)] pt-8 font-sans text-sm">
        {prev ? (
          <Link
            href={`/arc/${prev.arcSlug}/${prev.slug}`}
            className="group max-w-[45%] text-faint transition-colors hover:text-ink"
          >
            <span className="text-[0.6875rem] uppercase tracking-[0.14em]">
              ← {prev.kindLabel}
            </span>
            <span className="mt-1 block truncate font-serif text-muted transition-colors group-hover:text-ink">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/arc/${next.arcSlug}/${next.slug}`}
            className="group max-w-[45%] text-right text-faint transition-colors hover:text-ink"
          >
            <span className="text-[0.6875rem] uppercase tracking-[0.14em]">
              {next.kindLabel} →
            </span>
            <span className="mt-1 block truncate font-serif text-muted transition-colors group-hover:text-ink">
              {next.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </div>
    </main>
  );
}
