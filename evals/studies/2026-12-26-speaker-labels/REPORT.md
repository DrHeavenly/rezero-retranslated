# Speaker labels: two Haiku passes, Opus settles (2026-12-26)

**Question.** Can Haiku label who speaks each line for Dialogue Attribution, so that Opus only has to settle the lines where two Haiku passes differ?

**Text.** Six chapters chosen to be hard, 891 dialogue lines: arc07_ch023 (disguises, false names), arc07_ch076, arc08_ch055, arc09_ch017 (a withheld speaker), arc10_ch021 (long untagged exchanges), arc10_ch028. Each call got a whole chapter in English, the Japanese of every dialogue line, and the last 12 paragraphs of the chapter before (`prompt.txt`).

| | Wrong speaker | List price, six chapters |
|---|---|---|
| Haiku 5.5 medium, pass A | 7 of 891 | $0.08 |
| Haiku 5.5 medium, pass B | 7 of 891 | $0.04 |
| Opus 5.6 low, whole chapters | none found | $1.54 |
| Two Haiku passes, Opus low settling the differences (`settle.py`) | none found | $0.12 + $0.40 |

- No line was missing from any run.
- The Haiku passes differed on 66 lines (7%). All 14 wrong labels were among them, and Opus corrected all 14 from excerpts. In one case (arc07_ch023 D16, Holly) neither Haiku pass had the right name. Many of the other differences were two names for one person (Guard / Gate guard) or `???` on a silent beat.
- All three label sets agreed on 808 lines. The coordinator read 455 of those in context and found no wrong speaker. With that sample, up to about 0.7% wrong would still be possible.

**Weakness: names given a moment early.** When a voice speaks before the narration says whose it is, the labels often name the speaker at once. Both Haiku passes did so on arc07_ch023 D5, arc10_ch021 D65 and arc10_ch028 D75, where Opus gave `???`; Opus does it too in other places (arc07_ch023 D167 and D251, arc09_ch017 D66). Agreement between passes does not catch this. The prompt needed a stricter rule for it (next paragraph). No label revealed a hidden identity after settling; pass A alone named the withheld speaker at the start of arc09_ch017.

**Stricter rule, tested the same day.** The prompts now say to use only names the narration has given by that line, and `???` for a voice heard before it is identified; Opus also settles every line whose speaker has not spoken in the last 12 lines of the scene. On the same six chapters the early names listed above became `???` (30 `???` in 891 lines) and no changed line had a wrong speaker. List price $0.98.

**Arc 7 run (`tools/label_speakers.py`, `tools/label_speakers_prompts.md`).** 116 chapters, 15,120 lines; the passes differed on 695, Opus settled 2,438, and 791 are `???` after corrections. About $14 at list price and roughly 20-24 points of one five-hour window, including the coordinator's reading.

- `audit.py arc07` lists labels whose name has not yet appeared in the chapter or the end of the one before: 151 lines, mostly characters already in the scene. The coordinator checked the doubtful ones in context. The one real run of early names was arc07_ch010, which called the masked man Abel for 15 lines before he gives that name. That, seven self-introductions, the other voices heard before they are identified, and two lines where `Masked man` meant someone else were corrected: 39 labels, recorded in `fix_arc07.py`.
- Random sample: 16 windows of 12 lines (about 190 lines), no wrong speaker found. With that sample, up to about 1.6% wrong would still be possible.
- Every chapter has one label per dialogue line.

**Recheck step added (2026-12-27).** The Arc 7 result above was too good: when both Haiku passes make the same mistake, nothing sends the line to Opus, and a clean sample of 190 lines cannot show errors this rare. `tools/label_voices.py` flags two signs of a wrong label: one speaker on two quotes in a row with no narration between, and a pronoun, dialect or manner that speaker rarely uses. `label_speakers.py <arc> --recheck` has Opus low reread the exchange around each flag. A later run reads only lines newly flagged.

- Arcs 7 and 8 (22,406 lines): 317 lines flagged, 133 labels changed (roughly 1 in 170), $5.87 at list price. The coordinator read nearly all the changes in context and agreed with those. Typical faults: Abel and Serina swapped (arc07_ch099), Anastasia's lines given to Serina (arc08_ch026), a silent beat given to the wrong person.
- The second run changed 2 labels, so more runs are not worth it. A wrong run can go on past the excerpt; read a few lines beyond any long one.
- Arc 8: 73 chapters, 7,286 lines. `audit.py` led to 40 more corrections, nearly all early names (`fix_arc08.py`). Random sample after that: 18 windows, about 210 lines, no wrong speaker; up to about 1.4% wrong would still be possible, and errors that leave neither sign are not caught.
- Paragraphs of narration that open with a quoted word get `Narration`, which `dialogue_speaker_map.py write` stores as null, so the site shows no label.
- `changes.py arc08` prints the recheck's changes in context; `sample.py arc08 9 1` prints random windows.

**Arc 9, Arc 10 and the IF routes (2026-12-27).** Same method. Every file has one label per dialogue line.

| | Files | Lines | Passes differed | Opus settled | Flagged at recheck | Changed at recheck | Corrected by hand | `???` |
|---|---|---|---|---|---|---|---|---|
| Arc 9 | 59 | 5,899 | 393 | 1,292 | 69 | 34 | 72 | 368 |
| Arc 10 | 50 | 6,593 | 325 | 1,218 | 90 | 46 | 23 | 241 |
| IF routes | 9 | 3,624 | 355 | 751 | 36 | 23 | 55 | 264 |

- List price: rechecks $1.97 (Arc 9), $1.83 (Arc 10), $1.02 (IF routes); drafting the IF routes $3.68.
- The coordinator read all the recheck's changes in context and agreed with them. A second recheck changed 0, 0 and 1.
- Hand corrections (`fix_arc09.py`, `fix_arc10.py`, `fix_if.py`) are nearly all names used before the narration gives them. In `if_sasageru` and `if_greed` that was a whole opening scene.
- Random samples: about 215 lines each in Arcs 9 and 10, no wrong speaker; up to about 1.4% wrong would still be possible. About 330 lines across the IF routes, every route covered, no wrong speaker; not a strict random sample, since `if_azamuku` (most differences) was read more heavily and windows were added for routes the first draws missed.
- **Two wrong speakers found outside the samples**, both in `if_pride` D222-226, a montage of voices with no narration between: D224 is Blue and D225 the gray-haired merchant. Opus had settled both, so settling is not free of errors. `crowd.py <prefix>` prints every run of quotes with four or more speakers and no narration between. The coordinator read all 135 (Arc 7: 22, Arc 8: 30, Arc 9: 22, Arc 10: 56, IF routes: 5) and found no others. In arc08_ch071 two `???` became Spica and Tanza, since the voices around them are named.
- **Published 2026-12-27**, once the owner agreed: 38,522 labels in 307 maps in `dialogue_speakers/` (12 are `Narration`, stored as null). arc08_ch007 has no dialogue, so no map. Every label renders in the built site.

**Full run, first estimate (too low).** At the same rate, 34,900 lines cost about $21 at list price. The 2026-12-25 scan cost $19.70 and used 50–55 points of one five-hour window, so expect about half a session. Whole-chapter Opus would cost about $60.

**Limits.** One coordinator (Opus) judged the disputed lines, and the settling model is also Opus. Labels are in the git-ignored `translations/work/speaker-labels/`; the published copies are in `dialogue_speakers/`.

**Rerun.** Set `EMPTY` to an empty directory, then `label.py`, `compare.py [chapter]`, `settle.py`; `read.py <chapter> <from>-<to>` prints labels in context. For the full run, use `audit.py <arc>` and `context.py <chapter>:<from>-<to>`.
