# Haiku filter before Opus (2026-12-25)

**Question.** Can something cheap pick out the paragraphs worth checking, so Opus need not reread all 299 chapters of Arcs 7–10?

**Test text.** (1) The six chapters of `../2026-12-25-line-readers/`: 60 planted errors and 27 real ones (7 affecting meaning). (2) arc07_ch001–006, never used to shape the prompts: 21 real meaning problems the coordinator accepted from full Opus low and Sonnet medium reads.

| Filter | Paragraphs flagged | Planted | Real meaning, set 1 | Real meaning, set 2 |
|---|---|---|---|---|
| Scripts (length, names, negation, word alignment) | 20% of text | 17/60 | 1/7 | not run |
| Haiku 5.5 medium, two prompts, summed score ≥3 | 22% | 59/60 | 7/7 | 12/21 |
| Same, summed score ≥4 | 7–10% | 56/60 | 3/7 | 7/21 |

Haiku ran through `claude -p` with no tools, about 25 paragraphs a call, one 0–9 score per paragraph.

**Opus low on the flagged paragraphs** (about 19 per call; arc07_ch003 and ch006): 14 findings with fixes, not yet judged. They include 4 of the 11 accepted meaning problems and 6 findings neither full reader reported. Given a whole chapter in one call, Opus low returned a single finding, so calls must stay small.

**List-price cost per chapter.** Haiku twice $0.07; Opus on flagged paragraphs $0.26; Opus low on every paragraph in small calls $0.48; the earlier agent readers about $0.60 (Opus) and $0.45 (Sonnet).

**Limits.** Small sets; set 2 was judged by one coordinator from the full readers' own findings, which favours those readers. An earlier second prompt quoted a test error; its scores are excluded. Scripts here are a record: they read scratch files that are not kept.

## Full scan (2026-12-25)

`scan.py` scored 90,601 of 90,641 paragraphs in all 299 chapters: 7,298 of 7,300 calls, 78 minutes, about $19.70 at list price, roughly 50–55 points of one five-hour window. Summed scores: 436 paragraphs at 8 or more, 1,274 at 6 or more, 2,777 at 5 or more, 6,462 at 4 or more.

`check.py find` (Opus low, 19 paragraphs a call from mixed chapters) read the 436 at 8 or more and proposed 66 fixes, counting 3 from a trial. `check.py judge` rejected 4. The coordinator read the rest in context and dropped 4 more: three would have broken arc07_ch024's use of "she" for the disguised Subaru, and one reversed a correct line (arc08_ch059 139). 58 were applied in run `R-20261225-haiku-scan-1`. The judge sees only one line either side, so its approvals still need a contextual read.

### Lower scores (2026-12-25, same evening)

| Summed score | Paragraphs | Fixes proposed | Judge rejected | Dropped on contextual read | Applied |
|---|---|---|---|---|---|
| 8 or more | 436 | 66 | 4 | 4 | 58 |
| 6–7 | 838 | 164 | 5 | 1 | 158 |
| 5 | 1,503 | 222 | 11 | 0 | 211 |
| 4 | 3,685 | 398 | 33 | 4 | 361 |

The proposal rate stayed between 11% and 20% of the paragraphs read and did not collapse at the bottom, so the score orders suspicion only loosely. About half of the lower-score fixes are awkward or misleading English; the rest are wrong meaning, wrong actor, additions or omissions. Paragraphs scoring 0–3 were not read by Opus. Additions cluster in arc07 ch. 8, 17–18, 20, 22–24, 39 and 41, whose original drafts invented props, positions and gestures.

The contextual read dropped a fix that would have destroyed the *yuujin* misunderstanding in arc07_ch085, one that would have broken the list in arc07_ch107 515, one that changed who is speaking about what in arc08_ch022 261, and one against arc07_ch023's pronoun pattern: “she” while Subaru is performing as Natsumi, “he” in his private thoughts. Thirteen further paragraphs were moved from *attribute* to the settled *affinity* (属性). Runs: `R-20261225-haiku-scan-2` to `-4`.

The 98 unapplied findings from the stopped Opus and Sonnet full read of arc07 ch. 1–6 were judged the same way in run `R-20261225-haiku-scan-5`; 75 were applied. Most of them had scored below 4, which matches the earlier recall test (7 of 21 real meaning problems in fresh chapters at score 4 or more). The scan is a filter, not proof that a chapter is clean.

**Measured miss rate.** In arc07 ch. 1–6, which had both the scan and the direct read, 92 fixes were applied in the end. The scan route found 17 of them (9 of 33 accuracy problems); the direct read found the other 75, of which 24 had a summed score of 3 and 44 had 2 or less. The scan's yield in those chapters (2.8 fixes each) is close to the average over all 299 (2.7), so other chapters probably still hold on the order of 12 small fixes each, about 4 of them accuracy problems. That is an extrapolation from six chapters.
