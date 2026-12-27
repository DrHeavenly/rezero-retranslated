import Link from "next/link";
import type { CSSProperties } from "react";
import { getArcs } from "@/lib/chapters";
import { getIfRoutes } from "@/lib/ifStories";
import Cover from "@/components/Cover";
import Spine from "@/components/Spine";
import { ArcReadCount, StartOrContinue } from "@/components/ReadingProgress";
import { arcFacts } from "@/lib/libraryStatus";

export default function LibraryPage() {
  const arcs = getArcs();
  const first = arcs.find((arc) => arc.chapterCount > 0)?.entries[0];

  const chapters = arcs.flatMap((arc) => arc.entries.map((e): [string, string] => [`/arc/${e.arcSlug}/${e.slug}`, `${arc.shortTitle}, ${e.kindLabel}`]));
  const routes = getIfRoutes();
  const parts = routes.flatMap((route) => route.parts.map((part): [string, string] => [`/if/${part.story}`, part.label]));

  return (
    <main>
      <section className="shell hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Re:Zero<span className="hero-subtitle">Starting Life in Another World</span></h1>
        <div>
          <p className="hero-lede">Tappei Nagatsuki’s web novel in English.</p>
          {first && <div className="hero-action"><StartOrContinue href={`/arc/${first.arcSlug}/${first.slug}`} label={`Start with Arc ${first.arc}`} sequences={[chapters, parts]} /></div>}
        </div>
      </section>

      <ul className="shell shelf" aria-label="Arcs">
        {arcs.map((arc, i) => (
          <li key={arc.arc} style={{ "--i": i } as CSSProperties}>
            <Link href={`/arc/${arc.arcSlug}`} className="volume">
              <Cover volume={arc.arc} nameJa={arc.nameJa} />
              <span className="volume-text">
                <h2>{arc.name ?? arc.title}</h2>
                <span className="volume-facts">{arcFacts(arc)}</span>
                <ArcReadCount hrefs={arc.entries.map((e) => `/arc/${e.arcSlug}/${e.slug}`)} />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {routes.length > 0 && (
        <section className="shell spines" aria-labelledby="if-title">
          <div>
            <h2 id="if-title">IF routes</h2>
            <p>What-if side stories, in the order they leave the main story.</p>
            <p><Link className="text-link" href="/if">About each route</Link></p>
          </div>
          <ul>
            {routes.map((route) => (
              <li key={route.route}><Link href={`/if/${route.parts[0].story}`}><Spine volume={route.route} name={route.name} nameJa={route.nameJa} /></Link></li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
