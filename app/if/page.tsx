import Link from "next/link";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { getIfStories } from "@/lib/ifStories";
import { ifAccent } from "@/lib/palette";
import { formatMinutes } from "@/lib/readingStats";
import IfSigil from "@/components/art/IfSigil";
import EmptyCollection from "@/components/EmptyCollection";

export const metadata: Metadata = { title: "IF Routes" };

export default function IfPage() {
  const stories = getIfStories();
  if (!stories.length) return <EmptyCollection label="IF routes" title="Other paths, still to come." description="No alternate-route translations are published in this edition yet." />;
  return (
    <main className="shell">
      <header className="page-head">
        <p className="eyebrow">Alternate stories</p>
        <h1>IF <em>routes</em></h1>
        <p>Timelines where one choice goes the other way. Ordered by where each one leaves the main story.</p>
      </header>
      <ul className="route-grid">
        {stories.map((s) => (
          <li key={s.story}>
            <Link className="route-card" href={`/if/${s.story}`} style={{ "--route-color": ifAccent(s.story) } as CSSProperties}>
              <IfSigil story={s.story} size={88} style={{ color: ifAccent(s.story) }} />
              <span>
                <span className="label">{s.label}</span>
                <h2>{s.title}</h2>
                {s.blurb && <p>{s.blurb}</p>}
                <span className="toc-time">{formatMinutes(s.wordCount)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
