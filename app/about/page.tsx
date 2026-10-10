import type { Metadata } from "next";
import Link from "next/link";
import { SOURCE_WORK_URL, SOURCE_SITE_LABEL } from "@/lib/source";

export const metadata: Metadata = { title: "About", description: "A fresh English translation of Re:Zero, grounded in the original Japanese. Learn about the project and its process." };

const steps = [
  { title: "Translate", detail: "A complete English draft, written directly from the Japanese with the story’s meaning, tone and character voices in mind." },
  { title: "Return to the source", detail: "A separate AI reviewer compares the whole draft against the Japanese, correcting mistranslations and lost nuance while keeping accurate English intact." },
  { title: "Check & publish", detail: "A final check covers structure and typography. Resolved, checked chapters join the library, ready to read without translation notes interrupting the story." },
];

const principles = [
  { title: "Meaning, down to the detail", detail: "Images, relationships, emotional shifts and small qualifications matter. Fluency should carry them, rather than smooth them away." },
  { title: "Voices that stay distinct", detail: "Names and terms stay consistent, while each character keeps the register and personality the source gives them." },
  { title: "Room for the unsaid", detail: "Withheld names, deliberate ambiguity, interruptions and repetition remain part of the reading experience." },
];

export default function AboutPage() {
  return (
    <main className="shell">
      <section className="about-hero" aria-labelledby="about-title">
        <div>
          <p className="eyebrow">About this edition</p>
          <h1 id="about-title">The original story.<em>Clearly in English.</em></h1>
          <p className="hero-lede">An independent translation of the <strong>Re:Zero web novel</strong>, made for readers who care about both the story and the words that tell it.</p>
          <div className="hero-actions">
            <Link href="/" className="btn btn-primary">Start reading <span className="arrow" aria-hidden="true">→</span></Link>
            <a href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Read the Japanese <span className="arrow arrow-up" aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
          </div>
          <div className="byline"><span className="monogram" aria-hidden="true">DH</span><p><strong>Created &amp; directed by DrHeavenly</strong>AI translation · separate AI source review</p></div>
        </div>
        <figure className="specimen" aria-label="How a chapter moves from the Japanese to the page">
          <div className="specimen-row"><span className="step-dot">JP</span><div><span className="label">The source</span><span className="jp" lang="ja">原文</span><div className="lines" aria-hidden="true"><i /><i /><i /></div></div></div>
          <div className="specimen-row"><span className="step-dot">01</span><div><span className="label">Draft</span><span className="en">Translated from the Japanese</span></div></div>
          <div className="specimen-row"><span className="step-dot">02</span><div><span className="label">Review</span><span className="en">Checked against it, line by line</span></div></div>
          <div className="specimen-row"><span className="step-dot">✓</span><div><span className="label label-accent">On the shelf</span><span className="en"><em>Ready to read.</em></span></div></div>
        </figure>
      </section>

      <section id="approach" aria-labelledby="approach-title">
        <div className="section-head" style={{ paddingTop: 24 }}>
          <div><p className="eyebrow plain">The approach</p><h2 id="approach-title">Careful work. <em>A clear path.</em></h2></div>
          <p>From the first Japanese line to the final English page, the source stays at the center.</p>
        </div>
        <ol className="process">
          {steps.map((s, i) => <li key={s.title}><span className="step-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><h3>{s.title}</h3><p>{s.detail}</p></li>)}
        </ol>
      </section>

      <section className="split" aria-labelledby="principles-title">
        <div className="split-intro"><p className="eyebrow plain">What we preserve</p><h2 id="principles-title">Faithful to the story. <em>Readable as a novel.</em></h2><p>The aim is natural English that carries what the Japanese says, implies and deliberately leaves unsaid.</p></div>
        <div className="principles">
          {principles.map((p, i) => <article key={p.title}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{p.title}</h3><p>{p.detail}</p></div></article>)}
        </div>
      </section>

      <section className="split" aria-labelledby="questions-title">
        <div className="split-intro"><p className="eyebrow plain">A few things to know</p><h2 id="questions-title">Questions, <em>answered.</em></h2></div>
        <div className="faq">
          <details><summary>Is this an official translation?<span className="plus" aria-hidden="true" /></summary><p>No. This is an independent, unofficial fan project. Re:Zero is the work of Tappei Nagatsuki; this project is unaffiliated with the author, publishers or official English releases. Read the original on <a href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">{SOURCE_SITE_LABEL} ↗</a>.</p></details>
          <details><summary>How is AI used?<span className="plus" aria-hidden="true" /></summary><p>AI produces the English directly from the Japanese, and a separate AI reviewer checks the complete draft against that source. DrHeavenly directs the project. These checks improve the process; they do not guarantee a perfect translation.</p></details>
          <details><summary>Where are the previous chapters?<span className="plus" aria-hidden="true" /></summary><p>The earlier translations have been preserved in the project’s organized archive and removed from the public library. Only chapters completed through the current translation process appear in this edition.</p></details>
        </div>
      </section>

      <section className="creator" aria-label="Creator">
        <span className="monogram" aria-hidden="true">DH</span>
        <div><p className="label">Behind the project</p><h2>DrHeavenly</h2><p>Creator, reader and project lead.</p></div>
        <a className="btn" href="https://www.youtube.com/@DrHeavenly" target="_blank" rel="me noopener noreferrer">Find me on YouTube <span className="arrow arrow-up" aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
      </section>
    </main>
  );
}
