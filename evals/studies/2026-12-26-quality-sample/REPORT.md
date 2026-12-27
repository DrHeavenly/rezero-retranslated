# Random-sample quality measurement, Arcs 7–10 (2026-12-26)

**Question.** After the final pass and the Haiku scan fixes, how much is still wrong in the published text, and how serious is it?

**Method.** 100 random passages of 20 consecutive paragraphs (2,000 of 90,342), 20 each from Arc 7 ch. 1–40, the rest of Arc 7, Arc 8, Arc 9 and Arc 10. Opus 5.6 low and Sonnet 5.6 medium read every passage separately against the Japanese. Opus low graded each finding: 3 = a reader gets the wrong idea; 2 = small inaccuracy; 1 = accurate but clumsy; 0 = no problem. The coordinator read all graded findings. Percentages are weighted by stratum size; intervals are 95%, bootstrapped over passages.

| Grade | Found | Share of paragraphs | Projected, all four arcs |
|---|---|---|---|
| 3 | 0 | 0 (rule of three: below about 0.15%) | 0, plausibly up to about 135 |
| 2 | 25 | 1.2% (0.8–1.7) | about 1,100 |
| 1 | 104 | 5.3% (4.4–6.3) | about 4,800 |

Share at grade 2, by stratum: Arc 7 ch. 1–40 0.75%, rest of Arc 7 1.0%, Arcs 8, 9 and 10 1.5% each. The early Arc 7 chapters are not measurably worse than the rest any more.

**Control.** 43 known errors planted in 32 passages of the same size, same prompts: Opus caught 43, Sonnet 42. The grader gave a 3 to 23 of the 30 planted meaning and actor errors and a 2 to the other 7, so it does use the top grade.

**Limits.** Planted errors are easier to see than natural ones. The two readers agreed on only 25 of the 129 real findings (5 of the 25 at grade 2), so capture–recapture suggests roughly 1.7 times as many small inaccuracies and clumsy lines as were found. arc09_ch048 204 (who spins, Clind or the Dragon) is a borderline 3. Graders and readers come from one model family; no human reader of Japanese took part. `sample.py` records the run; the findings and fixes are in `judge.jsonl`.

## Applied (2026-12-26)

All 129 confirmed findings, plus 14 from the control passages that were not planted, were read in context and applied (run `R-20261226-quality-sample`, 143 paragraphs). The coordinator changed five fixes, for example to keep Todd's “pal” and the term *lookout*.

`tools/settled_terms.py` now checks 145 names and terms in every published paragraph and runs with the tests. Building it turned up 74 paragraphs with a variant form, nearly all of them capitalization (*demon city*, *City Hall*, *Great Fortress*) or *sand sea*; they were corrected in run `R-20261226-settled-terms`. The 508 paragraphs that leave a term out are recorded as exceptions. The ones for terms were read; the ones for characters' names were screened by script for a different name in the English, and the 40 or so it raised were read. No swapped name was found. arc07_ch029 35 keeps “the Empire” although the Japanese has 帝都, because the lines around it are about the Empire as a whole.

## Idea on record: a full reread (not planned)

Read all 299 chapters of Arcs 7–10 directly against the Japanese and fix what is found. Expected cost: about six five-hour Claude sessions. Expected gain: mostly the remaining clumsy lines (about 5% of paragraphs) and small inaccuracies (about 1%, perhaps nearly double); the sample found no serious errors. The owner chose on 2026-12-27 to keep this as an idea only; start it only if they ask.
