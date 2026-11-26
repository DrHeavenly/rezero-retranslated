# Final-pass reviewer comparison

November 24, 2026. Three models each reviewed the same four accepted chapters (one from each of Arcs 7–10) under a candidate final-scrutiny brief. The three models then graded all of the reviews blind. [Protocol](PROTOCOL.md), [coordinator checks](VERIFICATION.md), [raw results](results.json).

## Result

**GPT-6.2 Sol high was clearly the strongest reviewer.** It fixed nearly every defect the graders agreed on, made by far the most English improvements, and introduced one confirmed minor error. Opus 5.5 medium was careful and harmless but caught about two-thirds as many defects and made few English improvements. Gemini 4 Neon found the fewest defects on every chapter.

| | Neon | Sol high | Opus medium |
| --- | ---: | ---: | ---: |
| Planted errors restored (of 16) | 15 | **16** | **16** |
| Defects all three graders agree on, fixed (of 56) | 14 (25%) | **51 (91%)** | 37 (66%) |
| ...counting only the other two graders' ratings | 13 | **51** | 35 |
| Defects a majority agree on, fixed (of 111) | 16 | **97** | 45 |
| Major defects (majority), fixed (of 5) | 2 | **5** | 3 |
| Edits a majority rate as English improvements | 5 | **92** | 7 |
| Edits a majority rate neutral (taste) | 4 | 81 | 3 |
| Fidelity errors confirmed on check | 0 | 1 minor | 0 |
| Minor nuance or register losses confirmed | 0 | 4 | 0 |
| Glossary breaches | 3 blocks (Cufman → Kafma) | 0 | 0 |
| Paragraphs changed (of 1,021, excluding planted errors) | 27 | 293 | 59 |

- **Planted errors were too easy.** All three models found nearly all of them, so they don't separate the models. They do show that every model actually compared the full chapters. Neon's one miss was a dropped "perhaps" (かもしれない).
- **Sol over-edits somewhat.** It changed 29% of paragraphs. About a quarter of its changes were rated neutral (accurate, but no better), and five carried a small loss. Most of its extra volume was rated as real fixes or English improvements, including by Opus and Neon as graders.
- **Self-grading.** Each grader may recognise its own wording. Sol rated its own fixes most generously (147 "fixes", against 90 from Opus and 58 from Neon). Neon rated its own Kafma change a "fix". Sol's lead holds when its own grades are removed: the other two graders still agree on 51 of its fixes.
- **Neon-produced chapters.** On Arcs 9–10, which Neon originally wrote and reviewed, Neon fixed 8% of the majority-agreed defects against 19% on Arcs 7–8. Opus fell similarly, from 52% to 27%, while Sol stayed at 86–89%. The Neon-produced chapters' remaining defects seem harder to spot in general, so this sample doesn't isolate a Neon blind spot to its own prose. Neon was the weakest reviewer everywhere.

**Add-on, Nov 25: Gemini 4 Hydrogen high** ([report](hydrogen/REPORT.md)). Hydrogen restored all 16 planted errors but, in blind side-by-side grading against round-1 Sol, fixed 27 of 61 agreed defects against Sol's 57. Its edits were precise (1 confirmed minor register loss in 68). It places between round-1 Opus and Neon. The recommendation below is unchanged.

## Recommendation (updated after rounds 2–3)

Run the Arcs 7–10 final pass with **GPT-6.2 Sol high, the v3 brief ([round3/REVIEWER_PROFILE_v3.md](round3/REVIEWER_PROFILE_v3.md)), then a fresh Sol high nuance check of its diff ([round3/CHECKER_PROFILE_v3.md](round3/CHECKER_PROFILE_v3.md))**. Before the pass, the reference fix in `tools/references.py` lands, and all Cufman finals become Kafma.

## Follow-up rounds

Round 1 showed Sol scrutinizing hardest but losing small nuances (4 minor losses, 1 minor error) and often flattening ―― dash beats. Two fixes were tested, graded blind by Opus medium against round-1 Sol on the same chapters.

- **Round 2** (arc08_ch044, arc10_ch003). The v2 brief added "keep every nuance", and a checker reviewed each changed block. Of 65 real errors, the v2 reviewer fixed 60 against round 1's 45, with 2 minor errors of its own. The checker removed both errors: 60 fixes, 0 errors, 1 "worse" (a dash beat). Dash drops stayed common (8 against 10), which is why round 3 added a rhythm rule.
- **Round 3** (arc07_ch025, arc09_ch001). The v3 brief added "keep the author's rhythm": dash pauses, ellipses, reveal order and sentence breaks. The checker got a matching rhythm criterion.

| Round 3, both chapters | Real errors fixed (of 74) | Missed | Improves | Errors | Worse |
|---|---|---|---|---|---|
| Round-1 Sol | 46 + 5 partial | 22 | 50 | 0 | 1 |
| v3 reviewer only | 67 + 4 partial | 2 | 47 | 0 | 1 |
| v3 reviewer + checker | 69 + 2 partial | 1 | 49 | 1 | 2 |

The v3 reviewer kept every dash beat where the Japanese and the input both had one. Round-1 Sol had dropped 1 in these chapters, but they have few such beats, so this is weak evidence. The round-1 losses at arc07[280] and arc09[129] are fixed.

The checker amended heavily (35 of 90 and 65 of 124 blocks). Across all four chapters it removed 2 real reviewer errors and added 2 defects, both coordinator-confirmed. A third flag came from the reviewer and the checker kept it:
- arc09[133]: it misread Roswaal's emphatic とーぉも as "I thiiink", a hedge.
- arc07[291]: to mirror the Japanese と-continuation, it began a paragraph with a lowercase fragment.
- arc07[154] (reviewer, kept): "…In that case" lost its trailing mark.

The checker brief now requires every amended block to stand as a well-formed English paragraph. The checker stays because its fidelity catches in round 2 were real errors, and its own slips are English-surface ones that the final read-through catches.

### Decisions recorded

- **Kafma.** カフマ is "Kafma Irulux / Kafma", the WCT and Re:Zero Wiki spelling. No official English spelling was found, and "Cufman Iluluks" had no traceable source. 27 finals still read Cufman (24 in Arc 7, 2 in Arc 8, 1 in Arc 9) and are converted in the final pass.
- **References.** Arc 8–10 packets never received Arc 7 glossary records, which is why Neon didn't apply the Cufman rule in round 1. `tools/references.py` now adds earlier Arc 7+ glossaries for later arcs, about 3k → 5k words per packet. There is a test for it.

## Method and limits

- Sample: one chapter drawn at random (seed 20261124) from each producer group: arc07_ch025 (Argon base, Sol repair), arc08_ch044 (Hydrogen), arc09_ch001 and arc10_ch003 (Neon). 46,959 Japanese characters in total.
- Every reviewer got byte-identical packets: the Japanese, the accepted English with four hidden planted errors per chapter, a block-paired reading aid, scoped references, the output profile and the brief ([REVIEWER_PROFILE.md](REVIEWER_PROFILE.md)). Each review ran in a fresh session. Neon ran in Gemini Tasks ("Deeper analysis, 4 Neon"), driven by a GPT-6.2 Sol operator through computer use. Each Neon review took 9–11 minutes. Time for the Sol and Opus reviews wasn't recorded.
- Grading: every paragraph any reviewer changed (325) went to all three models, labels shuffled per grader, with model identities and planted errors hidden. The original plan used non-contestant graders (GPT-6.2 Astra and Claude Fable 5.2). Fable failed on usage credits and the owner ruled out both on cost. No output from either was used.
- A defect counts when the majority, or all, of the graders say the input paragraph had a fidelity problem. Defects no reviewer touched are invisible to this design apart from the planted errors. Every error or "worse" rating was checked against the Japanese by the coordinator (Opus 5.5, which also wrote the planted errors).
- Four chapters and one session per model per chapter. The gap between Sol and the others is large and consistent across all four chapters and all three graders. The exact percentages are not precise estimates.
- No reviewed text from this study may enter production. The real pass runs fresh on the accepted finals.
