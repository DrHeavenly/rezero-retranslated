import Link from "next/link";
import { getArcs } from "@/lib/chapters";
import Genko from "@/components/Genko";
import { ContinueLink } from "@/components/ReadingProgress";

export default function LibraryPage() {
  const arcs = getArcs();
  const first = arcs.find((arc) => arc.chapterCount > 0)?.entries[0];

  return (
    <main>
      <section className="shell hero" aria-labelledby="hero-title">
        <div>
          <h1 id="hero-title">Re:Zero<span className="hero-subtitle">Starting Life in Another World</span></h1>
          <p className="hero-lede">Tappei Nagatsuki’s web novel in a new English translation. Every chapter is translated from the Japanese and checked against it again before it goes up here.</p>
          <div className="hero-actions">
            {first && <Link className="btn btn-ink" href={`/arc/${first.arcSlug}/${first.slug}`}>Start with Arc {first.arc}</Link>}
            <ContinueLink />
          </div>
        </div>
        {/* The title as it runs on Syosetu, on manuscript paper. */}
        <Genko className="hero-genko" text="Re:ゼロから始める異世界生活" rows={7} cell={84} ink label="Re:ゼロから始める異世界生活, the novel's Japanese title" />
      </section>

      <div className="shell">
        <p className="so-far">Arc 7 is finished, Arc 8 is in progress.</p>
      </div>

      <section className="shell arcs" aria-labelledby="arcs-title">
        <h2 id="arcs-title">The arcs</h2>

        <ul className="arc-list">
          {arcs.map((arc) => (
            <li key={arc.arc} data-arc={arc.arc}>
              <Link href={`/arc/${arc.arcSlug}`} id={`arc-${arc.arc}`} className="arc-block" aria-labelledby={`arc-${arc.arc}-title`} aria-describedby={arc.chapterCount === 0 ? `arc-${arc.arc}-meta` : undefined}>
                <div className="arc-artwork">
                  {arc.nameJa && <Genko text={arc.nameJa} rows={Math.min(6, Array.from(arc.nameJa).length)} cell={32} />}
                </div>
                <div className="arc-head">
                  <h3 id={`arc-${arc.arc}-title`}>{arc.name ?? arc.title}</h3>
                  {arc.chapterCount === 0 && <p id={`arc-${arc.arc}-meta`}>Not translated yet.</p>}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
