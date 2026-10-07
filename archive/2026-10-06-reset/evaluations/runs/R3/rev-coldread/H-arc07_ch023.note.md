# arc07_ch023 (raw L271–313) — revision, RV1 cold-read overlay (2026-08-12)

Scope: `evals/runs/R3/rev-coldread/H-arc07_ch023.md` against `raws_jp/arc_7/arc07_ch023_jp.md`
lines 271–313 (scene 2 of 5, per packet). Packet run: 24,068 JP chars, 4 dividers, 21 wordless
beats, 26 voiced dash lines — **none of the dividers or wordless beats fall inside this scope**;
the one packet-listed device in range is the voiced dash line at L313 (「――。いいですわ。…」),
carried as `“——. Very well…` (TR-14 dash count 1:1). Raw paragraphs in range: 22 (11 dialogue,
11 narration) — English: 22 / 11 / 11, 1:1 after edits.

## Corrections applied

- **[RV-1] L35 particle scope** (raw L305 「死んだ妹ほどではないが、俺も舞は得意でな」): the も
  attaches to 俺, comparing Abel with his late sister — "I too am good at dance." The English
  "dance is a strength of mine **as well**" moved the "too" onto 舞, reading as "besides my
  other strengths." Now "…but I too am skilled at dance." Register (no contractions, plain
  declarative) unchanged.
- **[RV-6 / RV-2] L31 parallel echo** (raw L301 「…それに」 → L303 「それに？」): the raw sets the
  same word at both sites; the English had "And besides." / "Besides?" — the unsourced "And"
  (TR-17 signposting) broke the echo. Dropped: "…As is the importance of my role in it.
  Besides." / "Besides?" One-word deletion, no ripple.
- **[RV-12 bounded clarity, Pass 0 flag L29] supplied name tag** (raw L299 「わたくしとフローラは
  楽器ができる。ですから、あなたの役目は……」): the raw places the speaker instantly on わたくし;
  English has no such machinery, and the line follows two narration paragraphs and Kuna's
  tagged line, so the "I" was unplaceable cold. Added a plain tag at the raw's own sentence
  break: `“Flora and I can play instruments,” Subaru said. “Which means your part is…”`
  (TR-19; split-quote form matches the ch. 13 final precedent). No tone-verb, no action
  business, no semantic change.
- **[RV-12 bounded clarity, Pass 0 flag L43] supplied name tag** (raw L313, Natsumi's
  ですわ/仰る/いただきます register): after three narration paragraphs, the English's formal
  register collides with Abel's archaic-imperious register and the line reads as Abel's when
  it is Subaru's. Added `“——. Very well,” Subaru said. “If you go so far as to say so, …` —
  the 「――。」 beat and every internal stop are preserved.

Four corrections; well under RV-13's ~10 threshold, and none of them rippled past its sentence.

## Declined / observed

- **[RV-3] "Kuna said" at L23 is a supplied attribution (raw L293 carries none) — verified and
  kept.** アタイ + katakana-final ～のカ/～かっタ; Kuna is the only アタイ speaker in the chapter
  (L167/171/183/293/567/593), Holly is absent from ch. 23 entirely (0 ホーリィ in the packet
  katakana table), and Mizelda/Taritta share the katakana-final accent but not アタイ. Correct
  speaker, licensed by TR-19.
- **[RV-1] L1** "everything **could be** settled" softens 片付いてしまう (declarative + しまう's
  resignation) into potential modality. Near-miss only; a fix here would be a re-cut of the
  sentence's whole spine.
- **[RV-5] L21** 「……もう、そのぐらいの誉め言葉では満足しなくってですわよ」: もう is ambiguous
  between the interjection ("honestly") and "any longer". The English renders **both**
  ("…Honestly, … will not satisfy me any longer"), i.e. resolves an ambiguity by doubling it.
  Left as found — I am not confident which reading is intended, and either deletion is a
  judgement call, not a correction.
- **[RV-1] L15** 大きく in 大きく見劣りするわけではない is folded into "did not come off badly by
  comparison"; the degree word survives in substance.
- **[RV-2] L37** "even **that** triumphant, haughty smile" supplies a demonstrative the raw
  (勝ち誇った尊大な笑みさえも) does not have. Trivial; left.
- **[RV-8] L23** "Was that praise just now?" is a touch cleaner than 今の褒めてたのカ's rough,
  casual register (cf. Kuna in the ch. 15 final). Accurate and clipped; not re-cut — RV-11/12.
- **[RV-1] L43** せいぜい → "At the very least": checked against the せいぜい＋ことです
  construction ("do at least manage to…", condescending), not the "at most" sense. Correct as
  written.
- **[RV-9] `check_render.py` reports one FAIL: "first line is not a `# ` heading."** Inherent to
  a mid-chapter excerpt — raw L271–313 contains no heading, and supplying one would add
  content. Pre-existing, not introduced by these edits; paragraph count, quote style, dash
  forms and the 1:1 mapping all pass by hand-audit above.

## Raw defects

- none.

## Glossary proposals

*(recorded here only — no glossary file touched, per this run's scope)*

- **旦那さん (Flop, raw L289) → "husband-san"** — the punchline of 「もはや旦那くんではなく、
  旦那さんだ！」 depends on being visibly one step up from the pinned 旦那くん → "husband-kun"
  (`glossary/arc_7.md` § Names, Flop). The passage's "You are no longer husband-kun—you are
  husband-san!" is the right form; propose pinning it so the pair never drifts apart.
- **魔性 → one fixed English across ch. 23.** It recurs at raw L143 (男を狂わせる魔性), L309
  (in scope, rendered "that bewitching power of his") and L487. Only L309 is in this passage;
  flagging so the other two sites are cut to the same word.

## Re-translation brief

- not needed. No paraphrased passage, no compressed beat, no sustained misreading of who is
  doing what; every speaker in range re-derived from the raw and confirmed.

## Pass 0 — cold read

- flags raised: 8   (who-is-speaking 4 / who-is-this-about 1 / cannot-parse 2 / unexpected-image 1)
- resolved as source-restoring fix: 0
- resolved as bounded clarity fix: 2
- declined as authorial difficulty: 6

| # | line | tag | resolution |
|---|------|-----|------------|
| 1 | L1 | cannot-parse | **Declined.** "By now it was the violence of logic." is 「もはや、論理の暴力だった」 — a terse nominal verdict in the raw too. Accurate; the compression is the author's. |
| 2 | L7 | who-is-speaking | **Declined.** Raw L277 places Subaru on ですのね alone; the very next line ("…husband-kun?!", Flop's pinned address for Subaru) resolves it one beat later, which is the raw's own staging. Within TR-20 tolerance — no tag added. |
| 3 | L9 | unexpected-image | **Declined.** "the fire jumps to me" is 飛び火する, literal in raw L279. The image is the author's, not an English invention. |
| 4 | L13 | cannot-parse | **Declined.** Raw L283 (素材の味わいを十分に活かすだけで仕上がりの完成度が高いとわかっていたタイプの美貌だ) is exactly this nominal pile-up; the English tracks it clause for clause. Awkward-but-accurate = RV-12, not mine. |
| 5 | L21 | who-is-speaking | **Declined.** Two-hander alternation (Flop's compliment → Subaru's reply), and Kuna's tagged next line confirms someone was being praised. Placeable without help. |
| 6 | L29 | who-is-speaking | **Bounded clarity fix.** Plain name tag — see Corrections. |
| 7 | L39 | who-is-this-about | **Declined.** "Bianca" is Abel's stage identity, named and narrated at raw L219/L223, i.e. before this passage's scope; unplaceable only because the excerpt starts at L271. |
| 8 | L43 | who-is-speaking | **Bounded clarity fix.** Plain name tag — see Corrections. |

Six of eight flags declined; the two fixes are both name tags, no wording invented. The cold
read paid for itself on L29/L43 — both are Subaru lines that read as Abel's in English because
the ですわ/わたくし marker has no English carrier, and neither was visible on the
sentence-by-sentence pass, where the raw's particles make the speaker obvious.
