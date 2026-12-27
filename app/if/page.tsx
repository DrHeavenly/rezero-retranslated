import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { getIfRoutes } from "@/lib/ifStories";
import { formatMinutes } from "@/lib/readingStats";
import Cover from "@/components/Cover";
import EmptyCollection from "@/components/EmptyCollection";
import { ReadMark } from "@/components/ReadingProgress";

const description = "Tappei Nagatsuki’s what-if side stories to the Re:Zero web novel, in English.";

export const metadata: Metadata = {
  title: "IF routes",
  description,
  alternates: { canonical: "/if" },
  openGraph: { title: "IF routes", description, url: "/if" },
};

export default function IfPage() {
  const routes = getIfRoutes();
  if (!routes.length) {
    return <EmptyCollection mark="if" title="No IF routes yet." description="IF routes are what-if side stories to the main novel." />;
  }
  return (
    <main className="shell page">
      <h1>IF routes</h1>
      <ol className="shelf routes">
        {routes.map(({ route, name, nameJa, branch, parts }, i) => (
          <li key={route} id={route} className="volume" style={{ "--i": i } as CSSProperties}>
            <Cover volume={route} nameJa={nameJa} />
            <div className="volume-text">
              <h2><Link className="route-link" href={`/if/${parts[0].story}`}>{name} IF</Link></h2>
              {parts.length > 1 && <p className="volume-facts">{branch}</p>}
              {parts.map((part) => (
                <p key={part.story} className="volume-facts">
                  {parts.length > 1 ? <Link href={`/if/${part.story}`}>Part {part.part}, {formatMinutes(part.wordCount)}</Link> : `${branch}, ${formatMinutes(part.wordCount)}`}
                  {" "}<ReadMark href={`/if/${part.story}`} />
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
