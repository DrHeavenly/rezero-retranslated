import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { getIfStories, getIfStory } from "@/lib/ifStories";
import ChapterProse from "@/components/ChapterProse";
import StoryMeta from "@/components/StoryMeta";
import { SOURCE_WORK_URL, ifSourceUrl } from "@/lib/source";
import IfSigil from "@/components/art/IfSigil";
import ArtCredit from "@/components/ArtCredit";
import { ifAccent } from "@/lib/palette";
import { getDialogueSpeakers } from "@/lib/dialogueAssist";
import ReadingOptions from "@/components/ReadingOptions";
import { VisitRecorder } from "@/components/ReadingProgress";
import Star from "@/components/art/Star";

export function generateStaticParams() {
  return getIfStories().map((s) => ({ story: s.story }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ story: string }>;
}): Promise<Metadata> {
  const { story } = await params;
  const s = getIfStory(story);
  return { title: s ? s.heading : "IF Story" };
}

export default async function IfStoryPage({ params }: { params: Promise<{ story: string }> }) {
  const { story: storyParam } = await params;
  const story = getIfStory(storyParam);
  if (!story) notFound();

  const sourceUrl = ifSourceUrl(story.story) ?? SOURCE_WORK_URL;
  const accent = ifAccent(story.story);
  const speakers = getDialogueSpeakers(story.filePath);
  const href = `/if/${story.story}`;

  return (
    <main className="reader" style={{ "--section-accent": accent } as CSSProperties}>
      <VisitRecorder href={href} title={story.title} kindLabel={story.label} context="IF" />
      <div className="shell-narrow">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/">Library</Link><span className="sep" aria-hidden="true">/</span>
          <Link href="/if">IF Routes</Link><span className="sep" aria-hidden="true">/</span>
          <span aria-current="page">{story.label}</span>
        </nav>

        {/* Title plate, with the route's own broken seal. */}
        <header className="chapter-head">
          <IfSigil story={story.story} size={96} className="mx-auto" style={{ color: accent }} />
          <p className="label mt-5">{story.label}</p>
          <h1>{story.title}</h1>
          <StoryMeta context="Alternate-timeline IF route" blurb={story.blurb} wordCount={story.wordCount} />
          <ArtCredit artKey="if-sigil" className="mt-5" />
        </header>

        <ReadingOptions hasSpeakerMap={speakers.length > 0} />
      </div>

      <div className="shell-narrow">
        <ChapterProse markdown={story.body} speakers={speakers} />

        <footer className="chapter-end">
          <div className="end-mark">
            <Star />
            <span className="label">End of {story.label}</span>
          </div>
          <div>
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="source-link">
              Read this route in the original Japanese
              <span className="arrow arrow-up" aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </footer>

        <div className="back-row"><Link className="btn btn-ghost" href="/if"><span aria-hidden="true">←</span> All IF routes</Link></div>
      </div>
    </main>
  );
}
