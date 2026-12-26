import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIfStories, getIfStory } from "@/lib/ifStories";
import ChapterProse from "@/components/ChapterProse";
import { SOURCE_WORK_URL, ifSourceUrl } from "@/lib/source";
import { readingMinutes } from "@/lib/readingStats";
import { getDialogueSpeakers } from "@/lib/dialogueAssist";
import ReaderChrome from "@/components/ReaderChrome";
import { ChapterCompletion, VisitRecorder } from "@/components/ReadingProgress";
import ReadingPositionRecorder from "@/components/ReadingPosition";
import PassageReport from "@/components/PassageReport";
import { fileVersion } from "@/lib/fileVersion";

// Every page is built ahead; any other address is a 404.
export const dynamicParams = false;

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
      <ReadingPositionRecorder key={`position:${href}`} href={href} title={story.title} kindLabel={story.label} context="IF routes" />
      <ReaderChrome key={`chrome:${href}`} title={story.title} backHref="/if" backLabel="IF routes" minutes={readingMinutes(story.wordCount)} hasSpeakers={Object.keys(speakers).length > 0} />
      <div className="measure">
        <header className="reader-head">
          <p className="reader-crumb"><Link href="/if">IF routes</Link>, {story.label}</p>
          <h1>{story.title}</h1>
          {story.blurb && <p className="reader-blurb">{story.blurb}</p>}
        </header>

        <ChapterProse markdown={story.body} speakers={speakers} search={{ title: story.title, context: `IF route, ${story.label}` }} />

        <footer className="chapter-end">
          <div className="after-links">
            <ChapterCompletion key={href} href={href} />
            <Link href="/if">All IF routes</Link>
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">Read in Japanese<span className="sr-only"> (opens in a new tab)</span></a>
            <PassageReport key={`report:${href}`} href={href} title={story.title} kindLabel={story.label} context="IF routes" version={fileVersion(story.filePath)} />
          </div>
        </footer>
      </div>
    </main>
  );
}
