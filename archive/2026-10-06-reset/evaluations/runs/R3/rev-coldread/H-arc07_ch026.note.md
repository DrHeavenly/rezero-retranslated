# arc07_ch026 (raw L109–153) — revision (2026-08-12)

Config overlay: `evals/configs/RV1-cold-read.md` (Pass 0 cold read first, then raw, then Pass 3).
Packet: 11,514 JP chars, 2 dividers chapter-wide (**1** falls in this scope, at raw L123 → 1 `***`),
9 wordless beats chapter-wide (**1** in scope, raw L113 「――――」 → `“————”`, 4 dashes, preserved 1:1),
no repeated-run candidates. Paragraph map 22 content + 1 divider = 23, matches the raw 1:1.

## Corrections applied

- [RV-1 / Pass 0 L7 `cannot-parse`] L7 grammatical subject: raw L115 は 頭の中…様々な要因でぐちゃぐちゃになっている
  — 要因 is the で-marked cause, not the subject. Was "any number of factors had it all churned into a
  mess" (factors promoted to agent, "it" left without an antecedent); now "it was all churned into a
  mess by any number of factors."
- [RV-2 / Pass 0 L19 `cannot-parse`] L19 addition: raw L127 隻腕が相手では = "when the counterpart is
  one-armed". Was "with only one arm on the other end of it" — "the other end" of nothing (no rope or
  curtain exists yet at this point in the text) and 相手 (the person) dropped. Now "with a one-armed man
  for a partner."
- [RV-2] L25 addition: 宙吊りのアル (raw L133) is suspended, not swinging — the swaying enters one
  sentence later (ぶらぶらと揺れる, raw L135). "where he swung in midair" → "where he hung in midair."
- [RV-2] L27 addition: "the middle-aged man swaying back and forth **on the end of it**" — ぶらぶらと揺れる中年
  (raw L135) carries no such phrase; deleted, rest of the sentence untouched.
- [RV-1 / Pass 0 L29 `who-is-speaking`] L29 subject: raw L137 「……とと、上がった上がった。ふいー、命拾いした。助かったぜ」 is Al
  throughout — 命拾いした can only be the man who nearly died, and raw L141 has Al making his show of
  relief immediately after. "up, up we go" reads as the hauler (Subaru) and imports a plural agent the
  raw does not have; 上がった上がった is the risen party's own observation. Now "I'm up, I'm up." (doubling
  preserved).
- [RV-12 bounded, per overlay / Pass 0 L3 `cannot-parse`] L3 cataphora: the English ran "It bugged
  him… had gotten him moving… he registered… and then **Subaru** got moving", naming the referent only
  after three pronouns. Japanese has zero subjects there and names スバル once (raw L111), so this is an
  English-side artefact, not the raw's. Name moved to first mention, later occurrence pronominalized:
  "It bugged Subaru… and then got moving at once." Semantic inventory, register, tense, and the
  single-sentence structure unchanged; no wording added.

## Declined / observed

- [RV-12] L1 "added that much **for** Subaru" — 思案するスバルに marks the addressee; "for" is a defensible
  dative but tips toward "on Subaru's behalf". Meaning is not lost; not mine to re-phrase.
- [RV-12] L1 "still" in "who was still turning it over" — 思案する carries no 「まだ」; aspectual gloss only.
- [RV-2] L13 "And Subaru, likewise" — sentence-initial "And" has no source token (もまた = "likewise",
  already rendered). Light connective, no assertion added; observed.
- [RV-2] L21 "…No, hold on" for ……いや、むしろ — むしろ is "rather"; "hold on" adds a beat of self-interruption.
  Within interjection latitude; observed.
- [RV-1] L23 "my motivation" for こっちのやる気 — こっち can be the rescuer *side* (Medium is helping), but the
  casual singular reading is available and the line is Subaru's alone. Observed.
- [RV-1] L33 "the wrecked floor of the great hall" — 荒れた大広間の床 more naturally reads [荒れた大広間]の床.
  The ambiguity is in the Japanese and nothing turns on it; observed.
- [RV-2] L31 "along the way" and L33 "over the edge" — light connective/spatial gloss on 何度か…もあった and
  這い上がった; no new assertion. Observed.
- [RV-2] L31 drops アルの from アルの引き上げに成功する ("the haul-up finally came off") — referent unmistakable in
  context; compression, not loss. Observed.
- [RV-7] L7 "the Shudraq people" **correct as is**: raw L115 has シュドラクの人々, not 『シュドラクの民』, so the
  glossary's Title Case "the People of Shudraq" must not be applied here.
- Checker: `python3 check_render.py` reports "first line is not a `# ` heading" and "no matching raw
  found". Both are artefacts of this file being a bare passage excerpt, not a chapter file; adding a
  heading would add content outside the revision scope. Nothing on the lines I touched.

## Raw defects

- none

## Glossary proposals

(not applied — eval run, no glossary touched)

- 無血開城 → ***bloodless surrender*** (italic conceptual 『』 per DL-0018). Recurs heavily across arc 7
  (ch. 20/22/23/24/26/28/29/30 raws); no entry exists yet and finals stop at ch. 16, so the arc is one
  wave away from drift. Whatever form wins, it needs to be pinned before ch. 28–30 are cut.
- 兄弟 (Al → Subaru) → **"Brother"** — Al's standing address, 8× in this chapter alone (raw L129/189/193/
  207/223/443/527/623), first seen ch. 25. No entry anywhere; propose pinning one form now, alongside
  Al's 姫さん for Priscilla (raw L227, out of scope here).
- 都市庁舎 → **"city hall"** (Guaral) — recurs ch. 21/24/26; no entry.

## Re-translation brief

- not needed. No structural divergence: paragraphing, the divider, the wordless beat, and speaker
  assignment all hold; six sentence-local corrections, none rippling past its sentence.

## Pass 0 — cold read

- flags raised: 8   (who-is-speaking 1 / who-is-this-about 3 / cannot-parse 4 / unexpected-image 0)
- resolved as source-restoring fix: 3
- resolved as bounded clarity fix: 1
- declined as authorial difficulty: 4

| Line | Tag | Resolution |
|---|---|---|
| L1 | `who-is-this-about` | **Declined.** "added that much… turning it over" — そう and the thing pondered both point back to Abel's line at raw L105, outside this passage's window. The raw is exactly as deictic; the opacity is the excerpt boundary, not the English. |
| L3 | `cannot-parse` | **Bounded clarity fix.** Cataphoric he/he/he → Subaru; see corrections. |
| L7 | `cannot-parse` | **Source-restoring fix.** "it all" had no antecedent because the English had promoted 要因 to subject; restored the で-cause reading. |
| L13 | `cannot-parse` | **Declined.** The purpose-fragment "And Subaru, likewise, to bring reality…" is the raw's own construction: L119/L121 are two subjectless ように／ために fragments hanging off L117. Authorial. |
| L19 | `cannot-parse` | **Source-restoring fix.** See corrections — "the other end of it" was added and had no referent yet. |
| L21 | `who-is-this-about` | **Declined.** "Brother" — raw L129 has bare 兄弟 with no antecedent either; Al's vocative for Subaru is established at ch. 25 and the raw withholds the name here too. |
| L25 | `who-is-this-about` | **Declined.** "the curtain Abel had been hanging from" is literally アベルがぶら下がっていたカーテン (raw L133). Abel's earlier position is established before L109; the surprise belongs to the excerpt window, not the translation. |
| L29 | `who-is-speaking` | **Source-restoring fix.** The line is Al's in the raw; "up, up we go" had thrown it to the hauler. Fixed by restoring the subject, not by adding a tag. |
