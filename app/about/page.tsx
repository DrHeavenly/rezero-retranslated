import type { Metadata } from "next";
import { getArcs } from "@/lib/chapters";
import { libraryStatus } from "@/lib/libraryStatus";
import { SOURCE_SITE_LABEL, SOURCE_WORK_URL } from "@/lib/source";

export const metadata: Metadata = {
  title: "About",
  description: "How the chapters on Re:Zero Re:Translated are translated and checked, and who made what.",
  alternates: { canonical: "/about" },
};

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function AboutPage() {
  const arcs = getArcs().filter((arc) => arc.chapterCount > 0);
  const arcRange = arcs.length ? `Arcs ${arcs[0].arc}–${arcs[arcs.length - 1].arc}` : "the later arcs";

  return (
    <main className="shell page about">
      <h1>About</h1>
      <p className="page-lede">
        Re:Zero Re:Translated is an unofficial English translation of Tappei Nagatsuki’s web novel <span lang="ja">Re:ゼロから始める異世界生活</span>, as it runs on <a href={SOURCE_WORK_URL} {...external}><span lang="ja">{SOURCE_SITE_LABEL}</span><span className="sr-only"> (opens in a new tab)</span></a>. It covers {arcRange}. It is a fan project, not connected to the author or his publishers.
      </p>
      <p className="about-status">{libraryStatus(getArcs())}</p>

      <section aria-labelledby="translation">
        <h2 id="translation">Translation</h2>
        <p>Each chapter is translated from the Japanese text on Syosetu, not from another translation. The chapters are produced with AI language models working directly from the Japanese.</p>
        <p>Names, titles and terms follow one project glossary, so a name or a technique reads the same in every chapter. Where Syosetu has two versions of a chapter, both are published, as on Syosetu (for example, Arc 7 Chapters 54 and 54B).</p>
      </section>

      <section aria-labelledby="checking">
        <h2 id="checking">Checking</h2>
        <p>After a chapter is drafted, a separate reviewer compares the English with the Japanese line by line, first for meaning and then for the English itself.</p>
        <p>Arcs 7–10 are also going through a final pass. A fresh reviewer reads each chapter against the Japanese again, and a checker confirms each change it makes.</p>
        <p>The site only publishes a chapter whose text matches exactly the version that passed review, checked against the exact Japanese it was reviewed from. Any later edit has to pass review again before it appears here.</p>
      </section>

      <section aria-labelledby="credits">
        <h2 id="credits">Credits</h2>
        <ul>
          <li>Story by Tappei Nagatsuki (<span lang="ja">長月達平</span>), published on <a href={SOURCE_WORK_URL} {...external}>Syosetu<span className="sr-only"> (opens in a new tab)</span></a>.</li>
          <li>English set in Literata (TypeTogether), Japanese in Shippori Mincho (FONTDASU), with Source Serif 4 (Adobe) as a fallback. All three are under the SIL Open Font License.</li>
          <li>The manuscript grid, seals and ornaments are drawn for this site.</li>
        </ul>
      </section>
    </main>
  );
}
