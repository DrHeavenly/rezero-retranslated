# Hydrogen add-on: coordinator checks

## Reviewer outputs
All four Hydrogen (high, Antigravity) reviews completed on the first attempt with no limitations reported. Each `reviewed.md` keeps the block count (292/252/217/260), and each `draft.md` still matches its frozen hash. Changed blocks: arc07 28, arc08 18, arc09 24, arc10 14 (84 total).

## Canaries (checked by hand against the Japanese, coordinator Claude Opus 5.5)
Hydrogen restored all 16 (11 major, 5 minor). Notes on the looser restorations:
- K01: "perhaps even meaning to throw herself", restores the hedge.
- K02: "completely beyond Subaru's expectations", restores "never expected".
- K06: "the quiet tone of Garfiel's voice", restores the quiet drop.
- K11: restores the dropped sentence ("her limit was bound to burst out at some point").

## Gradings
All 8 assessments (Opus 5.5 medium and Hydrogen high, 4 chapters each) completed with full coverage: 97/83/71/77 items, both versions rated on every item. Three Opus graders wrote their JSON with a helper script in their own session scratchpad and one did not open `source_jp.md`/`input_en.md` (judged from the in-item context); none read outside material.

## Flagged edits (every `worse` or `error` from either grader, checked against the Japanese by the coordinator, Claude Opus 5.5)

| Block | Arm | Flagged by | Verdict |
| --- | --- | --- | --- |
| arc10_ch003[257] | hydrogen | opus (worse) | **Confirmed minor register loss.** "didn't you" smooths Felt's rough だろ, which the input carried as "didn'tcha". |
| arc07_ch025[20] | sol | opus (error) | **Confirmed minor addition.** かろうじてでも動ける is ability, not appearance; "looked able to move" adds a hedge. (Round 1's graders did not flag it.) |
| arc07_ch025[105] | sol | hydrogen (error) | Rejected as an error. "Of that much Subaru was certain" keeps だけ's sense; dropping 黒瞳 ("dark") and 緊迫 is a small trim, at most neutral. |
| arc07_ch025[134] | sol | hydrogen (error) | Rejected. "It would make little difference to your looks" keeps the jab of 今とさして変わらぬ; 今と is implied. Slightly less arch than the input. |
| arc08_ch044[104] | sol | hydrogen (worse) | **Plausible worse English.** "Captain said it." is flatter than "Captain told me to," which sets up block 108. |
| arc08_ch044[118] | sol | hydrogen (error) | Rejected. "mumbled" carries 弱々しく reasonably; "just as it had" keeps 同等の. |

Net: Hydrogen 1 minor register loss across 68 changed blocks. Sol (round-1 output) 1 minor addition and 1 plausible "worse" across 293; three Hydrogen-grader error flags on Sol rejected.
