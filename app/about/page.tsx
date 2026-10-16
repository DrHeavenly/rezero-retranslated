import type { Metadata } from "next";
import Link from "next/link";
import Genko from "@/components/Genko";
import { SOURCE_WORK_URL, SOURCE_SITE_LABEL } from "@/lib/source";

export const metadata: Metadata = { title: "About", description: "What this translation is, how each chapter gets made, and who runs it." };

export default function AboutPage() {
  return (
    <main className="shell page">
      <div className="hero" style={{ padding: 0 }}>
        <div>
          <h1>About this translation</h1>
          <p className="page-lede">Re:Zero Re:Translated is a fan translation of Tappei Nagatsuki’s web novel, made straight from the Japanese and checked against the original before every chapter goes up.</p>
          <div className="hero-actions">
            <Link href="/" className="btn btn-ink">Go to the library</Link>
            <a href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line">Read the Japanese on Syosetu<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
        </div>
        {/* 原文: "the original text". */}
        <Genko className="hero-genko" text="原文" cell={88} label="原文, the original text" />
      </div>

      <section aria-labelledby="how">
        <h2 id="how">How a chapter gets made</h2>
        <ol className="steps">
          <li><h3>Translate</h3><p>An AI model translates the whole chapter from the Japanese, working for meaning, tone, and the way each character talks.</p></li>
          <li><h3>Check it against the original</h3><p>A second, separate AI reads the draft next to the Japanese and fixes whatever drifted: a wrong meaning, a lost nuance, a voice gone flat.</p></li>
          <li><h3>Put it up</h3><p>A last pass checks the formatting. Then the chapter goes into the library, with no translator’s notes in the way of the story.</p></li>
        </ol>
      </section>

      <section aria-labelledby="keep">
        <h2 id="keep">What the translation keeps</h2>
        <div className="keeps">
          <div><h3>What it actually says</h3><p>Small qualifications, images and shifts in feeling all make it into the English, not sanded off for smoothness.</p></div>
          <div><h3>How each person sounds</h3><p>Names and terms stay consistent, and every character keeps the register the Japanese gives them.</p></div>
          <div><h3>What it leaves out</h3><p>Withheld names, deliberate ambiguity, interruptions and repetition stay where the author put them.</p></div>
        </div>
      </section>

      <section aria-labelledby="questions">
        <h2 id="questions">Questions</h2>
        <div className="faq">
          <details><summary>Is this official?</summary><p>No. It’s an unofficial fan project with no connection to the author, his publishers or the licensed English release. The original is free to read on <a href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">{SOURCE_SITE_LABEL}</a>.</p></details>
          <details><summary>How much of this is AI?</summary><p>The translating and the checking are both done by AI, by two separate models, so no chapter goes up on a single read. DrHeavenly runs the project and decides what goes up.</p></details>
          <details><summary>What happened to the old chapters?</summary><p>The earlier translations have been retired. Every chapter in the library now comes from the current process.</p></details>
        </div>
      </section>

      <section className="who" aria-label="Who runs this">
        <p><strong>DrHeavenly</strong> runs the project and decides what goes up.</p>
        <a className="btn btn-line" href="https://www.youtube.com/@DrHeavenly" target="_blank" rel="me noopener noreferrer">DrHeavenly on YouTube<span className="sr-only"> (opens in a new tab)</span></a>
      </section>
    </main>
  );
}
