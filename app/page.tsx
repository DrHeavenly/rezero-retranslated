import Link from "next/link";
import type { CSSProperties } from "react";
import { getArcs } from "@/lib/chapters";
import ArcCover from "@/components/ArcCover";
import { ArcReadCount, StartOrContinue } from "@/components/ReadingProgress";
import { formatAbout } from "@/lib/readingStats";
import { libraryStatus } from "@/lib/libraryStatus";

export default function LibraryPage() {
  const arcs = getArcs();
  const first = arcs.find((arc) => arc.chapterCount > 0)?.entries[0];

  return (
    <main>
      <section className="shell hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Re:Zero<span className="hero-subtitle">Starting Life in Another World</span></h1>
        <div>
          <p className="hero-lede">Tappei Nagatsuki’s web novel in a new English translation, made from the Japanese and checked against it. {libraryStatus(arcs).replace(/(Arcs?|Chapter) (?=\d)/g, "$1\u00a0")}</p>
          {first && <div className="hero-action"><StartOrContinue href={`/arc/${first.arcSlug}/${first.slug}`} label={`Start with Arc ${first.arc}`} /></div>}
        </div>
      </section>

      <ul className="shell shelf" aria-label="Arcs">
        {arcs.map((arc, i) => {
          const words = arc.entries.reduce((sum, e) => sum + e.wordCount, 0);
          return (
            <li key={arc.arc} style={{ "--i": i } as CSSProperties}>
              <Link href={`/arc/${arc.arcSlug}`} className="volume">
                <ArcCover arc={arc.arc} nameJa={arc.nameJa} />
                <span className="volume-text">
                  <span className="volume-num">Arc {arc.arc}</span>
                  <h2>{arc.name ?? arc.title}</h2>
                  <span className="volume-facts">{arc.chapterCount === 0 ? "Not translated yet" : `${arc.chapterCount} chapters, ${formatAbout(words)}`}</span>
                  <ArcReadCount hrefs={arc.entries.map((e) => `/arc/${e.arcSlug}/${e.slug}`)} />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
