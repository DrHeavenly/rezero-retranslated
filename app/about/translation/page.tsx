import type { Metadata } from "next";
import type { CSSProperties } from "react";
import styles from "./page.module.css";

const description = "Which models translated the Re:Zero web novel here, what each pass did, how the models were tested, and how accurate the result is.";

export const metadata: Metadata = {
  title: "How it was translated",
  description,
  alternates: { canonical: "/about/translation" },
  openGraph: { title: "How it was translated", description, url: "/about/translation" },
};

/* Every figure here comes from the acceptance receipts beside the finals and the reports in evals/. */

const MADE_BY = [
  { part: "Arc 7", count: "116 chapters", draft: ["Gemini 4 Argon (110)", "GPT-6.1 Sol (6)"], first: ["GPT-6.1 Sol"], final: ["GPT-6.2 Sol"] },
  { part: "Arc 8", count: "74 chapters", draft: ["Gemini 4 Hydrogen (45)", "Gemini 4 Neon (29)"], first: ["The same model, in a new session"], final: ["Claude Opus 5.6 (41)", "GPT-6.2 Sol (33)"] },
  { part: "Arc 9", count: "59 chapters", draft: ["Gemini 4 Neon"], first: ["The same model, in a new session"], final: ["Claude Opus 5.6"] },
  { part: "Arc 10", count: "50 chapters", draft: ["Gemini 4 Neon (45)", "Gemini 4 Hydrogen (5)"], first: ["The same model, in a new session"], final: ["Claude Opus 5.6"] },
  { part: "IF routes", count: "8 routes", draft: ["GPT-6.3 Astra"], first: ["GPT-6.2 Sol"], final: ["Claude Opus 5.6"] },
];

const WRITERS = [
  { when: "November 20", scores: [["GPT-6.2 Sol", 8.88], ["GPT-6.1 Sol", 8.78], ["Gemini 4 Neon", 8.61], ["Claude Opus 5.5", 8.53], ["Gemini 4 Hydrogen", 8.42]] },
  { when: "December 22", scores: [["GPT-6.3 Astra", 9.1], ["GPT-6.2 Sol", 8.87], ["Claude Opus 5.6", 8.81], ["Claude Sonnet 5.6", 8.58], ["Gemini Helium", 8.4]] },
] as const;

const REVIEWERS = [
  ["Claude Opus 5.6, told to be extremely diligent", 58],
  ["GPT-6.2 Sol", 46],
  ["Claude Opus 5.6", 45],
] as const;

/* evals/studies/2026-12-27-wct-comparison: passages on which both judges preferred this translation. */
const PREFERRED = [
  ["Arc 7", 23, 24], ["Arc 8", 23, 24], ["Arc 9", 23, 24], ["Arc 10", 23, 25],
  ["Wrath IF", 8, 8], ["Gluttony IF", 8, 8], ["Greed IF", 7, 7], ["Pride IF", 7, 8], ["Azamuku IF", 7, 8],
] as const;

/* For each judge, the passages of 136 on which this translation was better, level and worse. */
const QUALITIES = [
  ["Fidelity", "says what the Japanese says", [125, 10, 1], [125, 4, 7]],
  ["Completeness", "nothing left out or invented", [69, 66, 1], [120, 12, 4]],
  ["Fluidity", "flows and is easy to follow", [132, 4, 0], [135, 1, 0]],
  ["English prose", "word choice, rhythm and imagery", [135, 1, 0], [136, 0, 0]],
  ["Voice", "characters sound like themselves", [130, 4, 2], [128, 5, 3]],
  ["Overall", "", [135, 0, 1], [129, 0, 7]],
] as const;

const PAIRS = [
  {
    from: "Greed IF", jp: "「お前が信じられなきゃ誰を信じられるってんだ」",
    wct: "“I don’t think there’s anyone who doesn’t believe in you.”", here: "“If I can’t trust you, who can I trust?”",
    why: "Subaru is saying that he trusts Reinhard.",
  },
  {
    from: "Arc 7", jp: "反乱は潰える。",
    wct: "The uprising was crushed.", here: "The rebellion would be crushed.",
    why: "It is Todd’s prediction. The rebellion has only just begun.",
  },
  {
    from: "Arc 8", jp: "あんまり目立ちすぎてもそれはそれで、戦後のあれやこれやで担ぎ出されるんも困りもんやしねえ",
    wct: "I may’ve been hopin’ not ta stand out too much, but it wouldn’t hurt ta elevate my status for this ‘n that after the war.",
    here: "Stand out too much and that’s a pain in its own way, getting dragged out for all the postwar this and that.",
    why: "Halibel doesn’t want the attention. WCT has him welcome it.",
  },
  {
    from: "Arc 9", jp: "『蝕』しても『蝕』しても埋まらない飢餓感に延々と支配され続けてきた。",
    wct: "no matter how much Eclipsing and Eclipsing to spoil he partook in, he was forevermore tyrannized by the sensation of starvation ever unappeased.",
    here: "endlessly ruled by a starvation that Eclipse after Eclipse could never fill.",
    why: "The meaning is the same. The English is not.",
  },
  {
    from: "Arc 10", jp: "おおよそ近衛騎士団の制服と同等か、それ以上に袖を通すのを恐れ多く感じ",
    wct: "with the same amount, or an even greater number of layers in comparison to the uniforms of the Royal Guard, filling him with awe",
    here: "slipping his arms through its sleeves left him feeling every bit as unworthy as the Royal Guard’s uniform would, if not more so",
    why: "The Japanese compares how unworthy he feels, not how many layers there are.",
  },
];

const TESTS = [
  ["Oct 6", "Which way of working is best?", "8 methods, 2 chapters", "Short instructions did no worse than a rulebook of over 4,000 words."],
  ["Oct 6", "Does a second look at the Japanese help?", "4 chapters", "Yes. A draft plus a fresh review was the only method left with no confirmed source errors."],
  ["Nov 3", "How good was Arc 7 as it stood?", "15 chapters", "New GPT-6.1 Sol drafts scored 95.5 of 100 and the existing text 85.0, so Arc 7 was reworked."],
  ["Nov 10", "Repair a weak chapter, or translate it again?", "5 chapters", "Repair was enough for three. Two did better translated again."],
  ["Nov 10", "GPT-6.1 Sol or Gemini 4 Argon?", "2 excerpts", "Sol, by a little."],
  ["Nov 14", "Which model writes the best draft?", "5 models, 1 chapter", "Four were within 0.12 points of each other. Claude Haiku 5.5 was well behind."],
  ["Nov 20", "The same, with newer models", "5 models, 3 chapters", "GPT-6.2 Sol, narrowly."],
  ["Nov 24", "Which model is the best final reviewer?", "3 models, 4 chapters", "GPT-6.2 Sol fixed 51 of 56 agreed errors, Claude Opus 5.5 fixed 37 and Gemini 4 Neon 14."],
  ["Dec 22", "Which new model writes the best draft?", "5 models, 3 chapters", "GPT-6.3 Astra ranked above GPT-6.2 Sol in 16 of 18 judgments."],
  ["Dec 22", "Can the new models review too?", "3 models, 2 chapters", "GPT-6.3 Astra fixed only 16 of 42 errors, so it writes but doesn’t review."],
  ["Dec 23", "Does asking for more diligence work?", "2 chapters", "Yes. Claude Opus 5.6 went from 45 to 58 of 59 errors fixed."],
  ["Dec 25", "Which model notices more errors?", "2 models, 6 chapters", "Of 60 planted errors, Claude Opus 5.6 caught 59 and Claude Sonnet 5.6 caught 53."],
  ["Dec 25", "Can a small model pick out the lines to recheck?", "12 chapters", "Yes, as an extra check. It found nearly all the planted errors, but not every small real one."],
  ["Dec 26", "Can a small model label who is speaking?", "891 lines, 6 chapters", "Yes, with a larger model settling the doubtful lines. No wrong speaker was found."],
  ["Dec 26", "How accurate is the finished text?", "2,000 paragraphs", "No serious errors were found. Small inaccuracies were in 1.2%."],
];

const at = (value: number, from: number, to: number) => ({ "--at": `${((value - from) / (to - from)) * 100}%` }) as CSSProperties;

export default function TranslationPage() {
  return (
    <main className={`measure page ${styles.page}`}>
      <h1>How it was translated</h1>
      <p className="page-lede">AI models translated every chapter directly from the Japanese. New sessions then checked every line against the original, at least twice.</p>

      <section>
        <h2>One line, three versions</h2>
        <p lang="ja" className={styles.source}>「はん、オレはあれこれ言いたくなる気持ちはわかるぜ。だから、好き放題に言ってやっても気にしねえよ。いくら馬鹿でも、勝算なしでやるほどじゃねえだろうしな」</p>
        <ol className={styles.versions}>
          <li>
            <h3>Draft</h3>
            <blockquote>“Hah, I get why <mark>he’s gotta lecture you</mark>. <mark>Which is why I don’t hold back either</mark>. Still, idiot or not, <mark>you’re</mark> not dumb enough to pull a stunt like that without some kind of angle.”</blockquote>
            <p>Mixes up who is scolding whom.</p>
          </li>
          <li>
            <h3>First review</h3>
            <blockquote>“Hah, I get why <mark>you’d want to chew him out</mark>. <mark>So I don’t mind if you lay into him all you want</mark>. Still, idiot or not, <mark>he’s</mark> not dumb enough to pull a stunt like that without some kind of angle.”</blockquote>
            <p>Puts the right people in the right places.</p>
          </li>
          <li>
            <h3>Final review</h3>
            <blockquote>“Hah, I get why you’d want to chew him out. So I don’t mind if you lay into him all you want. Still, idiot or not, he’s <mark>probably</mark> not dumb enough to pull a stunt like that without <mark>figuring he had a shot</mark>.”</blockquote>
            <p>The speaker is guessing (<span lang="ja">だろう</span>), and <span lang="ja">勝算</span> is a chance of winning, not an angle.</p>
          </li>
        </ol>
      </section>

      <section>
        <h2>Compared with Witch Cult Translations</h2>
        <p>Witch Cult Translations (WCT) was the web novel’s main English translation until it closed on December 18, 2026. Claude Opus 5.6 and GPT-6.2 Sol compared 136 random passages of the two versions with the Japanese, without being told whose was whose. <strong>Both judges preferred this translation in 129. Both preferred WCT in one.</strong></p>
        <h3>Passages where both judges preferred this translation</h3>
        <ul className={styles.bars}>
          {PREFERRED.map(([part, won, of]) => (
            <li key={part} data-top style={at(won, 0, of)}><span>{part}</span><i aria-hidden="true" /><b>{won} of {of}</b></li>
          ))}
        </ul>
        <h3>Passages where this translation was better, out of 136</h3>
        <table className={styles.qualities}>
          <thead><tr><th scope="col"><span className="sr-only">Quality</span></th><th scope="col">Claude Opus 5.6</th><th scope="col">GPT-6.2 Sol</th></tr></thead>
          <tbody>
            {QUALITIES.map(([quality, meaning, opus, sol]) => (
              <tr key={quality}><th scope="row">{quality}{meaning && <span>{meaning}</span>}</th>{[opus, sol].map(([better, level, worse], i) => <td key={i}>{better}<span>{level}&nbsp;level, {worse}&nbsp;worse</span></td>)}</tr>
            ))}
          </tbody>
        </table>
        <p>GPT-6.2 Sol found serious meaning errors in 83 of the WCT passages and 9 of these. Claude Opus 5.6, which calls fewer errors serious, found them in 29 and 1.</p>
        <p>After the comparison, all 172 errors the judges marked in this translation, large and small, were checked against the Japanese. The real ones were fixed, in 110 paragraphs. The results here are from before those fixes.</p>
        <h3>Examples</h3>
        <ol className={styles.pairs}>
          {PAIRS.map(({ from, jp, wct, here, why }) => (
            <li key={jp}>
              <p lang="ja" className={styles.source}>{jp}</p>
              <dl>
                <div><dt>WCT</dt><dd>{wct}</dd></div>
                <div><dt>Here</dt><dd>{here}</dd></div>
              </dl>
              <p className={styles.why}>{from} – {why}</p>
            </li>
          ))}
        </ol>
        <p>WCT’s speaker names were removed for the test. Both judges also worked on this translation, and no human reader of Japanese took part.</p>
      </section>

      <section>
        <h2>The passes</h2>
        <ol className={styles.passes}>
          <li>
            <h3>Draft</h3>
            <p>One session translates a whole chapter. It gets the Japanese, about a page of instructions, and the names, terms and character voices that chapter needs. It is told to leave nothing out, add nothing, keep what the author keeps vague, and never give away an identity early.</p>
          </li>
          <li>
            <h3>First review</h3>
            <p>A new session reads the English on its own, then compares every paragraph with the Japanese. It fixes wrong meanings, missing or added details and mixed-up speakers, and leaves accurate English alone.</p>
          </li>
          <li>
            <h3>Final review</h3>
            <p>Another new session does the comparison again, sentence by sentence. It also checks tone, hedging, pauses and the order things are revealed in, repairs clumsy English, and gives a reason for each change. Across Arcs 7–10 it made about 29,000 changes.</p>
          </li>
          <li>
            <h3>Scan</h3>
            <p>Claude Haiku 5.5 scored 90,601 paragraphs of Arcs 7–10 for signs of an error. Claude Opus 5.6 reread the 6,462 most suspicious against the Japanese, and 788 were fixed.</p>
          </li>
        </ol>
        <p>Scripts check that no paragraph is missing and that 145 names and terms are the same everywhere.</p>
      </section>

      <section>
        <h2>Who did what</h2>
        <div className={styles.scroll}>
          <table className={styles.made}>
            <thead><tr><th scope="col"><span className="sr-only">Part</span></th><th scope="col">Draft</th><th scope="col">First review</th><th scope="col">Final review</th></tr></thead>
            <tbody>
              {MADE_BY.map(({ part, count, draft, first, final }) => (
                <tr key={part}>
                  <th scope="row">{part}<span>{count}</span></th>
                  {([["Draft", draft], ["First review", first], ["Final review", final]] as const).map(([label, models]) => (
                    <td key={label} data-label={label}>{models.map((model) => <span key={model}>{model}</span>)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>In Arc 7, the first review was a full repair by one session and a check by another. In Arc 7 and half of Arc 8, a further session also checked each change from the final review.</p>
      </section>

      <section>
        <h2>Choosing the models</h2>
        <p>The models were put through {TESTS.length} tests between October and December 2026. In the main ones, several models did the same chapters, and separate sessions graded the results against the Japanese without being told which model had made them.</p>
        <h3>Drafts, scored out of 10</h3>
        <div className={styles.plots}>
          {WRITERS.map(({ when, scores }) => (
            <figure key={when}>
              <figcaption>{when}</figcaption>
              <ul className={styles.dots}>
                {scores.map(([model, score], i) => (
                  <li key={model} data-top={i === 0 || undefined} style={at(score, 8, 9.5)}><span>{model}</span><i aria-hidden="true" /><b>{score.toFixed(2)}</b></li>
                ))}
              </ul>
              <p className={styles.axis} aria-hidden="true"><span>8</span><span>9.5</span></p>
            </figure>
          ))}
        </div>
        <p>Three chapters each time. The two rounds had different judges, so compare scores only within a round.</p>
        <h3>Final reviewers, errors fixed out of 59</h3>
        <ul className={styles.bars}>
          {REVIEWERS.map(([model, fixed], i) => (
            <li key={model} data-top={i === 0 || undefined} style={at(fixed, 0, 59)}><span>{model}</span><i aria-hidden="true" /><b>{fixed}</b></li>
          ))}
        </ul>
        <p>December 23, two chapters. The grader was also Claude Opus 5.6.</p>
        <p>Every chapter was drafted with one of the strongest models available at the time. Gemini 4 Neon drafted most of Arcs 9 and 10 because it writes fluid prose and there was far more of it available to use. Each chapter of Arcs 7–10 then went to one of the two strongest reviewers, GPT-6.2 Sol or Claude Opus 5.6. The top writer, GPT-6.3 Astra, drafted the IF routes. Each test covers a few chapters, and some graders were also being tested.</p>
        <details className={styles.tests}>
          <summary>All {TESTS.length} tests</summary>
          <ol>
            {TESTS.map(([date, question, size, result]) => (
              <li key={date + question}>
                <p className={styles.date}>{date}</p>
                <div><h4>{question}</h4><p>{result}</p><p className={styles.size}>{size}</p></div>
              </li>
            ))}
          </ol>
        </details>
      </section>

      <section>
        <h2>How accurate it is</h2>
        <p>On December 26, two models reread 2,000 paragraphs of the finished text, picked at random from Arcs 7–10, against the Japanese. They found none that would give a reader the wrong idea.</p>
        <div className={styles.share} aria-hidden="true"><i style={{ flexGrow: 93.5 }} /><i style={{ flexGrow: 5.3 }} /><i style={{ flexGrow: 1.2 }} /></div>
        <dl className={styles.key}>
          <div><dt>No problem found</dt><dd>93.5%</dd></div>
          <div><dt>Accurate but clumsy</dt><dd>5.3%</dd></div>
          <div><dt>Small inaccuracy</dt><dd>1.2%</dd></div>
          <div><dt>Gives the reader the wrong idea</dt><dd>None found</dd></div>
        </dl>
        <p>Every problem they found was fixed. The rest of the text will have small slips at a similar rate or a little higher, as each model caught some that the other missed. No human reader of Japanese has checked it officially. If a line reads wrong, select it in the chapter and choose “Report passage”.</p>
      </section>
    </main>
  );
}
