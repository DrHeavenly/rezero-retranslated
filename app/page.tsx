import Link from "next/link";
import type { CSSProperties } from "react";
import { getArcs } from "@/lib/chapters";
import ArcCover from "@/components/ArcCover";
import { ArcReadCount, StartOrContinue } from "@/components/ReadingProgress";
import { arcFacts } from "@/lib/libraryStatus";

export default function LibraryPage() {
  const arcs = getArcs();
  const first = arcs.find((arc) => arc.chapterCount > 0)?.entries[0];

  const chapters = arcs.flatMap((arc) => arc.entries.map((e): [string, string] => [`/arc/${e.arcSlug}/${e.slug}`, `${arc.shortTitle}, ${e.kindLabel}`]));

  return (
    <main>
      <section className="shell hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Re:Zero<span className="hero-subtitle">Starting Life in Another World</span></h1>
        <div>
          <p className="hero-lede">Tappei Nagatsuki’s web novel in English.</p>
          {first && <div className="hero-action"><StartOrContinue href={`/arc/${first.arcSlug}/${first.slug}`} label={`Start with Arc ${first.arc}`} chapters={chapters} /></div>}
        </div>
      </section>

      <ul className="shell shelf" aria-label="Arcs">
        {arcs.map((arc, i) => (
          <li key={arc.arc} style={{ "--i": i } as CSSProperties}>
            <Link href={`/arc/${arc.arcSlug}`} className="volume">
              <ArcCover arc={arc.arc} nameJa={arc.nameJa} />
              <span className="volume-text">
                <h2>{arc.name ?? arc.title}</h2>
                <span className="volume-facts">{arcFacts(arc)}</span>
                <ArcReadCount hrefs={arc.entries.map((e) => `/arc/${e.arcSlug}/${e.slug}`)} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
