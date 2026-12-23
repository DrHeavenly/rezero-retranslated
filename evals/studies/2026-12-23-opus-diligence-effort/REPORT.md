# Opus 5.6: high effort as a translator, a diligence instruction as a reviewer

December 23, 2026. [Protocol](PROTOCOL.md) · translation [results](translation/results.json) and [scores](translation/scores.csv) · review [results](review/results.json)

## Result

**Telling Opus low to be extremely diligent made it a much better reviewer.** It fixed 58 of 59 graded defects, against 45 for the standard Opus low prompt and 46 for Sol high, and no edit was graded worse or wrong. The grader was also Opus, so read the comparison with Sol cautiously.

**Opus high translates slightly better than Opus low.** It led by 0.15 overall and ranked higher in 8 of 9 judgments, including all 6 from the outside judges. Astra low is still the best writer.

## Review: arc07_ch025 and arc09_ch001

| | Opus low | Opus low, diligent | Sol high |
|---|---:|---:|---:|
| Planted errors restored (of 8) | 8 | 8 | 8 |
| Other defects fixed (of 59; 1 major, 58 minor) | 45 | **58** | 46 |
| ...Arc 7 ch. 25 (of 38) | 33 | **38** | 29 |
| ...Arc 9 ch. 1 (of 21) | 12 | **20** | 17 |
| Edits rated English improvements | 23 | 40 | 43 |
| Edits rated neutral | 18 | 78 | 109 |
| Edits rated worse or error | 0 | 0 | 3 |
| Paragraphs changed (of 501, excluding planted) | 90 | 176 | 206 |
| Output tokens, both chapters | 34,500 | 63,800 | not measured |

- **Robustness.** On the 37 defects that both this grading and the December 22 grading call real, the counts are 31 (low), 36 (diligent) and 32 (Sol). The lead does not depend on defects only the new arm touched.
- **What it adds over plain low:** dropped や/も/のだろう-type nuance, softened specifics and register. Examples: "Petra, too" (arc09 block 68), the polite 答えてください (170), 妹分 as a little-sister figure (146), 負傷者だらけ (arc07 block 20).
- **Its one miss:** arc09 block 90 (堪えるものではありません), which Sol also missed and plain Opus low fixed.
- **Sol's lower count here** is partly punctuation: four of its misses (arc07 blocks 13, 107, 117, 247) are only an exclamation mark the Japanese lacks.
- **Coordinator check.** The coordinator (Opus 5.6) read 25 of the defects some arm failed to fix against the Japanese. They are real but small. A sample of the diligent arm's other edits showed no new error, but a few are more literal and stiffer than the input. One graded as a fix is arguable: "you gave me life" for 生かしてもらった (arc09 block 21).

## Translation: Arc 9 Chapters 7, 28 and 47

| Writer | Overall | Fidelity | English | Voice | Completeness | Mean rank (of 4) |
|---|---:|---:|---:|---:|---:|---:|
| GPT-6.3 Astra low | **9.06** | 8.96 | 9.12 | 8.81 | 9.83 | 1.6 |
| Opus 5.6 high | **8.94** | 8.96 | 8.40 | 8.97 | 9.91 | 2.1 |
| Opus 5.6 low | **8.79** | 8.86 | 8.09 | 8.68 | 9.88 | 3.3 |
| GPT-6.2 Sol high | **8.75** | 8.57 | 9.00 | 8.51 | 9.60 | 3.0 |

- **High against low:** +0.15 overall, +0.20 from the outside judges (Astra and Sol), +0.06 from Opus. The mean is at the protocol's 0.15 line for a close result, but no judge reverses it. Most of the gain is English and voice.
- **High against Sol:** +0.19 overall, but +0.61 from Opus, +0.06 from Astra and -0.10 from Sol. Call it even.
- **High against Astra low:** -0.12 overall, and behind in 6 of 9 judgments.
- **Cost:** high used about 12% more output tokens than low (31,800 against 28,400 over three chapters).

All drafts match the source's paragraph count, and every judge quotation matched its text exactly.

## Limits

Two chapters and one session per arm for review; three chapters and one draft per arm for translation. The review grader shares a model with both Opus arms, and only one grader was used. Neither test covers Opus high as a reviewer, the diligence instruction for translation, or the production workflow with its checker. The saved drafts and reviews were reused by hash or path and re-judged in new rounds; scores are not comparable with December 22's.

## Decision

Adopted by the owner on 2026-12-23 for the Arcs 7–10 final pass: Opus 5.6 low with the diligence paragraph replaces Sol high as reviewer, with no checker. It costs about 1.85 times the output tokens of the plain Opus review. The writer for new chapters is unchanged.
