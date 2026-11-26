# Add-on: Gemini 4 Hydrogen high as a final-pass reviewer

November 25, 2026. Gemini 4 Hydrogen (high) reviewed the same four round-1 packets as Neon, Sol and Opus, with the same frozen inputs, planted errors and brief. No other arm was rerun. [Coordinator checks](VERIFICATION.md), [raw results](results.json), [dispatch](dispatch.json).

## Result

**Hydrogen is a precise but shallow reviewer. Sol high remains clearly stronger.** Hydrogen restored all 16 planted errors and its edits were almost all good, but it fixed about a third of the natural defects that Sol fixed. Its catch rate sits between round-1 Neon and Opus.

Blind side-by-side grading of Hydrogen against round-1 Sol, on every block either changed (328 blocks, labels shuffled):

| | Hydrogen high | Sol high |
| --- | ---: | ---: |
| Planted errors restored (of 16) | **16** | **16** |
| Defects, Opus grader (of 93), fixed or partly fixed | 28 (30%) | **88 (95%)** |
| Defects, Hydrogen grader (of 101), fixed or partly fixed | 33 (33%) | **93 (92%)** |
| Defects both graders agree on (of 61), fixed per both | 27 (44%) | **57 (93%)** |
| English improvements, both graders agree | 16 | **74** |
| English improvements, Opus / Hydrogen grader | 21 / 24 | 93 / 113 |
| Neutral (taste) edits, Opus / Hydrogen grader | 18 / 10 | 111 / 83 |
| Fidelity errors confirmed on check | 0 | 1 minor |
| Worse English or register loss confirmed | 1 minor | 1 plausible |
| Paragraphs changed (of 1,021, excluding planted errors) | 68 | 293 |

- **The gap holds per chapter and per grader.** Opus credits Hydrogen with 11/4/8/5 fixes on the four chapters against Sol's 28/24/17/19; the Hydrogen grader gives 12/5/11/5 against 44/12/20/17.
- **Self-grading.** Hydrogen graded its own work only slightly more kindly than Opus did (33 against 28 fixes) and flagged three Sol edits as errors that the coordinator rejected.
- **Precision.** About 70% of Hydrogen's changes were real fixes or improvements, against about 60% for Sol. Hydrogen's one confirmed slip is "didn't you" for Felt's rough "didn'tcha".
- **Own-family chapters.** arc08_ch044 was originally written and reviewed by Hydrogen; Hydrogen fixed 4–5 of its defects against Sol's 12–24. This is the weakest of its four chapters, but one chapter cannot show a self-family blind spot.

Rough placement against round 1 (different grader panels, so indicative only): Sol 91% of all-grader defects, Opus 66%, **Hydrogen ~30–45%**, Neon 25%.

## Recommendation

No change. The final pass stays on GPT-6.2 Sol high with the v3 brief and nuance checker. Hydrogen is not a substitute when Sol is unavailable; Opus medium caught more in round 1.

## Method and limits

- Reviewer: `gemini-4-hydrogen`, thought level high, via Antigravity, one fresh session per chapter. Packets were byte-identical copies of the round-1 frozen packets ([frozen-inputs.json](frozen-inputs.json)).
- Graders (owner instruction): Claude Opus 5.5 medium and Gemini 4 Hydrogen high, fresh sessions, the round-1 [assessor profile](../ASSESSOR_PROFILE.md). Sol was unavailable (usage), so its round-1 `reviewed.md` files were reused and graded alongside Hydrogen's. Labels were shuffled per chapter and grader (seed 20261125).
- Round 1 used three graders (Neon, Sol, Opus) over all three arms. This add-on uses two, over Hydrogen and Sol only, so its numbers are not directly comparable with the round-1 table. The head-to-head with Sol is.
- Canaries and every `worse` or `error` rating were checked against the Japanese by the coordinator (Claude Opus 5.5, which also wrote the planted errors).
- Four chapters, one session per chapter. No reviewed text from this study may enter production.
