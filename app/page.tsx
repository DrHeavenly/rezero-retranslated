import Link from "next/link";
import { getArcs } from "@/lib/chapters";
import Genko from "@/components/Genko";
import { ContinueLink } from "@/components/ReadingProgress";
import { formatAbout } from "@/lib/readingStats";

export default function LibraryPage() {
  const arcs = getArcs();
  const open = arcs.filter((arc) => arc.chapterCount > 0);
  const sealed = arcs.filter((arc) => arc.chapterCount === 0);
  const first = open[0]?.entries[0];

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
        <p className="library-news">Arc 7 is finished, Arc 8 is in progress.</p>
      </div>

      <section className="shell arcs" aria-labelledby="arcs-title">
        <h2 id="arcs-title">The arcs</h2>

        <ul className="arc-grid">
          {open.map((arc) => {
            const arcWords = arc.entries.reduce((sum, e) => sum + e.wordCount, 0);
            return (
              <li key={arc.arc} data-arc={arc.arc}>
                <Link href={`/arc/${arc.arcSlug}`} id={`arc-${arc.arc}`} className="arc-card" aria-labelledby={`arc-${arc.arc}-title`} aria-describedby={`arc-${arc.arc}-meta`}>
                  <div className="arc-card-kicker">
                    <span className="arc-num">Arc {arc.arc}</span>
                    <span className="arc-status">{arc.complete ? "Complete" : "In progress"}</span>
                  </div>
                  <h3 id={`arc-${arc.arc}-title`}>{arc.name ?? arc.title}</h3>
                  {arc.nameJa && <p className="arc-original" lang="ja">{arc.nameJa}</p>}
                  <div className="arc-card-bottom">
                    <p id={`arc-${arc.arc}-meta`}>{arc.chapterCount} {arc.chapterCount === 1 ? "chapter" : "chapters"} · {formatAbout(arcWords)}</p>
                    <span className="arc-card-arrow" aria-hidden="true">→</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        {sealed.length > 0 && (
          <div className="upcoming-arcs">
            <h3>Still to come</h3>
            <ul className="sealed" aria-label="Arcs not translated yet">
              {sealed.map((arc) => (
                <li key={arc.arc} className="sealed-arc" data-arc={arc.arc}>
                  <Link href={`/arc/${arc.arcSlug}`}>
                    <span className="arc-num">Arc {arc.arc}</span>
                    <h4>{arc.name ?? arc.title}</h4>
                    {arc.nameJa && <p className="arc-original" lang="ja">{arc.nameJa}</p>}
                    <p className="arc-status">Not translated yet.</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  );
}
