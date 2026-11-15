import Link from "next/link";
import { getArcs } from "@/lib/chapters";
import Genko from "@/components/Genko";
import { ContinueLink } from "@/components/ReadingProgress";
import { formatAbout } from "@/lib/readingStats";

const NUMBER_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const say = (n: number) => NUMBER_WORDS[n] ?? String(n);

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
          {arcs.map((arc) => {
            const arcWords = arc.entries.reduce((sum, e) => sum + e.wordCount, 0);
            return (
              <li key={arc.arc}>
                <Link href={`/arc/${arc.arcSlug}`} id={`arc-${arc.arc}`} className={`arc-block${arc.chapterCount === 0 ? " arc-pending" : ""}`} data-arc={arc.arc} aria-labelledby={`arc-${arc.arc}-title`} aria-describedby={`arc-${arc.arc}-meta`}>
                  {arc.nameJa && <Genko text={arc.nameJa.split("・").reduce((a, b) => (Array.from(b).length > Array.from(a).length ? b : a))} rows={7} cell={24} />}
                  <div className="arc-head">
                    <h3 id={`arc-${arc.arc}-title`}>
                      <span className="arc-num">Arc {arc.arc}</span>
                      {arc.name ?? arc.title}
                    </h3>
                    <p id={`arc-${arc.arc}-meta`}>
                      {arc.chapterCount === 0
                        ? "Not translated yet."
                        : <>{arc.complete ? `Complete in ${arc.chapterCount} chapters` : `${say(arc.chapterCount).replace(/^./, (c) => c.toUpperCase())} ${arc.chapterCount === 1 ? "chapter" : "chapters"} so far`}, {formatAbout(arcWords)}</>}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
