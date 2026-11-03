import Link from "next/link";
import { getArcs } from "@/lib/chapters";
import Genko from "@/components/Genko";
import ChapterToc from "@/components/ChapterToc";
import { ContinueLink } from "@/components/ReadingProgress";
import { formatAbout } from "@/lib/readingStats";

const NUMBER_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const say = (n: number) => NUMBER_WORDS[n] ?? String(n);

export default function LibraryPage() {
  const arcs = getArcs();
  const open = arcs.filter((arc) => arc.chapterCount > 0);
  const sealed = arcs.filter((arc) => arc.chapterCount === 0);
  const done = open.filter((arc) => arc.complete);
  const chapters = open.reduce((total, arc) => total + arc.chapterCount, 0);
  const words = open.reduce((total, arc) => total + arc.entries.reduce((sum, e) => sum + e.wordCount, 0), 0);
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
        <p className="so-far">
          {done.length === open.length && open.length > 0
            ? <>{open.map((a) => `Arc ${a.arc}`).join(" and ")} {open.length === 1 ? "is" : "are"} complete: <strong>{chapters} chapters</strong>, {formatAbout(words)} of reading.</>
            : <>So far: <strong>{chapters} {chapters === 1 ? "chapter" : "chapters"}</strong> of {open.map((a) => `Arc ${a.arc}`).join(" and ")}, {formatAbout(words)} of reading.</>}
          {sealed.length > 0 && ` Arcs ${sealed[0].arc} to ${sealed[sealed.length - 1].arc} come after.`}
        </p>
      </div>

      <section className="shell arcs" aria-labelledby="arcs-title">
        <h2 id="arcs-title">The arcs</h2>

        {open.map((arc) => {
          const arcWords = arc.entries.reduce((sum, e) => sum + e.wordCount, 0);
          return (
            <section key={arc.arc} id={`arc-${arc.arc}`} className="arc-block" data-arc={arc.arc} aria-labelledby={`arc-${arc.arc}-title`}>
              {arc.nameJa && <Genko text={arc.nameJa} cell={52} />}
              <details className="arc-details">
                <summary className="arc-summary">
                  <div className="arc-head">
                    <h3 id={`arc-${arc.arc}-title`}>
                      <span className="arc-num">Arc {arc.arc}</span>
                      {arc.name ?? arc.title}
                    </h3>
                    <p>{arc.complete ? `Complete in ${arc.chapterCount} chapters` : `${say(arc.chapterCount).replace(/^./, (c) => c.toUpperCase())} ${arc.chapterCount === 1 ? "chapter" : "chapters"} so far`}, {formatAbout(arcWords)}</p>
                  </div>
                </summary>
                <p className="arc-overview"><Link href={`/arc/${arc.arcSlug}`}>Arc overview</Link></p>
                <ChapterToc entries={arc.entries} />
              </details>
            </section>
          );
        })}

        {sealed.length > 0 && (
          <ul className="sealed" aria-label="Arcs not translated yet">
            {sealed.map((arc, i) => (
              <li key={arc.arc} className="sealed-arc" data-arc={arc.arc}>
                {arc.nameJa && <Genko text={arc.nameJa} rows={6} cell={30} />}
                <div>
                  <p className="arc-num">Arc {arc.arc}</p>
                  <h3><Link href={`/arc/${arc.arcSlug}`}>{arc.name ?? arc.title}</Link></h3>
                  <p>{i === 0 && arcs.find((a) => a.arc === arc.arc - 1)?.complete ? "Up next." : "Not translated yet."}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
