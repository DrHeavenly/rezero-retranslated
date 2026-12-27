# Side-by-side with Witch Cult Translations

2026-12-27. Two comparisons were made the same day: a large one with two judges, whose numbers are on `/about/translation`, and a small first one.

## Large comparison: 136 passages

Method: `PROTOCOL.md`. Every judgment: `judgments.jsonl` (`id` is chapter or route, then start block). Scripts: `build.py`, `judge.py`, `tally.py`, `system.txt`; they read WCT pages from a scratch folder that is not kept here.

**Both judges preferred ours in 129 of 136. Both preferred WCT in 1 (10-29:244), and they split on 6.**

| Part | Both preferred ours |
|---|---|
| Arc 7 | 23 of 24 |
| Arc 8 | 23 of 24 |
| Arc 9 | 23 of 24 |
| Arc 10 | 23 of 25 |
| Wrath, Gluttony, Greed IF | 8 of 8, 8 of 8, 7 of 7 |
| Pride, Azamuku IF | 7 of 8 each |

Passages where ours was better / level / worse:

| Quality | Claude Opus 5.6 low | GPT-6.2 Sol high |
|---|---|---|
| Fidelity | 125 / 10 / 1 | 125 / 4 / 7 |
| Completeness | 69 / 66 / 1 | 120 / 12 / 4 |
| Fluidity | 132 / 4 / 0 | 135 / 1 / 0 |
| Prose | 135 / 1 / 0 | 136 / 0 / 0 |
| Voice | 130 / 4 / 2 | 128 / 5 / 3 |
| Overall | 135 / 0 / 1 | 129 / 0 / 7 |

| Meaning errors listed | Opus: WCT | Opus: ours | Sol: WCT | Sol: ours |
|---|---|---|---|---|
| Passages with a major one | 29 | 1 | 83 | 9 |
| Major, total | 37 | 1 | 127 | 9 |
| Minor, total | 260 | 33 | 469 | 129 |

The judges' error lists were not all checked. The examples on the page were read against the Japanese.

**Departures from the protocol**
- Arcs 7, 8 and 9 gave 24 passages, not 25: Arc 7 lost chapters picked among 54–59, and the pages fetched for Arcs 8 and 9 ran out.
- One of 137 judged passages (if-greed:584) is left out because a judge found that the versions did not cover the same text.
- The Pride IF text came from this repository's history (`fad5c8d9:pride_if_raw.md`), not the Internet Archive.
- The Greed IF is WCT's 2019 version, because its 2024 page is a different text that does not line up. Some other IF pages also date from 2018–19.
- The first IF judgments were thrown out: the clean-up had left WCT's speaker tags in some passages, which gave the version away. All IF passages were judged again after the fix.
- Arc 7 under the first form, before the separate qualities were added, gave the same result: 23 of 24.

**Limits.** Both judges also worked on our text. Removing WCT's speaker names takes away something that helps its readers. Name spellings can still give a version away. No human reader of Japanese took part. Arcs 1–6 are not covered.

**Repairs after the comparison.** At the owner's request, Claude Opus 5.6 checked all 172 marks the two judges made on our text (10 major, 162 minor, some of them the same error) against the Japanese. The real ones were repaired in 110 paragraphs, and two related paragraphs were fixed along with them (if-gluttony 288, if-azamuku 780): run `wct-comparison-fixes-20261227`, 63 finals. The list, diff and earlier finals are in `archive/superseded/wct-comparison-fixes-20261227/`. **Every result above was measured before these repairs**, and the passages were not judged again.

Marks not acted on were wrong or matters of taste. Two of the major ones were wrong:
- if-pride 261, "the opposite end of the slums": Subaru starts from an abandoned house in the slums, and the Loot House is at the other side of them.
- 8-19 205, "And you are?": Subaru's next line answers the question with "My name is…".

Others include "secret passage" for 抜け道 (7-20), which later chapters confirm, and the missing marks around *Aldebaran* (9-30), which the comparison's clean-up had removed.

## First comparison: 13 passages

Thirteen passages of five paragraphs (65 in all), one from each of 13 randomly chosen chapters in Arcs 7–10. Our final and the WCT text (as hosted on witchcult.cc) were each checked against the Japanese.

**Result: ours was better in 12 of 13, and one was about even.** WCT had a clear meaning error in 6 passages; ours had none, only two small liberties.

| Chapter (start block, from 0) | Better | Why |
|---|---|---|
| 7-109 (209) | Ours | WCT has Goz pound the carpet; he presses his fists into it. Stiffer English |
| 7-97 (156) | Ours | WCT drops Tanza's hard-to-read emotions; dangling "Feeling relieved, Subaru's shoulders jumped" |
| 7-16 (130) | Ours | WCT misreads "you who are travelling to the future" as "In the future, travelers like you". Ours drops "with that impression in mind" |
| 7-9 (131) | Ours | Same meaning; WCT is stiff |
| 8-48 (138) | Ours | WCT has "sumptuous" for "admirable", and the heels cut by the hooks instead of along with them |
| 8-16 (24) | Ours | WCT gives the soldiers' fighting spirit to the Emperor |
| 8-29 (4) | Ours | Same meaning; WCT is stiff |
| 9-51 (188) | Ours | WCT has "not just for the neck"; the Japanese is "not the neck" |
| 9-18 (276) | Ours | Same meaning; WCT is stiff. Ours adds "ex-" to "thugs" |
| 9-27 (104) | Ours | WCT has "a lovely woman" for "the woman he loved" |
| 10-17 (29) | Ours | Same meaning; WCT is stiff |
| 10-7 (229) | Ours | WCT misreads "want to be friends too?" as "are you also satisfied?", and the reply that follows |
| 10-16 (93) | Even | Both accurate and readable |

Limits: small sample, superseded by the large comparison. One judge, an AI from the same family that made our translation. Labels were hidden, but WCT's `Name: [speech]` format gives it away, so this was not truly blind. No human reader of Japanese has checked it. It says nothing about Arcs 1–6. Most of the sampled Arc 7–9 WCT chapters are credited as machine translated, then proofread and checked.
