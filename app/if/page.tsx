import Link from "next/link";
import type { Metadata } from "next";
import { getIfStories } from "@/lib/ifStories";
import { formatMinutes } from "@/lib/readingStats";
import EmptyCollection from "@/components/EmptyCollection";
import { ReadMark } from "@/components/ReadingProgress";

export function generateMetadata(): Metadata { return { title: "IF routes", alternates: { canonical: "/if" }, robots: { index: getIfStories().length > 0, follow: true } }; }

export default function IfPage() {
  const stories = getIfStories();
  if (!stories.length) {
    return (
      <EmptyCollection
        mark="if"
        title="No IF routes yet."
        description="No IF routes are available in this edition yet."
      />
    );
  }
  return (
    <main className="shell page">
      <h1>IF routes</h1>
      <p className="page-lede">Side stories where one choice goes the other way and the story never comes back. They’re listed in the order they split from the main story.</p>
      <ol className="route-list">
        {stories.map((s) => (
          <li key={s.story}>
            <Link className="route-row" href={`/if/${s.story}`}>
              <span>
                <h2>{s.label}</h2>
                {s.blurb && <p className="spoiler-title">{s.blurb}</p>}
              </span>
              <span className="toc-side"><ReadMark href={`/if/${s.story}`} /><span>{formatMinutes(s.wordCount)}</span></span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
