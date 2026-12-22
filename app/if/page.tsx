import Link from "next/link";
import type { Metadata } from "next";
import { getIfStories } from "@/lib/ifStories";
import { formatMinutes } from "@/lib/readingStats";
import EmptyCollection from "@/components/EmptyCollection";
import { ReadMark } from "@/components/ReadingProgress";

export const metadata: Metadata = { title: "IF routes" };

export default function IfPage() {
  const stories = getIfStories();
  if (!stories.length) {
    return (
      <EmptyCollection
        mark="if"
        title="No IF routes yet."
        description="IF routes are side stories where one choice goes the other way and the story never comes back. They’ll be listed here once they’re translated."
      />
    );
  }
  return (
    <main className="shell page">
      <h1>IF routes</h1>
      <p className="page-lede" style={{ maxWidth: "34em" }}>Side stories where one choice goes the other way and the story never comes back. They’re listed in the order they split from the main story.</p>
      <ol className="route-list">
        {stories.map((s) => (
          <li key={s.story}>
            <Link className="route-row" href={`/if/${s.story}`}>
              <span>
                <h2>{s.label}</h2>
                {s.blurb && <p>{s.blurb}</p>}
              </span>
              <span className="toc-side"><ReadMark href={`/if/${s.story}`} /><span>{formatMinutes(s.wordCount)}</span></span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
