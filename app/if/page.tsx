import Link from "next/link";
import type { Metadata } from "next";
import { getIfRoutes } from "@/lib/ifStories";
import { ifEpubFile } from "@/lib/epub";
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
      <p className="page-lede">What-if side stories, in the order they leave the main story.</p>
      <ol className="routes">
        {routes.map(({ route, name, nameJa, title, blurb, parts }) => (
          <li key={route} id={route} className="route">
            <Cover volume={route} nameJa={nameJa} />
            <div>
              <h2><Link className="route-link" href={`/if/${parts[0].story}`}>{name} IF</Link></h2>
              <p className="route-title">{title}</p>
              {blurb && <p className="route-blurb">{blurb}</p>}
              <p className="route-facts">
                {parts.map((part) => (
                  <span key={part.story}>
                    {parts.length > 1 && <Link className="text-link" href={`/if/${part.story}`}>Part {part.part}</Link>}
                    {formatMinutes(part.wordCount)}
                    <ReadMark href={`/if/${part.story}`} />
                  </span>
                ))}
                <a href={`/download/${ifEpubFile(route)}`} download>Download EPUB<span className="sr-only"> of {name} IF</span></a>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
