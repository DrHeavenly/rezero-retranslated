# Re:Zero Re:Translated

An independent English translation of Tappei Nagatsuki's *Re:Zero − Starting Life in Another World* web novel, made with AI models and checked line by line against the Japanese, plus the Next.js site that serves it.

**Read it at [rezero-retranslated.vercel.app](https://rezero-retranslated.vercel.app).**

![The homepage: four book covers for Arcs 7 to 10 under the Re:Zero title](docs/images/homepage.png)

**Status:** Arcs 7–10 and eight IF routes are translated and published. Arc 10 is still being serialized in Japanese, and new chapters are added as they appear.

## About

Re:Zero Re:Translated is an independent English translation of Tappei Nagatsuki's web novel. It is an unofficial fan project, unaffiliated with the author or publishers.

AI models translated it directly from the Japanese, and every line was checked against the original at least twice.

## How it was translated

AI models translated every chapter directly from the Japanese. New sessions then checked every line against the original, at least twice.

### One line, three versions

> 「はん、オレはあれこれ言いたくなる気持ちはわかるぜ。だから、好き放題に言ってやっても気にしねえよ。いくら馬鹿でも、勝算なしでやるほどじゃねえだろうしな」

| Pass | Text | What changed |
| --- | --- | --- |
| Draft | “Hah, I get why **he’s gotta lecture you**. **Which is why I don’t hold back either**. Still, idiot or not, **you’re** not dumb enough to pull a stunt like that without some kind of angle.” | Mixes up who is scolding whom. |
| First review | “Hah, I get why **you’d want to chew him out**. **So I don’t mind if you lay into him all you want**. Still, idiot or not, **he’s** not dumb enough to pull a stunt like that without some kind of angle.” | Puts the right people in the right places. |
| Final review | “Hah, I get why you’d want to chew him out. So I don’t mind if you lay into him all you want. Still, idiot or not, he’s **probably** not dumb enough to pull a stunt like that without **figuring he had a shot**.” | The speaker is guessing (だろう), and 勝算 is a chance of winning, not an angle. |

### Compared with Witch Cult Translations

Witch Cult Translations (WCT) was the web novel’s main English translation until it closed on December 18, 2026. Claude Opus 5.6 and GPT-6.2 Sol compared 136 random passages of the two versions with the Japanese, without being told whose was whose. **Both judges preferred this translation in 129. Both preferred WCT in one.**

**Passages where both judges preferred this translation**

| Part | Preferred | |
| --- | --- | --- |
| Arc 7 | 23 of 24 | `███████████████████░` |
| Arc 8 | 23 of 24 | `███████████████████░` |
| Arc 9 | 23 of 24 | `███████████████████░` |
| Arc 10 | 23 of 25 | `██████████████████░░` |
| Wrath IF | 8 of 8 | `████████████████████` |
| Gluttony IF | 8 of 8 | `████████████████████` |
| Greed IF | 7 of 7 | `████████████████████` |
| Pride IF | 7 of 8 | `█████████████████░░░` |
| Azamuku IF | 7 of 8 | `█████████████████░░░` |

**Passages where this translation was better, out of 136**

| Quality | Claude Opus 5.6 | GPT-6.2 Sol |
| --- | --- | --- |
| Fidelity (says what the Japanese says) | 125 (10 level, 1 worse) | 125 (4 level, 7 worse) |
| Completeness (nothing left out or invented) | 69 (66 level, 1 worse) | 120 (12 level, 4 worse) |
| Fluidity (flows and is easy to follow) | 132 (4 level, 0 worse) | 135 (1 level, 0 worse) |
| English prose (word choice, rhythm and imagery) | 135 (1 level, 0 worse) | 136 (0 level, 0 worse) |
| Voice (characters sound like themselves) | 130 (4 level, 2 worse) | 128 (5 level, 3 worse) |
| Overall | 135 (0 level, 1 worse) | 129 (0 level, 7 worse) |

GPT-6.2 Sol found serious meaning errors in 83 of the WCT passages and 9 of these. Claude Opus 5.6, which calls fewer errors serious, found them in 29 and 1.

After the comparison, all 172 errors the judges marked in this translation, large and small, were checked against the Japanese. The real ones were fixed, in 110 paragraphs. The results here are from before those fixes.

**Examples**

| Japanese | WCT | Here | Note |
| --- | --- | --- | --- |
| 「お前が信じられなきゃ誰を信じられるってんだ」 | “I don’t think there’s anyone who doesn’t believe in you.” | “If I can’t trust you, who can I trust?” | Greed IF – Subaru is saying that he trusts Reinhard. |
| 反乱は潰える。 | The uprising was crushed. | The rebellion would be crushed. | Arc 7 – It is Todd’s prediction. The rebellion has only just begun. |
| あんまり目立ちすぎてもそれはそれで、戦後のあれやこれやで担ぎ出されるんも困りもんやしねえ | I may’ve been hopin’ not ta stand out too much, but it wouldn’t hurt ta elevate my status for this ‘n that after the war. | Stand out too much and that’s a pain in its own way, getting dragged out for all the postwar this and that. | Arc 8 – Halibel doesn’t want the attention. WCT has him welcome it. |
| 『蝕』しても『蝕』しても埋まらない飢餓感に延々と支配され続けてきた。 | no matter how much Eclipsing and Eclipsing to spoil he partook in, he was forevermore tyrannized by the sensation of starvation ever unappeased. | endlessly ruled by a starvation that Eclipse after Eclipse could never fill. | Arc 9 – The meaning is the same. The English is not. |
| おおよそ近衛騎士団の制服と同等か、それ以上に袖を通すのを恐れ多く感じ | with the same amount, or an even greater number of layers in comparison to the uniforms of the Royal Guard, filling him with awe | slipping his arms through its sleeves left him feeling every bit as unworthy as the Royal Guard’s uniform would, if not more so | Arc 10 – The Japanese compares how unworthy he feels, not how many layers there are. |

WCT’s speaker names were removed for the test. Both judges also worked on this translation, and no human reader of Japanese took part.

### The passes

1. **Draft.** One session translates a whole chapter. It gets the Japanese, about a page of instructions, and the names, terms and character voices that chapter needs. It is told to leave nothing out, add nothing, keep what the author keeps vague, and never give away an identity early.
2. **First review.** A new session reads the English on its own, then compares every paragraph with the Japanese. It fixes wrong meanings, missing or added details and mixed-up speakers, and leaves accurate English alone.
3. **Final review.** Another new session does the comparison again, sentence by sentence. It also checks tone, hedging, pauses and the order things are revealed in, repairs clumsy English, and gives a reason for each change. Across Arcs 7–10 it made about 29,000 changes.
4. **Scan.** Claude Haiku 5.5 scored 90,601 paragraphs of Arcs 7–10 for signs of an error. Claude Opus 5.6 reread the 6,462 most suspicious against the Japanese, and 788 were fixed.

Scripts check that no paragraph is missing and that 145 names and terms are the same everywhere.

### Who did what

| Part | Draft | First review | Final review |
| --- | --- | --- | --- |
| Arc 7 (116 chapters) | Gemini 4 Argon (110), GPT-6.1 Sol (6) | GPT-6.1 Sol | GPT-6.2 Sol |
| Arc 8 (74 chapters) | Gemini 4 Hydrogen (45), Gemini 4 Neon (29) | The same model, in a new session | Claude Opus 5.6 (41), GPT-6.2 Sol (33) |
| Arc 9 (59 chapters) | Gemini 4 Neon | The same model, in a new session | Claude Opus 5.6 |
| Arc 10 (50 chapters) | Gemini 4 Neon (45), Gemini 4 Hydrogen (5) | The same model, in a new session | Claude Opus 5.6 |
| IF routes (8 routes) | GPT-6.3 Astra | GPT-6.2 Sol | Claude Opus 5.6 |

In Arc 7, the first review was a full repair by one session and a check by another. In Arc 7 and half of Arc 8, a further session also checked each change from the final review.

### Choosing the models

The models were put through 15 tests between October and December 2026. In the main ones, several models did the same chapters, and separate sessions graded the results against the Japanese without being told which model had made them.

**Drafts, scored out of 10**

| November 20 | Score | December 22 | Score |
| --- | --- | --- | --- |
| GPT-6.2 Sol | **8.88** | GPT-6.3 Astra | **9.10** |
| GPT-6.1 Sol | 8.78 | GPT-6.2 Sol | 8.87 |
| Gemini 4 Neon | 8.61 | Claude Opus 5.6 | 8.81 |
| Claude Opus 5.5 | 8.53 | Claude Sonnet 5.6 | 8.58 |
| Gemini 4 Hydrogen | 8.42 | Gemini Helium | 8.40 |

Three chapters each time. The two rounds had different judges, so compare scores only within a round.

**Final reviewers, errors fixed out of 59**

| Reviewer | Fixed | |
| --- | --- | --- |
| Claude Opus 5.6, told to be extremely diligent | **58** | `████████████████████` |
| GPT-6.2 Sol | 46 | `████████████████░░░░` |
| Claude Opus 5.6 | 45 | `███████████████░░░░░` |

December 23, two chapters. The grader was also Claude Opus 5.6.

Every chapter was drafted with one of the strongest models available at the time. Gemini 4 Neon drafted most of Arcs 9 and 10 because it writes fluid prose and there was far more of it available to use. Each chapter of Arcs 7–10 then went to one of the two strongest reviewers, GPT-6.2 Sol or Claude Opus 5.6. The top writer, GPT-6.3 Astra, drafted the IF routes. Each test covers a few chapters, and some graders were also being tested.

<details>
<summary>All 15 tests</summary>

| Date | Question | Size | Result |
| --- | --- | --- | --- |
| Oct 6 | Which way of working is best? | 8 methods, 2 chapters | Short instructions did no worse than a rulebook of over 4,000 words. |
| Oct 6 | Does a second look at the Japanese help? | 4 chapters | Yes. A draft plus a fresh review was the only method left with no confirmed source errors. |
| Nov 3 | How good was Arc 7 as it stood? | 15 chapters | New GPT-6.1 Sol drafts scored 95.5 of 100 and the existing text 85.0, so Arc 7 was reworked. |
| Nov 10 | Repair a weak chapter, or translate it again? | 5 chapters | Repair was enough for three. Two did better translated again. |
| Nov 10 | GPT-6.1 Sol or Gemini 4 Argon? | 2 excerpts | Sol, by a little. |
| Nov 14 | Which model writes the best draft? | 5 models, 1 chapter | Four were within 0.12 points of each other. Claude Haiku 5.5 was well behind. |
| Nov 20 | The same, with newer models | 5 models, 3 chapters | GPT-6.2 Sol, narrowly. |
| Nov 24 | Which model is the best final reviewer? | 3 models, 4 chapters | GPT-6.2 Sol fixed 51 of 56 agreed errors, Claude Opus 5.5 fixed 37 and Gemini 4 Neon 14. |
| Dec 22 | Which new model writes the best draft? | 5 models, 3 chapters | GPT-6.3 Astra ranked above GPT-6.2 Sol in 16 of 18 judgments. |
| Dec 22 | Can the new models review too? | 3 models, 2 chapters | GPT-6.3 Astra fixed only 16 of 42 errors, so it writes but doesn’t review. |
| Dec 23 | Does asking for more diligence work? | 2 chapters | Yes. Claude Opus 5.6 went from 45 to 58 of 59 errors fixed. |
| Dec 25 | Which model notices more errors? | 2 models, 6 chapters | Of 60 planted errors, Claude Opus 5.6 caught 59 and Claude Sonnet 5.6 caught 53. |
| Dec 25 | Can a small model pick out the lines to recheck? | 12 chapters | Yes, as an extra check. It found nearly all the planted errors, but not every small real one. |
| Dec 26 | Can a small model label who is speaking? | 891 lines, 6 chapters | Yes, with a larger model settling the doubtful lines. No wrong speaker was found. |
| Dec 26 | How accurate is the finished text? | 2,000 paragraphs | No serious errors were found. Small inaccuracies were in 1.2%. |

</details>

### How accurate it is

On December 26, two models reread 2,000 paragraphs of the finished text, picked at random from Arcs 7–10, against the Japanese. They found none that would give a reader the wrong idea.

| Result | Share | |
| --- | --- | --- |
| No problem found | 93.5% | `███████████████████░` |
| Accurate but clumsy | 5.3% | `█░░░░░░░░░░░░░░░░░░░` |
| Small inaccuracy | 1.2% | `░░░░░░░░░░░░░░░░░░░░` |
| Gives the reader the wrong idea | None found | |

Every problem they found was fixed. The rest of the text will have small slips at a similar rate or a little higher, as each model caught some that the other missed. No human reader of Japanese has checked it officially. If a line reads wrong, select it in the chapter and choose “Report passage”.

## What's in the repository

| Path | Contents |
| --- | --- |
| `final_chapters/`, `final_if_routes/` | The published English, each file with an acceptance receipt beside it |
| `app/`, `components/`, `lib/` | The Next.js reader (Next.js 16, React 19, TypeScript, plain CSS) |
| `tools/` | The translation pipeline, the Syosetu scraper, and build helpers |
| `.claude/skills/` | Agent skills for fetching raws, translating, revising and labelling speakers |
| `docs/translation/` | The workflow and the writer and reviewer instructions |
| `data/sources.json` | Episode numbers, Japanese titles and checksums of the raws, so the site builds without them |
| `docs/publication-exceptions.json` | Arc 7 chapters reviewed before receipts existed, pinned by their exact bytes |
| `evals/` | The model comparisons and quality studies behind the workflow ([index](evals/README.md)) |
| `GLOSSARY.md`, `glossary/` | Names, terms and settled renderings that the translators are given |
| `dialogue_speakers/` | Speaker labels used by the reader's dialogue attribution |
| `AGENTS.md` | Working notes for AI agents and contributors |

The raw Japanese chapters are not included. The site builds without them, from `data/sources.json`, which records each raw's Syosetu episode number, Japanese title and checksum. The translation pipeline reads the raws themselves from `raws_jp/`, which you fetch from Syosetu (see below).

## Run the website

```sh
npm ci
npm run dev
```

Open http://localhost:3000/ for the library or http://localhost:3000/arc/07/ch001 for the first chapter. For production, run `npm run build`, then `npm run start`.

`npm run build` first writes the Pagefind search index to `public/pagefind/` with `tools/build_search.mjs`. It also builds one EPUB per arc and per IF route (`lib/epub.ts`, served at `/download/rezero-arc-07.epub`). The fonts in `app/fonts/` are cut down to the characters the site uses; after adding an arc title, run `node tools/build_fonts.mjs`.

No environment variables are needed to read the translation locally. Reader passage reports (`app/api/report/route.ts`) are stored in a Vercel Blob store and need `BLOB_READ_WRITE_TOKEN`.

## Produce a translation

Fetch the Japanese raws first:

```sh
python3 tools/scrape/scrape_syosetu_raws.py --index --list   # fetch the table of contents
python3 tools/scrape/scrape_syosetu_raws.py <selector>       # fetch chapters into raws_jp/
node tools/build_sources_index.mjs                           # update data/sources.json
```

Use the `translate-chapter` or `translate-batch` skill in `.claude/skills/` (also linked from `.agents/skills/`). The [workflow](docs/translation/README.md) and [worker protocol](docs/translation/workflow.md) cover source preparation, separate writer and reviewer sessions, and acceptance. `python3 tools/translation.py --help` lists the commands, and `python3 tools/batch_status.py` shows which chapters are left.

Candidates stay in `translations/work/<run>/`. Only `accept` places a final and its receipt in `final_chapters/` or `final_if_routes/`, and publication requires matching source and output hashes. Copying Markdown into a folder does not publish it. After accepting chapters from newly fetched raws, run `node tools/build_sources_index.mjs` and commit `data/sources.json` with them; `npm run build` stops if it is out of date. Experiments stay in `evals/runs/` and can't become finals.

## Verify changes

```sh
python3 tools/test_instruments.py
npm run lint
npm run build
```

The instrument suite checks run isolation, formatting, provenance, stale handoffs, replacements and receipt decisions. It does not measure translation quality.

## Credits and license

Re:Zero is written by Tappei Nagatsuki. The original belongs to the author and his publishers. This is an unofficial fan translation, unaffiliated with them. The Japanese original is on [Syosetu](https://ncode.syosetu.com/n2267be/).

The source code is released under the [MIT License](LICENSE).
