import type { Metadata } from "next";
import ProjectArt from "@/components/ProjectArt";
import { SOURCE_WORK_URL, SOURCE_SITE_LABEL } from "@/lib/source";

export const metadata: Metadata = { title: "Project Info", description: "A fresh English translation of Re:Zero, grounded in the original Japanese. Learn about the project and its process." };
const steps = [
  { number: "01", title: "Translate", detail: "A complete English draft, written directly from the Japanese with the story’s meaning, tone and character voices in mind.", icon: <><path d="M4 5h7v14H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm9 0h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7V5Z"/><path d="M6 9h2m-2 4h2m9-4h2m-2 4h2"/></> },
  { number: "02", title: "Return to the source", detail: "A separate AI reviewer compares the whole draft against the Japanese, correcting mistranslations and lost nuance while keeping accurate English intact.", icon: <><path d="M5 4h10l4 4v12H5Z"/><path d="M15 4v5h4M8 14l2 2 5-5"/></> },
  { number: "03", title: "Check & publish", detail: "A final check covers structure and typography. Resolved, checked chapters join the library, ready to read without translation notes interrupting the story.", icon: <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></> },
];

export default function InfoPage() {
  return (
    <main className="info-page page-shell">
      <section className="info-hero" aria-labelledby="project-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line"/> A new English rendering</p>
          <h1 id="project-title">The original story.<br/><em>Clearly in English.</em></h1>
          <p className="hero-description">An independent translation of the <span className="text-ink">Re:Zero web novel</span>, made for readers who care about both the story and the words that tell it.</p>
          <div className="hero-actions"><a href="#approach" className="button-primary">Our approach <span aria-hidden="true">↓</span></a><a href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer" className="text-link">Read the Japanese <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a></div>
          <div className="hero-credit"><span className="mini-avatar">DH</span><p>Created & directed by <strong>DrHeavenly</strong><span>AI translation · Separate AI source review</span></p></div>
        </div>
        <ProjectArt />
      </section>

      <aside className="edition-note glass" aria-label="Publication status"><span className="status-label"><span className="status-dot"/> A fresh start</span><p>The earlier edition has been archived. This library contains fresh translations, added one chapter at a time.</p><span className="edition-star" aria-hidden="true">✧</span></aside>

      <section id="approach" className="approach-section" aria-labelledby="approach-title">
        <div className="section-heading"><div><p className="eyebrow">The approach</p><h2 id="approach-title">Careful work. A clear path.</h2></div><p>From the first Japanese line to the final English page, the source stays at the center.</p></div>
        <ol className="process-grid">{steps.map(s=><li className="process-card glass" key={s.number}><div className="process-card-top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{s.icon}</svg><span>{s.number}</span></div><h3>{s.title}</h3><p>{s.detail}</p></li>)}</ol>
      </section>

      <section className="principles-section" aria-labelledby="principles-title"><div className="principles-intro"><p className="eyebrow">What we preserve</p><h2 id="principles-title">Faithful to the story.<br/><em>Readable as a novel.</em></h2><p>The aim is natural English that carries what the Japanese says, implies and deliberately leaves unsaid.</p></div><div className="principles-list"><article><span>01</span><div><h3>Meaning, down to the detail</h3><p>Images, relationships, emotional shifts and small qualifications matter. Fluency should carry them, rather than smooth them away.</p></div></article><article><span>02</span><div><h3>Voices that stay distinct</h3><p>Names and terms stay consistent, while each character keeps the register and personality the source gives them.</p></div></article><article><span>03</span><div><h3>Room for the unsaid</h3><p>Withheld names, deliberate ambiguity, interruptions and repetition remain part of the reading experience.</p></div></article></div></section>

      <section className="questions-section" aria-labelledby="questions-title"><div><p className="eyebrow">A few things to know</p><h2 id="questions-title">About this edition</h2></div><div className="faq-list"><details><summary>Is this an official translation?<span aria-hidden="true">+</span></summary><p>No. This is an independent, unofficial fan project. Re:Zero is the work of Tappei Nagatsuki; this project is unaffiliated with the author, publishers or official English releases. Read the original on <a href={SOURCE_WORK_URL} target="_blank" rel="noopener noreferrer">{SOURCE_SITE_LABEL} ↗</a>.</p></details><details><summary>How is AI used?<span aria-hidden="true">+</span></summary><p>AI produces the English directly from the Japanese, and a separate AI reviewer checks the complete draft against that source. DrHeavenly directs the project. These checks improve the process; they do not guarantee a perfect translation.</p></details><details><summary>Where are the previous chapters?<span aria-hidden="true">+</span></summary><p>The earlier translations have been preserved in the project’s organized archive and removed from the public library. Only chapters completed through the current translation process appear in this edition.</p></details></div></section>

      <section className="creator-note glass" aria-label="Creator"><span className="creator-avatar">DH</span><div><p className="eyebrow">Behind the project</p><h2>DrHeavenly</h2><p>Creator, reader and project lead.</p></div><a className="creator-link" href="https://www.youtube.com/@DrHeavenly" target="_blank" rel="me noopener noreferrer">Find me on YouTube <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a></section>
    </main>
  );
}
