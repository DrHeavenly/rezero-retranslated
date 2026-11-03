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
import ReaderBar from "@/components/ReaderBar";
import PassageActions from "@/components/PassageActions";
import { VisitRecorder, CompletionButton } from "@/components/ReadingProgress";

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
  return { title: s ? s.label : "IF route", alternates: { canonical: s ? `/if/${s.story}` : undefined } };
}

export default async function IfStoryPage({ params }: { params: Promise<{ story: string }> }) {
  const { story: storyParam } = await params;
  const story = getIfStory(storyParam);
  if (!story) notFound();

  const sourceUrl = ifSourceUrl(story.story) ?? SOURCE_WORK_URL;
  const speakers = getDialogueSpeakers(story.filePath);
  const href = `/if/${story.story}`;
  const identity = { href, title: story.title, kindLabel: story.label, context: "IF routes", revision: story.revision };

  return (
    <main className="reader">
      <VisitRecorder {...identity} />
      <div className="measure">
        <header className="reader-head" id="chapter-top">
          <p className="reader-crumb"><Link href="/if">IF routes</Link>, {story.label}</p>
          <div className="reader-title">
            <div>
              <h1>{story.title}</h1>
              <StoryMeta wordCount={story.wordCount} />
            </div>
            <IfSigil story={story.story} size={88} style={{ color: ifAccent(story.story) }} />
          </div>
        </header>

      </div>
      <ReaderBar label={story.label} contentsHref="/if" hasSpeakerMap={speakers.length > 0} />
      <div className="measure">
        <ChapterProse markdown={story.body} speakers={speakers} />

        <footer className="chapter-end">
          <p className="end-line">End of {story.label}</p>
          <div className="completion-action"><CompletionButton {...identity} /></div>
          <div className="after-links">
            <Link href="/if">All IF routes</Link>
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">{ifSourceUrl(story.story) ? "This route in Japanese" : "Japanese novel index"} ↗</a>
          </div>
          <PassageActions href={href} label={story.label} revision={story.revision} />
        </footer>
      </div>
    </main>
  );
}
