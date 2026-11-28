import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIfStories, getIfStory } from "@/lib/ifStories";
import ChapterProse from "@/components/ChapterProse";
import StoryMeta from "@/components/StoryMeta";
import { SOURCE_WORK_URL, ifSourceUrl } from "@/lib/source";
import IfSigil from "@/components/art/IfSigil";
import { ifAccent } from "@/lib/palette";
import { getDialogueSpeakers } from "@/lib/dialogueAssist";
import ReadingOptions from "@/components/ReadingOptions";
import ReaderChrome from "@/components/ReaderChrome";
import { ChapterCompletion, VisitRecorder } from "@/components/ReadingProgress";
import ReadingPositionRecorder from "@/components/ReadingPosition";
import PassageReport from "@/components/PassageReport";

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
  return { title: s ? s.heading : "IF route" };
}

export default async function IfStoryPage({ params }: { params: Promise<{ story: string }> }) {
  const { story: storyParam } = await params;
  const story = getIfStory(storyParam);
  if (!story) notFound();

  const sourceUrl = ifSourceUrl(story.story) ?? SOURCE_WORK_URL;
  const speakers = getDialogueSpeakers(story.filePath);
  const href = `/if/${story.story}`;

  return (
    <main className="reader">
      <VisitRecorder href={href} title={story.title} kindLabel={story.label} context="IF routes" />
      <ReadingPositionRecorder key={href} href={href} title={story.title} kindLabel={story.label} context="IF routes" />
      <ReaderChrome key={href} />
      <div className="measure">
        <header className="reader-head">
          <div className="reader-crumb-row">
            <p className="reader-crumb"><Link href="/if">IF routes</Link>, {story.label}</p>
            <ReadingOptions hasSpeakerMap={Object.keys(speakers).length > 0} />
          </div>
          <div className="reader-title">
            <div>
              <h1>{story.title}</h1>
              <StoryMeta blurb={story.blurb} wordCount={story.wordCount} />
            </div>
            <IfSigil story={story.story} size={88} style={{ color: ifAccent(story.story) }} />
          </div>
        </header>

        <ChapterProse markdown={story.body} speakers={speakers} search={{ title: story.title, context: `IF route, ${story.label}` }} />

        <footer className="chapter-end">
          <p className="end-line">End of {story.label}</p>
          <ChapterCompletion key={href} href={href} />
          <div className="after-links">
            <Link href="/if">All IF routes</Link>
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">Read this route in Japanese<span className="sr-only"> (opens in a new tab)</span></a>
            <PassageReport key={href} href={href} title={story.title} kindLabel={story.label} context="IF routes" />
          </div>
        </footer>
      </div>
    </main>
  );
}
