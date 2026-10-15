# Arc 7 repairs — October 15, 2026

Applied the approved corrections to **104 chapter files**; **12 files remain byte-for-byte unchanged**. All 116 files pass mechanical checks against their immutable Japanese sources. The original saved versions of every changed file are backed up and hash-verified.

The repair set addresses all **245 approved audit groups**, including source-supported omissions and identity errors, paragraph/scene-break alignment, typos, grammar, wordless beats, and shared names/terms. The five suggestions previously judged optional or inconclusive remain unchanged.

## Style and source accuracy

Word-sequence comparison retains **98.79%** of the original wording across Arc 7. The total changes from 783,027 to 786,149 English words. Most edits are local; Chapters 23–25 account for the largest restorations and removals of unsupported details. Existing diction, contractions, humor and character voices were retained where accurate.

Complete source comparisons were performed for the 13 chapters with structural defects: 6, 8, 9, 12, 18, 20–25, 44 and 45. Chapters 23–25 then received independent complete source comparison. Independent reviewers also checked all 486 nontrivial change chunks across 78 further chapter scopes; simple shared spelling/rank substitutions were checked centrally. Reviewers supplied notes and exact patch proposals; the coordinator judged and applied the edits.

Further necessary source corrections discovered during those comparisons are included in the patch and verification records. The full-arc review remains the focused audit described in the original report; these records preserve the actual scope of each source comparison.

## Final judgments that refine the audit

- **Chapter 23 scene break:** the post-performance break is supported by the Japanese. The extra break was at the gate scene; the repair preserves the valid break and restores the missing closing narration at the actual location.
- **Chapter 27 address:** source recheck confirms お兄様 at line 525. The repaired address is **Onii-sama**. The original audit cited ジャマル義兄さん incorrectly; the **Jamal-nii-san** choice remains scoped to that distinct form.
- **Chapter 87 identity:** the imperial brother is **Bartroy** (バルトロイ), distinct from Balleroy (バルロイ). The settled spelling is recorded in the Arc 7 glossary.
- **Chapter 107 name device:** the narration now specifies dropping a character from the name’s original spelling, preserving the source device without falsely describing a Latin-letter deletion.
- Source-marked address changes preserve stutters and sentence capitalization. Medium’s weapons remain machetes; distinct metal-related peoples retain distinct labels.
- The B headings, Utakata’s valid Uu self-reference, source-backed repetitions and italic dragon-speech beats are preserved.

## Verification

- **116/116** final files pass heading identity, paragraph/divider sequence, wordless-beat, typography and Markdown checks.
- **116/116** Japanese source hashes match the audit baseline.
- **104** backup hashes match the original saved English; the 12 unchanged files retain their original hashes.
- All 245 approved audit groups have resolution records. Five deferred suggestions remain intact.
- **43 instrument tests pass.** The checker now recognizes B suffixes and valid italic wordless beats, while still rejecting wrong variants, missing quotes and shortened beats.
- **Reader production build passes**, including TypeScript checks and static page generation. It reports existing broad filesystem tracing warnings.
- The actual reader publication gate still recognizes **47 Arc 7 files**. The 43 changed existing exception entries were updated to the owner-authorized repaired hashes; publication eligibility is preserved.
- `git diff --check` passes.

## Provenance and backups

These manually saved chapters lacked original writer receipts. The explicit saved-repair path in `tools/translation.py accept --replace --saved-repair` records the actual authorization, baseline/output/source/reference hashes and repair findings, preserving their saved-file acceptance status. Production acceptance receipts were not created. Existing production receipt controls remain enforced.

Originals are under `archive/superseded/<chapter>-repair-20261015/`. Each repair run retains its immutable draft, repaired candidate, exact diff, scoped references, mechanical checks and applied-repair record.

## Records

- [All exact final diffs](changes.diff)
- [Applied repairs, hashes and backup paths](applied.json)
- [Approved audit finding resolutions](finding-resolution.json)
- [Final validation](final-validation.json)
- [Word retention measurement](retention.json)
- [Source patch proposals](patches/)
- [Independent follow-up judgments](approved-verification-patches.json)
- [Detailed candidate edit log](applied-candidate-edits.json)
- [Original focused audit](../2026-10-15-arc07-review/REPORT.md)

## File results

| Chapter | Result | Source / English body units | Original backup |
| --- | --- | ---: | --- |
| [arc07_ch001](../../../../final_chapters/arc_7/arc07_ch001_final.md) | repaired | 488 / 488 | [arc07_ch001](../../../../archive/superseded/arc07_ch001-repair-20261015/arc07_ch001_final.md) |
| [arc07_ch002](../../../../final_chapters/arc_7/arc07_ch002_final.md) | unchanged | 356 / 356 | unchanged |
| [arc07_ch003](../../../../final_chapters/arc_7/arc07_ch003_final.md) | unchanged | 272 / 272 | unchanged |
| [arc07_ch004](../../../../final_chapters/arc_7/arc07_ch004_final.md) | repaired | 289 / 289 | [arc07_ch004](../../../../archive/superseded/arc07_ch004-repair-20261015/arc07_ch004_final.md) |
| [arc07_ch005](../../../../final_chapters/arc_7/arc07_ch005_final.md) | unchanged | 331 / 331 | unchanged |
| [arc07_ch006](../../../../final_chapters/arc_7/arc07_ch006_final.md) | repaired | 360 / 360 | [arc07_ch006](../../../../archive/superseded/arc07_ch006-repair-20261015/arc07_ch006_final.md) |
| [arc07_ch007](../../../../final_chapters/arc_7/arc07_ch007_final.md) | repaired | 338 / 338 | [arc07_ch007](../../../../archive/superseded/arc07_ch007-repair-20261015/arc07_ch007_final.md) |
| [arc07_ch008](../../../../final_chapters/arc_7/arc07_ch008_final.md) | repaired | 579 / 579 | [arc07_ch008](../../../../archive/superseded/arc07_ch008-repair-20261015/arc07_ch008_final.md) |
| [arc07_ch009](../../../../final_chapters/arc_7/arc07_ch009_final.md) | repaired | 450 / 450 | [arc07_ch009](../../../../archive/superseded/arc07_ch009-repair-20261015/arc07_ch009_final.md) |
| [arc07_ch010](../../../../final_chapters/arc_7/arc07_ch010_final.md) | repaired | 338 / 338 | [arc07_ch010](../../../../archive/superseded/arc07_ch010-repair-20261015/arc07_ch010_final.md) |
| [arc07_ch011](../../../../final_chapters/arc_7/arc07_ch011_final.md) | repaired | 443 / 443 | [arc07_ch011](../../../../archive/superseded/arc07_ch011-repair-20261015/arc07_ch011_final.md) |
| [arc07_ch012](../../../../final_chapters/arc_7/arc07_ch012_final.md) | repaired | 387 / 387 | [arc07_ch012](../../../../archive/superseded/arc07_ch012-repair-20261015/arc07_ch012_final.md) |
| [arc07_ch013](../../../../final_chapters/arc_7/arc07_ch013_final.md) | repaired | 354 / 354 | [arc07_ch013](../../../../archive/superseded/arc07_ch013-repair-20261015/arc07_ch013_final.md) |
| [arc07_ch014](../../../../final_chapters/arc_7/arc07_ch014_final.md) | repaired | 304 / 304 | [arc07_ch014](../../../../archive/superseded/arc07_ch014-repair-20261015/arc07_ch014_final.md) |
| [arc07_ch015](../../../../final_chapters/arc_7/arc07_ch015_final.md) | repaired | 312 / 312 | [arc07_ch015](../../../../archive/superseded/arc07_ch015-repair-20261015/arc07_ch015_final.md) |
| [arc07_ch016](../../../../final_chapters/arc_7/arc07_ch016_final.md) | repaired | 407 / 407 | [arc07_ch016](../../../../archive/superseded/arc07_ch016-repair-20261015/arc07_ch016_final.md) |
| [arc07_ch017](../../../../final_chapters/arc_7/arc07_ch017_final.md) | repaired | 526 / 526 | [arc07_ch017](../../../../archive/superseded/arc07_ch017-repair-20261015/arc07_ch017_final.md) |
| [arc07_ch018](../../../../final_chapters/arc_7/arc07_ch018_final.md) | repaired | 531 / 531 | [arc07_ch018](../../../../archive/superseded/arc07_ch018-repair-20261015/arc07_ch018_final.md) |
| [arc07_ch019](../../../../final_chapters/arc_7/arc07_ch019_final.md) | repaired | 244 / 244 | [arc07_ch019](../../../../archive/superseded/arc07_ch019-repair-20261015/arc07_ch019_final.md) |
| [arc07_ch020](../../../../final_chapters/arc_7/arc07_ch020_final.md) | repaired | 531 / 531 | [arc07_ch020](../../../../archive/superseded/arc07_ch020-repair-20261015/arc07_ch020_final.md) |
| [arc07_ch021](../../../../final_chapters/arc_7/arc07_ch021_final.md) | repaired | 223 / 223 | [arc07_ch021](../../../../archive/superseded/arc07_ch021-repair-20261015/arc07_ch021_final.md) |
| [arc07_ch022](../../../../final_chapters/arc_7/arc07_ch022_final.md) | repaired | 307 / 307 | [arc07_ch022](../../../../archive/superseded/arc07_ch022-repair-20261015/arc07_ch022_final.md) |
| [arc07_ch023](../../../../final_chapters/arc_7/arc07_ch023_final.md) | repaired | 703 / 703 | [arc07_ch023](../../../../archive/superseded/arc07_ch023-repair-20261015/arc07_ch023_final.md) |
| [arc07_ch024](../../../../final_chapters/arc_7/arc07_ch024_final.md) | repaired | 594 / 594 | [arc07_ch024](../../../../archive/superseded/arc07_ch024-repair-20261015/arc07_ch024_final.md) |
| [arc07_ch025](../../../../final_chapters/arc_7/arc07_ch025_final.md) | repaired | 291 / 291 | [arc07_ch025](../../../../archive/superseded/arc07_ch025-repair-20261015/arc07_ch025_final.md) |
| [arc07_ch026](../../../../final_chapters/arc_7/arc07_ch026_final.md) | repaired | 317 / 317 | [arc07_ch026](../../../../archive/superseded/arc07_ch026-repair-20261015/arc07_ch026_final.md) |
| [arc07_ch027](../../../../final_chapters/arc_7/arc07_ch027_final.md) | repaired | 321 / 321 | [arc07_ch027](../../../../archive/superseded/arc07_ch027-repair-20261015/arc07_ch027_final.md) |
| [arc07_ch028](../../../../final_chapters/arc_7/arc07_ch028_final.md) | repaired | 271 / 271 | [arc07_ch028](../../../../archive/superseded/arc07_ch028-repair-20261015/arc07_ch028_final.md) |
| [arc07_ch029](../../../../final_chapters/arc_7/arc07_ch029_final.md) | repaired | 213 / 213 | [arc07_ch029](../../../../archive/superseded/arc07_ch029-repair-20261015/arc07_ch029_final.md) |
| [arc07_ch030](../../../../final_chapters/arc_7/arc07_ch030_final.md) | repaired | 265 / 265 | [arc07_ch030](../../../../archive/superseded/arc07_ch030-repair-20261015/arc07_ch030_final.md) |
| [arc07_ch031](../../../../final_chapters/arc_7/arc07_ch031_final.md) | repaired | 263 / 263 | [arc07_ch031](../../../../archive/superseded/arc07_ch031-repair-20261015/arc07_ch031_final.md) |
| [arc07_ch032](../../../../final_chapters/arc_7/arc07_ch032_final.md) | repaired | 311 / 311 | [arc07_ch032](../../../../archive/superseded/arc07_ch032-repair-20261015/arc07_ch032_final.md) |
| [arc07_ch033](../../../../final_chapters/arc_7/arc07_ch033_final.md) | repaired | 378 / 378 | [arc07_ch033](../../../../archive/superseded/arc07_ch033-repair-20261015/arc07_ch033_final.md) |
| [arc07_ch034](../../../../final_chapters/arc_7/arc07_ch034_final.md) | repaired | 467 / 467 | [arc07_ch034](../../../../archive/superseded/arc07_ch034-repair-20261015/arc07_ch034_final.md) |
| [arc07_ch035](../../../../final_chapters/arc_7/arc07_ch035_final.md) | repaired | 296 / 296 | [arc07_ch035](../../../../archive/superseded/arc07_ch035-repair-20261015/arc07_ch035_final.md) |
| [arc07_ch036](../../../../final_chapters/arc_7/arc07_ch036_final.md) | repaired | 292 / 292 | [arc07_ch036](../../../../archive/superseded/arc07_ch036-repair-20261015/arc07_ch036_final.md) |
| [arc07_ch037](../../../../final_chapters/arc_7/arc07_ch037_final.md) | repaired | 180 / 180 | [arc07_ch037](../../../../archive/superseded/arc07_ch037-repair-20261015/arc07_ch037_final.md) |
| [arc07_ch038](../../../../final_chapters/arc_7/arc07_ch038_final.md) | repaired | 364 / 364 | [arc07_ch038](../../../../archive/superseded/arc07_ch038-repair-20261015/arc07_ch038_final.md) |
| [arc07_ch039](../../../../final_chapters/arc_7/arc07_ch039_final.md) | repaired | 428 / 428 | [arc07_ch039](../../../../archive/superseded/arc07_ch039-repair-20261015/arc07_ch039_final.md) |
| [arc07_ch040](../../../../final_chapters/arc_7/arc07_ch040_final.md) | repaired | 270 / 270 | [arc07_ch040](../../../../archive/superseded/arc07_ch040-repair-20261015/arc07_ch040_final.md) |
| [arc07_ch041](../../../../final_chapters/arc_7/arc07_ch041_final.md) | repaired | 346 / 346 | [arc07_ch041](../../../../archive/superseded/arc07_ch041-repair-20261015/arc07_ch041_final.md) |
| [arc07_ch042](../../../../final_chapters/arc_7/arc07_ch042_final.md) | repaired | 277 / 277 | [arc07_ch042](../../../../archive/superseded/arc07_ch042-repair-20261015/arc07_ch042_final.md) |
| [arc07_ch043](../../../../final_chapters/arc_7/arc07_ch043_final.md) | repaired | 393 / 393 | [arc07_ch043](../../../../archive/superseded/arc07_ch043-repair-20261015/arc07_ch043_final.md) |
| [arc07_ch044](../../../../final_chapters/arc_7/arc07_ch044_final.md) | repaired | 287 / 287 | [arc07_ch044](../../../../archive/superseded/arc07_ch044-repair-20261015/arc07_ch044_final.md) |
| [arc07_ch045](../../../../final_chapters/arc_7/arc07_ch045_final.md) | repaired | 337 / 337 | [arc07_ch045](../../../../archive/superseded/arc07_ch045-repair-20261015/arc07_ch045_final.md) |
| [arc07_ch046](../../../../final_chapters/arc_7/arc07_ch046_final.md) | repaired | 244 / 244 | [arc07_ch046](../../../../archive/superseded/arc07_ch046-repair-20261015/arc07_ch046_final.md) |
| [arc07_ch047](../../../../final_chapters/arc_7/arc07_ch047_final.md) | unchanged | 312 / 312 | unchanged |
| [arc07_ch048](../../../../final_chapters/arc_7/arc07_ch048_final.md) | repaired | 329 / 329 | [arc07_ch048](../../../../archive/superseded/arc07_ch048-repair-20261015/arc07_ch048_final.md) |
| [arc07_ch049](../../../../final_chapters/arc_7/arc07_ch049_final.md) | repaired | 353 / 353 | [arc07_ch049](../../../../archive/superseded/arc07_ch049-repair-20261015/arc07_ch049_final.md) |
| [arc07_ch050](../../../../final_chapters/arc_7/arc07_ch050_final.md) | repaired | 363 / 363 | [arc07_ch050](../../../../archive/superseded/arc07_ch050-repair-20261015/arc07_ch050_final.md) |
| [arc07_ch051](../../../../final_chapters/arc_7/arc07_ch051_final.md) | repaired | 257 / 257 | [arc07_ch051](../../../../archive/superseded/arc07_ch051-repair-20261015/arc07_ch051_final.md) |
| [arc07_ch052](../../../../final_chapters/arc_7/arc07_ch052_final.md) | unchanged | 295 / 295 | unchanged |
| [arc07_ch053](../../../../final_chapters/arc_7/arc07_ch053_final.md) | unchanged | 500 / 500 | unchanged |
| [arc07_ch054](../../../../final_chapters/arc_7/arc07_ch054_final.md) | repaired | 544 / 544 | [arc07_ch054](../../../../archive/superseded/arc07_ch054-repair-20261015/arc07_ch054_final.md) |
| [arc07_ch054b](../../../../final_chapters/arc_7/arc07_ch054b_final.md) | unchanged | 279 / 279 | unchanged |
| [arc07_ch055](../../../../final_chapters/arc_7/arc07_ch055_final.md) | repaired | 405 / 405 | [arc07_ch055](../../../../archive/superseded/arc07_ch055-repair-20261015/arc07_ch055_final.md) |
| [arc07_ch055b](../../../../final_chapters/arc_7/arc07_ch055b_final.md) | repaired | 363 / 363 | [arc07_ch055b](../../../../archive/superseded/arc07_ch055b-repair-20261015/arc07_ch055b_final.md) |
| [arc07_ch056](../../../../final_chapters/arc_7/arc07_ch056_final.md) | repaired | 227 / 227 | [arc07_ch056](../../../../archive/superseded/arc07_ch056-repair-20261015/arc07_ch056_final.md) |
| [arc07_ch056b](../../../../final_chapters/arc_7/arc07_ch056b_final.md) | repaired | 507 / 507 | [arc07_ch056b](../../../../archive/superseded/arc07_ch056b-repair-20261015/arc07_ch056b_final.md) |
| [arc07_ch057](../../../../final_chapters/arc_7/arc07_ch057_final.md) | repaired | 299 / 299 | [arc07_ch057](../../../../archive/superseded/arc07_ch057-repair-20261015/arc07_ch057_final.md) |
| [arc07_ch057b](../../../../final_chapters/arc_7/arc07_ch057b_final.md) | unchanged | 327 / 327 | unchanged |
| [arc07_ch058](../../../../final_chapters/arc_7/arc07_ch058_final.md) | repaired | 366 / 366 | [arc07_ch058](../../../../archive/superseded/arc07_ch058-repair-20261015/arc07_ch058_final.md) |
| [arc07_ch058b](../../../../final_chapters/arc_7/arc07_ch058b_final.md) | repaired | 295 / 295 | [arc07_ch058b](../../../../archive/superseded/arc07_ch058b-repair-20261015/arc07_ch058b_final.md) |
| [arc07_ch059](../../../../final_chapters/arc_7/arc07_ch059_final.md) | repaired | 483 / 483 | [arc07_ch059](../../../../archive/superseded/arc07_ch059-repair-20261015/arc07_ch059_final.md) |
| [arc07_ch059b](../../../../final_chapters/arc_7/arc07_ch059b_final.md) | repaired | 500 / 500 | [arc07_ch059b](../../../../archive/superseded/arc07_ch059b-repair-20261015/arc07_ch059b_final.md) |
| [arc07_ch060](../../../../final_chapters/arc_7/arc07_ch060_final.md) | repaired | 389 / 389 | [arc07_ch060](../../../../archive/superseded/arc07_ch060-repair-20261015/arc07_ch060_final.md) |
| [arc07_ch061](../../../../final_chapters/arc_7/arc07_ch061_final.md) | repaired | 374 / 374 | [arc07_ch061](../../../../archive/superseded/arc07_ch061-repair-20261015/arc07_ch061_final.md) |
| [arc07_ch062](../../../../final_chapters/arc_7/arc07_ch062_final.md) | repaired | 208 / 208 | [arc07_ch062](../../../../archive/superseded/arc07_ch062-repair-20261015/arc07_ch062_final.md) |
| [arc07_ch063](../../../../final_chapters/arc_7/arc07_ch063_final.md) | repaired | 431 / 431 | [arc07_ch063](../../../../archive/superseded/arc07_ch063-repair-20261015/arc07_ch063_final.md) |
| [arc07_ch064](../../../../final_chapters/arc_7/arc07_ch064_final.md) | repaired | 388 / 388 | [arc07_ch064](../../../../archive/superseded/arc07_ch064-repair-20261015/arc07_ch064_final.md) |
| [arc07_ch065](../../../../final_chapters/arc_7/arc07_ch065_final.md) | repaired | 311 / 311 | [arc07_ch065](../../../../archive/superseded/arc07_ch065-repair-20261015/arc07_ch065_final.md) |
| [arc07_ch066](../../../../final_chapters/arc_7/arc07_ch066_final.md) | unchanged | 376 / 376 | unchanged |
| [arc07_ch067](../../../../final_chapters/arc_7/arc07_ch067_final.md) | unchanged | 233 / 233 | unchanged |
| [arc07_ch068](../../../../final_chapters/arc_7/arc07_ch068_final.md) | repaired | 354 / 354 | [arc07_ch068](../../../../archive/superseded/arc07_ch068-repair-20261015/arc07_ch068_final.md) |
| [arc07_ch069](../../../../final_chapters/arc_7/arc07_ch069_final.md) | repaired | 439 / 439 | [arc07_ch069](../../../../archive/superseded/arc07_ch069-repair-20261015/arc07_ch069_final.md) |
| [arc07_ch070](../../../../final_chapters/arc_7/arc07_ch070_final.md) | repaired | 346 / 346 | [arc07_ch070](../../../../archive/superseded/arc07_ch070-repair-20261015/arc07_ch070_final.md) |
| [arc07_ch071](../../../../final_chapters/arc_7/arc07_ch071_final.md) | repaired | 333 / 333 | [arc07_ch071](../../../../archive/superseded/arc07_ch071-repair-20261015/arc07_ch071_final.md) |
| [arc07_ch072](../../../../final_chapters/arc_7/arc07_ch072_final.md) | repaired | 445 / 445 | [arc07_ch072](../../../../archive/superseded/arc07_ch072-repair-20261015/arc07_ch072_final.md) |
| [arc07_ch073](../../../../final_chapters/arc_7/arc07_ch073_final.md) | unchanged | 306 / 306 | unchanged |
| [arc07_ch074](../../../../final_chapters/arc_7/arc07_ch074_final.md) | repaired | 337 / 337 | [arc07_ch074](../../../../archive/superseded/arc07_ch074-repair-20261015/arc07_ch074_final.md) |
| [arc07_ch075](../../../../final_chapters/arc_7/arc07_ch075_final.md) | repaired | 713 / 713 | [arc07_ch075](../../../../archive/superseded/arc07_ch075-repair-20261015/arc07_ch075_final.md) |
| [arc07_ch076](../../../../final_chapters/arc_7/arc07_ch076_final.md) | repaired | 280 / 280 | [arc07_ch076](../../../../archive/superseded/arc07_ch076-repair-20261015/arc07_ch076_final.md) |
| [arc07_ch077](../../../../final_chapters/arc_7/arc07_ch077_final.md) | repaired | 341 / 341 | [arc07_ch077](../../../../archive/superseded/arc07_ch077-repair-20261015/arc07_ch077_final.md) |
| [arc07_ch078](../../../../final_chapters/arc_7/arc07_ch078_final.md) | repaired | 439 / 439 | [arc07_ch078](../../../../archive/superseded/arc07_ch078-repair-20261015/arc07_ch078_final.md) |
| [arc07_ch079](../../../../final_chapters/arc_7/arc07_ch079_final.md) | repaired | 252 / 252 | [arc07_ch079](../../../../archive/superseded/arc07_ch079-repair-20261015/arc07_ch079_final.md) |
| [arc07_ch080](../../../../final_chapters/arc_7/arc07_ch080_final.md) | repaired | 259 / 259 | [arc07_ch080](../../../../archive/superseded/arc07_ch080-repair-20261015/arc07_ch080_final.md) |
| [arc07_ch081](../../../../final_chapters/arc_7/arc07_ch081_final.md) | repaired | 232 / 232 | [arc07_ch081](../../../../archive/superseded/arc07_ch081-repair-20261015/arc07_ch081_final.md) |
| [arc07_ch082](../../../../final_chapters/arc_7/arc07_ch082_final.md) | repaired | 198 / 198 | [arc07_ch082](../../../../archive/superseded/arc07_ch082-repair-20261015/arc07_ch082_final.md) |
| [arc07_ch083](../../../../final_chapters/arc_7/arc07_ch083_final.md) | repaired | 220 / 220 | [arc07_ch083](../../../../archive/superseded/arc07_ch083-repair-20261015/arc07_ch083_final.md) |
| [arc07_ch084](../../../../final_chapters/arc_7/arc07_ch084_final.md) | repaired | 252 / 252 | [arc07_ch084](../../../../archive/superseded/arc07_ch084-repair-20261015/arc07_ch084_final.md) |
| [arc07_ch085](../../../../final_chapters/arc_7/arc07_ch085_final.md) | repaired | 330 / 330 | [arc07_ch085](../../../../archive/superseded/arc07_ch085-repair-20261015/arc07_ch085_final.md) |
| [arc07_ch086](../../../../final_chapters/arc_7/arc07_ch086_final.md) | repaired | 222 / 222 | [arc07_ch086](../../../../archive/superseded/arc07_ch086-repair-20261015/arc07_ch086_final.md) |
| [arc07_ch087](../../../../final_chapters/arc_7/arc07_ch087_final.md) | repaired | 296 / 296 | [arc07_ch087](../../../../archive/superseded/arc07_ch087-repair-20261015/arc07_ch087_final.md) |
| [arc07_ch088](../../../../final_chapters/arc_7/arc07_ch088_final.md) | repaired | 345 / 345 | [arc07_ch088](../../../../archive/superseded/arc07_ch088-repair-20261015/arc07_ch088_final.md) |
| [arc07_ch089](../../../../final_chapters/arc_7/arc07_ch089_final.md) | repaired | 263 / 263 | [arc07_ch089](../../../../archive/superseded/arc07_ch089-repair-20261015/arc07_ch089_final.md) |
| [arc07_ch090](../../../../final_chapters/arc_7/arc07_ch090_final.md) | repaired | 222 / 222 | [arc07_ch090](../../../../archive/superseded/arc07_ch090-repair-20261015/arc07_ch090_final.md) |
| [arc07_ch091](../../../../final_chapters/arc_7/arc07_ch091_final.md) | repaired | 146 / 146 | [arc07_ch091](../../../../archive/superseded/arc07_ch091-repair-20261015/arc07_ch091_final.md) |
| [arc07_ch092](../../../../final_chapters/arc_7/arc07_ch092_final.md) | repaired | 307 / 307 | [arc07_ch092](../../../../archive/superseded/arc07_ch092-repair-20261015/arc07_ch092_final.md) |
| [arc07_ch093](../../../../final_chapters/arc_7/arc07_ch093_final.md) | unchanged | 209 / 209 | unchanged |
| [arc07_ch094](../../../../final_chapters/arc_7/arc07_ch094_final.md) | repaired | 343 / 343 | [arc07_ch094](../../../../archive/superseded/arc07_ch094-repair-20261015/arc07_ch094_final.md) |
| [arc07_ch095](../../../../final_chapters/arc_7/arc07_ch095_final.md) | repaired | 479 / 479 | [arc07_ch095](../../../../archive/superseded/arc07_ch095-repair-20261015/arc07_ch095_final.md) |
| [arc07_ch096](../../../../final_chapters/arc_7/arc07_ch096_final.md) | repaired | 290 / 290 | [arc07_ch096](../../../../archive/superseded/arc07_ch096-repair-20261015/arc07_ch096_final.md) |
| [arc07_ch097](../../../../final_chapters/arc_7/arc07_ch097_final.md) | repaired | 255 / 255 | [arc07_ch097](../../../../archive/superseded/arc07_ch097-repair-20261015/arc07_ch097_final.md) |
| [arc07_ch098](../../../../final_chapters/arc_7/arc07_ch098_final.md) | repaired | 222 / 222 | [arc07_ch098](../../../../archive/superseded/arc07_ch098-repair-20261015/arc07_ch098_final.md) |
| [arc07_ch099](../../../../final_chapters/arc_7/arc07_ch099_final.md) | repaired | 185 / 185 | [arc07_ch099](../../../../archive/superseded/arc07_ch099-repair-20261015/arc07_ch099_final.md) |
| [arc07_ch100](../../../../final_chapters/arc_7/arc07_ch100_final.md) | repaired | 354 / 354 | [arc07_ch100](../../../../archive/superseded/arc07_ch100-repair-20261015/arc07_ch100_final.md) |
| [arc07_ch101](../../../../final_chapters/arc_7/arc07_ch101_final.md) | repaired | 155 / 155 | [arc07_ch101](../../../../archive/superseded/arc07_ch101-repair-20261015/arc07_ch101_final.md) |
| [arc07_ch102](../../../../final_chapters/arc_7/arc07_ch102_final.md) | repaired | 250 / 250 | [arc07_ch102](../../../../archive/superseded/arc07_ch102-repair-20261015/arc07_ch102_final.md) |
| [arc07_ch103](../../../../final_chapters/arc_7/arc07_ch103_final.md) | repaired | 179 / 179 | [arc07_ch103](../../../../archive/superseded/arc07_ch103-repair-20261015/arc07_ch103_final.md) |
| [arc07_ch104](../../../../final_chapters/arc_7/arc07_ch104_final.md) | repaired | 194 / 194 | [arc07_ch104](../../../../archive/superseded/arc07_ch104-repair-20261015/arc07_ch104_final.md) |
| [arc07_ch105](../../../../final_chapters/arc_7/arc07_ch105_final.md) | repaired | 285 / 285 | [arc07_ch105](../../../../archive/superseded/arc07_ch105-repair-20261015/arc07_ch105_final.md) |
| [arc07_ch106](../../../../final_chapters/arc_7/arc07_ch106_final.md) | repaired | 308 / 308 | [arc07_ch106](../../../../archive/superseded/arc07_ch106-repair-20261015/arc07_ch106_final.md) |
| [arc07_ch107](../../../../final_chapters/arc_7/arc07_ch107_final.md) | repaired | 648 / 648 | [arc07_ch107](../../../../archive/superseded/arc07_ch107-repair-20261015/arc07_ch107_final.md) |
| [arc07_ch108](../../../../final_chapters/arc_7/arc07_ch108_final.md) | repaired | 251 / 251 | [arc07_ch108](../../../../archive/superseded/arc07_ch108-repair-20261015/arc07_ch108_final.md) |
| [arc07_ch109](../../../../final_chapters/arc_7/arc07_ch109_final.md) | repaired | 396 / 396 | [arc07_ch109](../../../../archive/superseded/arc07_ch109-repair-20261015/arc07_ch109_final.md) |
| [arc07_ch110](../../../../final_chapters/arc_7/arc07_ch110_final.md) | repaired | 627 / 627 | [arc07_ch110](../../../../archive/superseded/arc07_ch110-repair-20261015/arc07_ch110_final.md) |
