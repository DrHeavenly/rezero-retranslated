import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { getIfStories, getIfStory } from "@/lib/ifStories";
import ChapterProse from "@/components/ChapterProse";
import { SOURCE_WORK_URL, ifSourceUrl } from "@/lib/source";
import { excerpt, readingMinutes } from "@/lib/readingStats";
import { getDialogueSpeakers } from "@/lib/dialogueAssist";
import ReaderChrome from "@/components/ReaderChrome";
import { ChapterCompletion, VisitRecorder } from "@/components/ReadingProgress";
import ReadingPositionRecorder from "@/components/ReadingPosition";
import IntentLink from "@/components/IntentLink";
import JapaneseTitle from "@/components/JapaneseTitle";
import Scene from "@/components/Scene";
import PassageReport from "@/components/PassageReport";
import { fileVersion } from "@/lib/fileVersion";
import { ifEpubFile } from "@/lib/epub";
import { coverCloth } from "@/lib/palette";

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
  if (!s) return { title: "IF route" };
  const title = `${s.title} (${s.label})`;
  const description = excerpt(s.body);
  const url = `/if/${s.story}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article" } };
}

export default async function IfStoryPage({ params }: { params: Promise<{ story: string }> }) {
  const { story: storyParam } = await params;
  const story = getIfStory(storyParam);
  if (!story) notFound();

  const sourceUrl = ifSourceUrl(story.story) ?? SOURCE_WORK_URL;
  const speakers = getDialogueSpeakers(story.filePath);
  const href = `/if/${story.story}`;
  const stories = getIfStories();
  const at = stories.indexOf(story);
  const next = stories[at + 1];
  const previousPart = stories[at - 1]?.route === story.route ? stories[at - 1] : undefined;
  const panel = next && coverCloth(next.route);

  return (
    <main className="reader">
      <VisitRecorder href={href} title={story.title} kindLabel={story.label} context="IF routes" />
      <ReadingPositionRecorder key={`position:${href}`} href={href} title={story.title} kindLabel={story.label} context="IF routes" />
      <ReaderChrome key={`chrome:${href}`} title={story.title} backHref={`/if#${story.route}`} backLabel="IF routes" minutes={readingMinutes(story.wordCount)} hasSpeakers={Object.keys(speakers).length > 0} nextHref={next && `/if/${next.story}`} />
      <div className="measure">
        <header className="reader-head">
          <p className="reader-crumb"><Link href={`/if#${story.route}`}>IF routes</Link>, {story.label}</p>
          <h1>{story.title}</h1>
          {story.titleJa && <JapaneseTitle>{story.titleJa}</JapaneseTitle>}
          {!previousPart && (
            <>
              {story.blurb && story.spoilsThrough && (
                <details className="spoiler">
                  <summary>This route contains spoilers through Arc {story.spoilsThrough}. <span className="text-link" /></summary>
                  <p>{story.blurb}</p>
                </details>
              )}
              <p className="reader-download"><a className="text-link" href={`/download/${ifEpubFile(story.route)}`} download>Download EPUB</a></p>
            </>
          )}
        </header>

        <ChapterProse markdown={story.body} speakers={speakers} search={{ title: story.title, context: `IF route, ${story.label}` }} />

        <footer className="chapter-end">
          {next && panel && (
            <Link className="next-chapter" href={`/if/${next.story}`} rel="next" style={{ "--ground": panel.ground, "--low": panel.low, "--on": panel.on } as CSSProperties}>
              <Scene volume={next.route} wide />
              <span className="next-where">Next: {next.label}</span>
              <strong>{next.title}</strong>
            </Link>
          )}
          <div className="after-links">
            <ChapterCompletion key={href} href={href} />
            {previousPart && <IntentLink href={`/if/${previousPart.story}`} rel="prev">Previous part</IntentLink>}
            <Link href={`/if#${story.route}`}>All IF routes</Link>
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">Read in Japanese<span className="sr-only"> (opens in a new tab)</span></a>
            <PassageReport key={`report:${href}`} href={href} title={story.title} kindLabel={story.label} context="IF routes" version={fileVersion(story.filePath)} />
          </div>
        </footer>
      </div>
    </main>
  );
}
