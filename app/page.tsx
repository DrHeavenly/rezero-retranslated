import Link from "next/link";
import { getArcs } from "@/lib/chapters";
import { arcPalette } from "@/lib/palette";
import { ArcSigil } from "@/components/art/Sigil";
import HeroCrest from "@/components/art/HeroCrest";
import ChapterToc from "@/components/ChapterToc";
import { ContinueCard } from "@/components/ReadingProgress";
import { formatMinutes, readingMinutes } from "@/lib/readingStats";
import type { CSSProperties } from "react";

export default function LibraryPage() {
  const arcs = getArcs();
  const open = arcs.filter((arc) => arc.chapterCount > 0);
  const forthcoming = arcs.filter((arc) => arc.chapterCount === 0);
  const chapters = open.reduce((total, arc) => total + arc.chapterCount, 0);
  const words = open.reduce((total, arc) => total + arc.entries.reduce((sum, e) => sum + e.wordCount, 0), 0);
  const hours = readingMinutes(words) / 60;
  const first = open[0]?.entries[0];

  return (
    <main>
      <section className="shell hero" aria-labelledby="hero-title">
        <div>
          <p className="eyebrow">The web novel · in English</p>
          <h1 id="hero-title">Re:Zero,<em>re-translated.</em></h1>
          <p className="hero-lede">A fresh, independent English edition of <strong>Tappei Nagatsuki’s web novel</strong>, each chapter translated from the Japanese and reviewed against it again before it reaches the shelf.</p>
          <div className="hero-actions">
            {first && <Link className="btn btn-primary" href={`/arc/${first.arcSlug}/${first.slug}`}>Start reading <span className="arrow" aria-hidden="true">→</span></Link>}
            <Link className="btn btn-ghost" href="/about">How it’s made</Link>
          </div>
          <ContinueCard />
        </div>
        <HeroCrest arcs={arcs.map((a) => a.arc)} />
      </section>

      <section className="shell" aria-label="The library in numbers">
        <dl className="stats">
          <div className="stat"><dt className="label">Chapters</dt><dd className="stat-value">{chapters}</dd></div>
          <div className="stat"><dt className="label">Words</dt><dd className="stat-value">{Math.round(words / 1000)}<small>k</small></dd></div>
          <div className="stat"><dt className="label">Hours of reading</dt><dd className="stat-value">{hours < 10 ? hours.toFixed(1) : Math.round(hours)}</dd></div>
          <div className="stat"><dt className="label">Arcs on the shelf</dt><dd className="stat-value">{open.length}<small>/{arcs.length}</small></dd></div>
        </dl>
      </section>

      <section className="shell" id="contents" aria-labelledby="contents-title">
        <div className="section-head">
          <div><p className="eyebrow plain">Contents</p><h2 id="contents-title">The main story, <em>one chapter at a time.</em></h2></div>
          <p>New chapters join the library as they finish review. Arcs fill in from the start.</p>
        </div>

        {open.map((arc) => {
          const arcWords = arc.entries.reduce((sum, e) => sum + e.wordCount, 0);
          return (
            <section key={arc.arc} id={`arc-${arc.arc}`} className="arc-block" data-arc={arc.arc} style={{ "--arc-color": arcPalette(arc.arc).primary } as CSSProperties} aria-labelledby={`arc-${arc.arc}-title`}>
              <div className="arc-aside">
                <div className="arc-aside-art" aria-hidden="true"><ArcSigil arc={arc.arc} size={92} /></div>
                <p className="label arc-label">Arc {String(arc.arc).padStart(2, "0")}</p>
                <h3 id={`arc-${arc.arc}-title`}><Link href={`/arc/${arc.arcSlug}`}>{arc.name ?? arc.title}</Link></h3>
                <p className="arc-facts"><span>{arc.chapterCount} {arc.chapterCount === 1 ? "chapter" : "chapters"}</span><span>{formatMinutes(arcWords)}</span></p>
                <Link className="text-link" href={`/arc/${arc.arcSlug}`}>Open arc <span className="arrow" aria-hidden="true">→</span></Link>
              </div>
              <ChapterToc entries={arc.entries} />
            </section>
          );
        })}

        {forthcoming.length > 0 && (
          <section className="forthcoming" aria-labelledby="forthcoming-title">
            <p className="eyebrow plain" id="forthcoming-title">Forthcoming</p>
            <ul className="forthcoming-grid">
              {forthcoming.map((arc) => (
                <li key={arc.arc}>
                  <Link href={`/arc/${arc.arcSlug}`} className="soon-card" data-arc={arc.arc} style={{ "--arc-color": arcPalette(arc.arc).primary } as CSSProperties}>
                    <span className="soon-folio" aria-hidden="true">{String(arc.arc).padStart(2, "0")}</span>
                    <span className="soon-art" aria-hidden="true"><ArcSigil arc={arc.arc} size={72} /></span>
                    <span className="label arc-label">Arc {String(arc.arc).padStart(2, "0")}</span>
                    <h3>{arc.name ?? arc.title}</h3>
                    <p>Not yet translated</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </section>
    </main>
  );
}
