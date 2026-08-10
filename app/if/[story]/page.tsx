import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIfStories, getIfStory } from "@/lib/ifStories";
import ChapterProse from "@/components/ChapterProse";
import StoryMeta from "@/components/StoryMeta";
import { SOURCE_WORK_URL, ifSourceUrl } from "@/lib/source";
import IfSigil from "@/components/art/IfSigil";
import ArtCredit from "@/components/ArtCredit";
import { ifAccent } from "@/lib/palette";
import WipBadge from "@/components/WipBadge";
import IfWipNotice from "@/components/IfWipNotice";
import { getDialogueSpeakers } from "@/lib/dialogueAssist";
import DialogueAssistToggle from "@/components/DialogueAssistToggle";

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

  return (
    <main
      className="mx-auto min-w-0 max-w-[70ch] px-4 pb-20 sm:px-8"
      style={{ "--section-accent": accent } as React.CSSProperties}
    >
      <nav
        aria-label="Breadcrumb"
        className="flex items-center justify-between pt-8 font-sans text-[0.6875rem] uppercase tracking-[0.18em] text-faint"
      >
        <Link href="/" className="tap transition-colors hover:text-body">
          Library
        </Link>
        <Link href="/if" className="tap inline-flex items-center gap-2 transition-colors hover:text-body">
          IF Routes
          <WipBadge />
        </Link>
      </nav>

      <div className="mt-6">
        <IfWipNotice />
      </div>

      <DialogueAssistToggle />

      {/* Title plate, with the route's own broken seal. */}
      <header className="pb-2 pt-6 text-center">
        <IfSigil
          story={story.story}
          size={78}
          className="mx-auto opacity-70"
          style={{ color: accent }}
        />
        <h1 className="mt-6 font-serif text-2xl text-ink sm:text-3xl">{story.heading}</h1>
        <ArtCredit artKey="if-sigil" className="mt-6" />
      </header>

      <StoryMeta
        context="Alternate-timeline IF route"
        blurb={story.blurb}
        wordCount={story.wordCount}
      />

      <ChapterProse markdown={story.body} speakers={speakers} />

      <p className="mt-16 text-center font-sans text-xs text-ghost">
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="tap underline decoration-rule underline-offset-4 transition-colors hover:text-accent"
        >
          Read this route in the original Japanese
          <span aria-hidden="true"> ↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>

      <div className="mt-12 border-t border-[var(--rule)] pt-8 text-center font-sans text-sm">
        <Link href="/if" className="inline-flex items-center gap-2 text-faint transition-colors hover:text-ink">
          ← All IF Routes
          <WipBadge />
        </Link>
      </div>
    </main>
  );
}
