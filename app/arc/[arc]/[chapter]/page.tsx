import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllChapters, getChapter, getAdjacentChapters } from "@/lib/chapters";
import { arcFullTitle } from "@/lib/arcs";
import { arcAccent } from "@/lib/palette";
import ChapterProse from "@/components/ChapterProse";
import StoryMeta from "@/components/StoryMeta";
import { TranslationNoticeLine } from "@/components/TranslationNotice";
import { SOURCE_WORK_URL, chapterSourceUrl } from "@/lib/source";
import { getDialogueSpeakers } from "@/lib/dialogueAssist";
import DialogueAssistToggle from "@/components/DialogueAssistToggle";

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
      className="mx-auto min-w-0 max-w-[70ch] px-4 pb-20 sm:px-8"
      style={{ "--accent": accent } as React.CSSProperties}
    >
      <nav
        aria-label="Breadcrumb"
        className="flex items-center justify-between pt-8 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-stone-500"
      >
        <Link href="/" className="tap transition-colors hover:text-stone-300">
          Library
        </Link>
        <Link
          href={`/arc/${entry.arcSlug}`}
          className="tap transition-colors hover:text-stone-300"
        >
          Arc {entry.arc}
        </Link>
      </nav>

      <div className="mt-6">
        <TranslationNoticeLine sourceUrl={sourceUrl} />
      </div>

      <DialogueAssistToggle />

      {/* Chapter plate. The rule carries the arc's accent, which is the only
          place colour identifies where you are while reading. */}
      <header className="pb-2 pt-8 text-center">
        <p className="eyebrow" style={{ color: accent, opacity: 0.8 }}>
          {entry.kindLabel}
        </p>
        <h1 className="mt-2.5 font-serif text-2xl text-stone-100 sm:text-3xl">{entry.title}</h1>
        <hr className="rule-accent mx-auto mt-6 w-24" />
      </header>

      <StoryMeta context={arcFullTitle(entry.arc)} wordCount={entry.wordCount} />

      <ChapterProse markdown={entry.body} speakers={speakers} />

      <div className="mt-20 flex items-start justify-between gap-6 border-t border-[var(--rule)] pt-8 font-sans text-sm">
        {prev ? (
          <Link
            href={`/arc/${prev.arcSlug}/${prev.slug}`}
            className="group max-w-[45%] text-stone-500 transition-colors hover:text-stone-200"
          >
            <span className="text-[0.6875rem] uppercase tracking-[0.14em]">
              ← {prev.kindLabel}
            </span>
            <span className="mt-1 block truncate font-serif text-stone-400 transition-colors group-hover:text-stone-200">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/arc/${next.arcSlug}/${next.slug}`}
            className="group max-w-[45%] text-right text-stone-500 transition-colors hover:text-stone-200"
          >
            <span className="text-[0.6875rem] uppercase tracking-[0.14em]">
              {next.kindLabel} →
            </span>
            <span className="mt-1 block truncate font-serif text-stone-400 transition-colors group-hover:text-stone-200">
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
