import Link from "next/link";
import type { Metadata } from "next";
import { getAllChapters } from "@/lib/chapters";
import { ContinueLink, ProgressTools } from "@/components/ReadingProgress";

export const metadata: Metadata = { title: "Where to start", description: "Find your starting point in the Re:Zero web novel.", alternates: { canonical: "/start" } };

export default function StartPage() {
  const chapters = getAllChapters();
  const first = chapters[0];
  const entries = chapters.map((entry) => ({ href: `/arc/${entry.arcSlug}/${entry.slug}`, title: entry.title, kindLabel: entry.kindLabel, context: `Arc ${entry.arc}`, revision: entry.revision }));
  return <main className="shell page guide-page"><h1>Where to start</h1>
    <p className="page-lede">This edition begins with Arc {first?.arc ?? 7}. Read through Arc {(first?.arc ?? 7) - 1} before starting here.</p>
    <div className="start-options"><section><h2>New to the web novel?</h2><p>Find the earlier arcs at Witch Cult Translations. The web novel and light novel have differences, so their chapter numbers don’t always line up.</p><a className="btn btn-line" href="https://witchculttranslation.com/table-of-content/" target="_blank" rel="noopener noreferrer">Earlier arcs at WCT ↗</a></section>
      {first && <section><h2>Ready for Arc {first.arc}?</h2><p>Start at Chapter 1, or choose a chapter from the contents.</p><div className="utility-actions"><Link className="btn btn-ink" href={`/arc/${first.arcSlug}/${first.slug}`}>Start reading</Link><Link className="quiet-button" href={`/arc/${first.arcSlug}`}>Browse chapters →</Link></div></section>}
      <section><h2>Returning?</h2><ContinueLink entries={entries} /><p className="quiet">Your place is saved on this device.</p><ProgressTools /></section>
    </div>
  </main>;
}
