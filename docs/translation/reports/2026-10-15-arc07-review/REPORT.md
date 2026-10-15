# Arc 7 focused review — October 15, 2026

**Follow-up:** The owner authorized corrections after this audit. Applied repairs and current validation are recorded in the [repair report](../2026-10-15-arc07-repairs/REPORT.md). The audit below describes the original saved-byte baseline.


Reviewed all **116 saved files**: Chapters 1–110 and the six B variants (54B–59B), totaling **783,027 English words**. Twenty fresh subagents used **medium reasoning effort**. Each read every assigned English paragraph through EOF, consulted prepared scoped references, and checked specific suspected problems against the immutable Japanese. The coordinator adjudicated every finding.

This is the requested focused mechanical and consistency audit. Japanese comparisons were targeted. No complete bilingual production-review attestation or acceptance receipt was created. The chapter files, Japanese sources and shared references remain unchanged.

## Results

- **116/116** files received a complete English reading, recorded in 20 notes-only reports.
- **245 approved groups**: 242 chapter-level groups and 3 shared consistency groups. Related occurrences are grouped; recurring terminology can appear in multiple chapter groups.
- **5 suggestions deferred** as optional or inconclusive. Twelve identified cross-chapter notes were consolidated into existing decisions; three additional cross-chapter summaries repeat their local findings.
- Approved priority: **5 high**, **34 medium**, **206 low**.
- The automated checker passes 89 files and flags 27. Manual review resolves six B-heading flags and two italic dragon-beat flags as checker false positives. Many positional wordless-beat flags cascade from paragraph merges. Fifteen aligned shortened-dash occurrences are genuine small mechanical defects.
- All 116 final-file hashes, source hashes and English snapshot hashes match the audit baseline. Every finding has a verified line/quote locator; two reviewer excerpts needed locator corrections, recorded in the coordinator decisions.

## Repair priorities

1. **Chapters 23–25 need source-supported restoration.** Confirmed omissions include dialogue, motivations, tactical conditions and character reactions. Chapter 25 also adds a definite relationship that the source leaves uncertain. Their large paragraph deficits combine merges, compression and omissions; a complete local alignment is needed before repair to enumerate the losses.
2. **Correct distinct meaning/identity errors.** Examples include Chapter 9’s negotiation attribution and physically impossible shackled hand-rubbing, Chapter 18’s four-versus-five death count, Chapter 20’s narrowed no-harm condition, Chapter 54’s reversed effect of infantilization, Chapter 70’s unguarded/watchful reversal, and Chapter 87’s conflated imperial name. See the detailed decisions for the exact source evidence.
3. **Apply local mechanical fixes.** These include fused words, article/verb errors, stray foreign words, dangling actors, malformed text and exact dash counts. Restore paragraph boundaries where the source units were merged; preserve existing accurate prose.
4. **Reconcile recurring terminology at source-marked occurrences.** Retain separate rank/seat systems, identities and race labels. The approved shared choices below provide the repair targets.

## Shared judgments

| Source/item | Approved target | Scope |
| --- | --- | --- |
| 一将 / 二将 / 三将 | First / Second / Third General | Contemporary Arc 7 rank ladder; retain separate Divine General seat numbers. |
| 宰相 | Chancellor | Berstetz’s imperial office. |
| Flop’s 旦那くん / 村長くん / 妹よ | husband-kun / village-chief-kun / sister of mine | Source-marked address forms. |
| Medium’s あんちゃん / 蛮刀 | an-chan / machete(s) | Her address for Flop and her weapon. |
| 鋼人 / 刃金人 | steel-folk / blade-metal folk | Preserve the explicit distinction in Chapters 93/96; repair collisions in 86/88/89/92/95 at matching source terms. |
| Named 大災 | Great Disaster | Already used elsewhere in these Arc 7 finals; preserve ordinary generic calamity wording. |
| Utakata’s ウー | Uu | Preserve valid self-reference; Chapter 110’s U needs reconciliation. |
| Shared imperial cast | Dunkelken, Ralphon, Gamlet, Ubilluk, Priska, Kachua and other packet spellings | Arc 7 explicitly adopts the shared imperial cast name records. These are project decisions. |

**One spelling remains a proposal:** Chapter 87’s バルトロイ must be distinguished from Balleroy (バルロイ). The identity correction is approved. “Bartroy” is a proposed romanization; targeted lookup found no settled project spelling. Settle that spelling before repairing its four occurrences.

Other Mono-Eye/Cyclops, Evil-Eye/Magic-Eye and lightkin/luminary wording variations have no settled reference in the targeted lookup. Their standardization is optional; the concrete collision between two distinct metal-related peoples is approved separately.

## Deferred suggestions

| Chapter / line | Finding | Judgment |
| --- | --- | --- |
| arc07_ch002 / 555 | b01-ch002-01 | The source is mental quickness, but the existing English can carry a figurative reading. Keep this as an optional clarity suggestion under the user’s light audit scope. |
| arc07_ch031 / 213 | 06-031-01 | Keep as an optional terminology question: the reference pins an earlier speaker’s deliberately paired labels; extending it to Al’s separate use is insufficiently established for a necessary edit. |
| arc07_ch041 / 247 | 07-041-01 | Optional dialogue grammar suggestion deferred: casual/rustic speech may intentionally depart from standard agreement. Preserve voice unless a source check establishes accidental corruption. |
| arc07_ch047 / 551 | 08-047-01 | Defer as optional clarity wording. “Stop!” is a complete command and the next conditional is interrupted; it could naturally continue “then keep attacking.” The fragment does not conclusively reverse the threat. Do not force a semantic correction from an unfinished sentence. |
| arc07_ch061 / 633 | batch12-061-03 | Defer as optional ambiguity cleanup. The comma-delimited comparison can refer to learning/changing one’s mind, so it does not establish a factual assertion that Medium is a Sin Archbishop. A clearer placement is available but exceeds necessary correction under the light audit scope. |

## Preserve these valid features

- The Chapter 54B–59B headings and B identities.
- Utakata’s valid Uu self-reference in the checked earlier chapters.
- Source-backed long repeated paragraphs in Chapters 16, 17, 69, 87 and 102.
- Chapter 106’s isolated italic dragon-speech beats, which retain all four source dashes and quotation marks.
- Accurate natural English, intentional register and interrupted speech whose supposed defect is inconclusive.

## Records

- [Detailed findings and final judgments](FINDINGS.md)
- [Machine-readable findings](findings.json)
- [Coordinator decisions and locator corrections](decisions.json)
- [Coverage, source hashes and mechanical baseline](manifest.json)
- [Final validation](validation.json)
- [Medium-effort dispatch record](dispatch.json)
- [Review brief](REVIEW_BRIEF.md); original subagent notes and assignments are retained in `batches/`.

## Coverage

“Flags” below are the unmodified automated result. Manual assessments and false-positive judgments are in the detailed findings and batch notes.

| Chapter | Complete English read | Approved local groups | Deferred | Automated flags | Batch |
| --- | --- | ---: | ---: | --- | --- |
| [arc07_ch001](../../../../final_chapters/arc_7/arc07_ch001_final.md) | yes | 1 | 0 | pass | batch-01 |
| [arc07_ch002](../../../../final_chapters/arc_7/arc07_ch002_final.md) | yes | 0 | 1 | pass | batch-01 |
| [arc07_ch003](../../../../final_chapters/arc_7/arc07_ch003_final.md) | yes | 0 | 0 | pass | batch-01 |
| [arc07_ch004](../../../../final_chapters/arc_7/arc07_ch004_final.md) | yes | 1 | 0 | pass | batch-01 |
| [arc07_ch005](../../../../final_chapters/arc_7/arc07_ch005_final.md) | yes | 0 | 0 | pass | batch-01 |
| [arc07_ch006](../../../../final_chapters/arc_7/arc07_ch006_final.md) | yes | 5 | 0 | structure ×1, wordless-beat ×9 | batch-01 |
| [arc07_ch007](../../../../final_chapters/arc_7/arc07_ch007_final.md) | yes | 1 | 0 | pass | batch-02 |
| [arc07_ch008](../../../../final_chapters/arc_7/arc07_ch008_final.md) | yes | 8 | 0 | structure ×1, wordless-beat ×11, untranslated-script ×1, typography ×1 | batch-02 |
| [arc07_ch009](../../../../final_chapters/arc_7/arc07_ch009_final.md) | yes | 6 | 0 | structure ×1, wordless-beat ×8 | batch-02 |
| [arc07_ch010](../../../../final_chapters/arc_7/arc07_ch010_final.md) | yes | 2 | 0 | pass | batch-02 |
| [arc07_ch011](../../../../final_chapters/arc_7/arc07_ch011_final.md) | yes | 5 | 0 | pass | batch-02 |
| [arc07_ch012](../../../../final_chapters/arc_7/arc07_ch012_final.md) | yes | 5 | 0 | structure ×1, wordless-beat ×13 | batch-02 |
| [arc07_ch013](../../../../final_chapters/arc_7/arc07_ch013_final.md) | yes | 3 | 0 | pass | batch-03 |
| [arc07_ch014](../../../../final_chapters/arc_7/arc07_ch014_final.md) | yes | 3 | 0 | pass | batch-03 |
| [arc07_ch015](../../../../final_chapters/arc_7/arc07_ch015_final.md) | yes | 3 | 0 | pass | batch-03 |
| [arc07_ch016](../../../../final_chapters/arc_7/arc07_ch016_final.md) | yes | 7 | 0 | pass | batch-03 |
| [arc07_ch017](../../../../final_chapters/arc_7/arc07_ch017_final.md) | yes | 2 | 0 | pass | batch-03 |
| [arc07_ch018](../../../../final_chapters/arc_7/arc07_ch018_final.md) | yes | 3 | 0 | structure ×1, wordless-beat ×4 | batch-03 |
| [arc07_ch019](../../../../final_chapters/arc_7/arc07_ch019_final.md) | yes | 5 | 0 | pass | batch-04 |
| [arc07_ch020](../../../../final_chapters/arc_7/arc07_ch020_final.md) | yes | 2 | 0 | structure ×1, wordless-beat ×11 | batch-04 |
| [arc07_ch021](../../../../final_chapters/arc_7/arc07_ch021_final.md) | yes | 2 | 0 | structure ×1, dash-spacing ×1, wordless-beat ×3 | batch-04 |
| [arc07_ch022](../../../../final_chapters/arc_7/arc07_ch022_final.md) | yes | 4 | 0 | structure ×1, wordless-beat ×5 | batch-04 |
| [arc07_ch023](../../../../final_chapters/arc_7/arc07_ch023_final.md) | yes | 10 | 0 | structure ×1, wordless-beat ×15 | batch-04 |
| [arc07_ch024](../../../../final_chapters/arc_7/arc07_ch024_final.md) | yes | 10 | 0 | structure ×1, wordless-beat ×9 | batch-04 |
| [arc07_ch025](../../../../final_chapters/arc_7/arc07_ch025_final.md) | yes | 3 | 0 | structure ×1, wordless-beat ×6 | batch-05 |
| [arc07_ch026](../../../../final_chapters/arc_7/arc07_ch026_final.md) | yes | 3 | 0 | pass | batch-05 |
| [arc07_ch027](../../../../final_chapters/arc_7/arc07_ch027_final.md) | yes | 4 | 0 | pass | batch-05 |
| [arc07_ch028](../../../../final_chapters/arc_7/arc07_ch028_final.md) | yes | 2 | 0 | pass | batch-05 |
| [arc07_ch029](../../../../final_chapters/arc_7/arc07_ch029_final.md) | yes | 4 | 0 | pass | batch-05 |
| [arc07_ch030](../../../../final_chapters/arc_7/arc07_ch030_final.md) | yes | 5 | 0 | pass | batch-05 |
| [arc07_ch031](../../../../final_chapters/arc_7/arc07_ch031_final.md) | yes | 0 | 1 | pass | batch-06 |
| [arc07_ch032](../../../../final_chapters/arc_7/arc07_ch032_final.md) | yes | 4 | 0 | pass | batch-06 |
| [arc07_ch033](../../../../final_chapters/arc_7/arc07_ch033_final.md) | yes | 2 | 0 | pass | batch-06 |
| [arc07_ch034](../../../../final_chapters/arc_7/arc07_ch034_final.md) | yes | 2 | 0 | pass | batch-06 |
| [arc07_ch035](../../../../final_chapters/arc_7/arc07_ch035_final.md) | yes | 1 | 0 | pass | batch-06 |
| [arc07_ch036](../../../../final_chapters/arc_7/arc07_ch036_final.md) | yes | 1 | 0 | pass | batch-06 |
| [arc07_ch037](../../../../final_chapters/arc_7/arc07_ch037_final.md) | yes | 0 | 0 | pass | batch-07 |
| [arc07_ch038](../../../../final_chapters/arc_7/arc07_ch038_final.md) | yes | 1 | 0 | pass | batch-07 |
| [arc07_ch039](../../../../final_chapters/arc_7/arc07_ch039_final.md) | yes | 6 | 0 | pass | batch-07 |
| [arc07_ch040](../../../../final_chapters/arc_7/arc07_ch040_final.md) | yes | 1 | 0 | pass | batch-07 |
| [arc07_ch041](../../../../final_chapters/arc_7/arc07_ch041_final.md) | yes | 1 | 1 | pass | batch-07 |
| [arc07_ch042](../../../../final_chapters/arc_7/arc07_ch042_final.md) | yes | 0 | 0 | pass | batch-07 |
| [arc07_ch043](../../../../final_chapters/arc_7/arc07_ch043_final.md) | yes | 1 | 0 | pass | batch-08 |
| [arc07_ch044](../../../../final_chapters/arc_7/arc07_ch044_final.md) | yes | 2 | 0 | structure ×1, wordless-beat ×5 | batch-08 |
| [arc07_ch045](../../../../final_chapters/arc_7/arc07_ch045_final.md) | yes | 5 | 0 | structure ×1, wordless-beat ×3 | batch-08 |
| [arc07_ch046](../../../../final_chapters/arc_7/arc07_ch046_final.md) | yes | 1 | 0 | wordless-beat ×1 | batch-08 |
| [arc07_ch047](../../../../final_chapters/arc_7/arc07_ch047_final.md) | yes | 0 | 1 | pass | batch-08 |
| [arc07_ch048](../../../../final_chapters/arc_7/arc07_ch048_final.md) | yes | 1 | 0 | pass | batch-08 |
| [arc07_ch049](../../../../final_chapters/arc_7/arc07_ch049_final.md) | yes | 2 | 0 | pass | batch-09 |
| [arc07_ch050](../../../../final_chapters/arc_7/arc07_ch050_final.md) | yes | 1 | 0 | pass | batch-09 |
| [arc07_ch051](../../../../final_chapters/arc_7/arc07_ch051_final.md) | yes | 1 | 0 | pass | batch-09 |
| [arc07_ch052](../../../../final_chapters/arc_7/arc07_ch052_final.md) | yes | 0 | 0 | pass | batch-09 |
| [arc07_ch053](../../../../final_chapters/arc_7/arc07_ch053_final.md) | yes | 0 | 0 | pass | batch-09 |
| [arc07_ch054](../../../../final_chapters/arc_7/arc07_ch054_final.md) | yes | 2 | 0 | pass | batch-09 |
| [arc07_ch054b](../../../../final_chapters/arc_7/arc07_ch054b_final.md) | yes | 0 | 0 | identity ×1 | batch-10 |
| [arc07_ch055](../../../../final_chapters/arc_7/arc07_ch055_final.md) | yes | 2 | 0 | pass | batch-10 |
| [arc07_ch055b](../../../../final_chapters/arc_7/arc07_ch055b_final.md) | yes | 1 | 0 | identity ×1 | batch-10 |
| [arc07_ch056](../../../../final_chapters/arc_7/arc07_ch056_final.md) | yes | 0 | 0 | pass | batch-10 |
| [arc07_ch056b](../../../../final_chapters/arc_7/arc07_ch056b_final.md) | yes | 3 | 0 | identity ×1, wordless-beat ×3 | batch-10 |
| [arc07_ch057](../../../../final_chapters/arc_7/arc07_ch057_final.md) | yes | 2 | 0 | wordless-beat ×4 | batch-10 |
| [arc07_ch057b](../../../../final_chapters/arc_7/arc07_ch057b_final.md) | yes | 0 | 0 | identity ×1 | batch-11 |
| [arc07_ch058](../../../../final_chapters/arc_7/arc07_ch058_final.md) | yes | 0 | 0 | pass | batch-11 |
| [arc07_ch058b](../../../../final_chapters/arc_7/arc07_ch058b_final.md) | yes | 1 | 0 | identity ×1 | batch-11 |
| [arc07_ch059](../../../../final_chapters/arc_7/arc07_ch059_final.md) | yes | 1 | 0 | pass | batch-11 |
| [arc07_ch059b](../../../../final_chapters/arc_7/arc07_ch059b_final.md) | yes | 1 | 0 | identity ×1 | batch-11 |
| [arc07_ch060](../../../../final_chapters/arc_7/arc07_ch060_final.md) | yes | 4 | 0 | pass | batch-11 |
| [arc07_ch061](../../../../final_chapters/arc_7/arc07_ch061_final.md) | yes | 2 | 1 | pass | batch-12 |
| [arc07_ch062](../../../../final_chapters/arc_7/arc07_ch062_final.md) | yes | 2 | 0 | pass | batch-12 |
| [arc07_ch063](../../../../final_chapters/arc_7/arc07_ch063_final.md) | yes | 1 | 0 | pass | batch-12 |
| [arc07_ch064](../../../../final_chapters/arc_7/arc07_ch064_final.md) | yes | 1 | 0 | pass | batch-12 |
| [arc07_ch065](../../../../final_chapters/arc_7/arc07_ch065_final.md) | yes | 1 | 0 | pass | batch-12 |
| [arc07_ch066](../../../../final_chapters/arc_7/arc07_ch066_final.md) | yes | 0 | 0 | pass | batch-12 |
| [arc07_ch067](../../../../final_chapters/arc_7/arc07_ch067_final.md) | yes | 0 | 0 | pass | batch-13 |
| [arc07_ch068](../../../../final_chapters/arc_7/arc07_ch068_final.md) | yes | 2 | 0 | wordless-beat ×2 | batch-13 |
| [arc07_ch069](../../../../final_chapters/arc_7/arc07_ch069_final.md) | yes | 0 | 0 | pass | batch-13 |
| [arc07_ch070](../../../../final_chapters/arc_7/arc07_ch070_final.md) | yes | 1 | 0 | pass | batch-13 |
| [arc07_ch071](../../../../final_chapters/arc_7/arc07_ch071_final.md) | yes | 4 | 0 | pass | batch-13 |
| [arc07_ch072](../../../../final_chapters/arc_7/arc07_ch072_final.md) | yes | 3 | 0 | pass | batch-13 |
| [arc07_ch073](../../../../final_chapters/arc_7/arc07_ch073_final.md) | yes | 0 | 0 | pass | batch-14 |
| [arc07_ch074](../../../../final_chapters/arc_7/arc07_ch074_final.md) | yes | 2 | 0 | pass | batch-14 |
| [arc07_ch075](../../../../final_chapters/arc_7/arc07_ch075_final.md) | yes | 5 | 0 | wordless-beat ×1 | batch-14 |
| [arc07_ch076](../../../../final_chapters/arc_7/arc07_ch076_final.md) | yes | 0 | 0 | pass | batch-14 |
| [arc07_ch077](../../../../final_chapters/arc_7/arc07_ch077_final.md) | yes | 2 | 0 | pass | batch-14 |
| [arc07_ch078](../../../../final_chapters/arc_7/arc07_ch078_final.md) | yes | 4 | 0 | wordless-beat ×1 | batch-14 |
| [arc07_ch079](../../../../final_chapters/arc_7/arc07_ch079_final.md) | yes | 1 | 0 | wordless-beat ×1 | batch-15 |
| [arc07_ch080](../../../../final_chapters/arc_7/arc07_ch080_final.md) | yes | 1 | 0 | pass | batch-15 |
| [arc07_ch081](../../../../final_chapters/arc_7/arc07_ch081_final.md) | yes | 1 | 0 | pass | batch-15 |
| [arc07_ch082](../../../../final_chapters/arc_7/arc07_ch082_final.md) | yes | 0 | 0 | pass | batch-15 |
| [arc07_ch083](../../../../final_chapters/arc_7/arc07_ch083_final.md) | yes | 2 | 0 | pass | batch-15 |
| [arc07_ch084](../../../../final_chapters/arc_7/arc07_ch084_final.md) | yes | 2 | 0 | pass | batch-15 |
| [arc07_ch085](../../../../final_chapters/arc_7/arc07_ch085_final.md) | yes | 2 | 0 | pass | batch-16 |
| [arc07_ch086](../../../../final_chapters/arc_7/arc07_ch086_final.md) | yes | 2 | 0 | pass | batch-16 |
| [arc07_ch087](../../../../final_chapters/arc_7/arc07_ch087_final.md) | yes | 2 | 0 | pass | batch-16 |
| [arc07_ch088](../../../../final_chapters/arc_7/arc07_ch088_final.md) | yes | 2 | 0 | pass | batch-16 |
| [arc07_ch089](../../../../final_chapters/arc_7/arc07_ch089_final.md) | yes | 2 | 0 | pass | batch-16 |
| [arc07_ch090](../../../../final_chapters/arc_7/arc07_ch090_final.md) | yes | 2 | 0 | pass | batch-16 |
| [arc07_ch091](../../../../final_chapters/arc_7/arc07_ch091_final.md) | yes | 0 | 0 | pass | batch-17 |
| [arc07_ch092](../../../../final_chapters/arc_7/arc07_ch092_final.md) | yes | 3 | 0 | pass | batch-17 |
| [arc07_ch093](../../../../final_chapters/arc_7/arc07_ch093_final.md) | yes | 0 | 0 | pass | batch-17 |
| [arc07_ch094](../../../../final_chapters/arc_7/arc07_ch094_final.md) | yes | 1 | 0 | pass | batch-17 |
| [arc07_ch095](../../../../final_chapters/arc_7/arc07_ch095_final.md) | yes | 3 | 0 | pass | batch-17 |
| [arc07_ch096](../../../../final_chapters/arc_7/arc07_ch096_final.md) | yes | 2 | 0 | pass | batch-17 |
| [arc07_ch097](../../../../final_chapters/arc_7/arc07_ch097_final.md) | yes | 2 | 0 | wordless-beat ×2 | batch-18 |
| [arc07_ch098](../../../../final_chapters/arc_7/arc07_ch098_final.md) | yes | 2 | 0 | pass | batch-18 |
| [arc07_ch099](../../../../final_chapters/arc_7/arc07_ch099_final.md) | yes | 1 | 0 | pass | batch-18 |
| [arc07_ch100](../../../../final_chapters/arc_7/arc07_ch100_final.md) | yes | 3 | 0 | pass | batch-18 |
| [arc07_ch101](../../../../final_chapters/arc_7/arc07_ch101_final.md) | yes | 2 | 0 | pass | batch-18 |
| [arc07_ch102](../../../../final_chapters/arc_7/arc07_ch102_final.md) | yes | 3 | 0 | pass | batch-18 |
| [arc07_ch103](../../../../final_chapters/arc_7/arc07_ch103_final.md) | yes | 0 | 0 | pass | batch-19 |
| [arc07_ch104](../../../../final_chapters/arc_7/arc07_ch104_final.md) | yes | 1 | 0 | pass | batch-19 |
| [arc07_ch105](../../../../final_chapters/arc_7/arc07_ch105_final.md) | yes | 0 | 0 | pass | batch-19 |
| [arc07_ch106](../../../../final_chapters/arc_7/arc07_ch106_final.md) | yes | 0 | 0 | wordless-beat ×2 | batch-19 |
| [arc07_ch107](../../../../final_chapters/arc_7/arc07_ch107_final.md) | yes | 2 | 0 | pass | batch-19 |
| [arc07_ch108](../../../../final_chapters/arc_7/arc07_ch108_final.md) | yes | 2 | 0 | pass | batch-19 |
| [arc07_ch109](../../../../final_chapters/arc_7/arc07_ch109_final.md) | yes | 4 | 0 | pass | batch-20 |
| [arc07_ch110](../../../../final_chapters/arc_7/arc07_ch110_final.md) | yes | 3 | 0 | pass | batch-20 |
