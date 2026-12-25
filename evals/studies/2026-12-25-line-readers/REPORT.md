# Line readers: Sonnet 5.6 medium against Opus 5.6 medium (2026-12-25)

**Question.** Which model should read all 299 published chapters of Arcs 7–10 against the Japanese?

**Method.** Six random chapters (seed 20261225): arc07_ch014, arc07_ch060, arc08_ch021, arc09_ch014, arc09_ch025, arc10_ch013; 1,833 paragraphs. Sixty errors were written by hand into randomly drawn paragraphs of copies (`planted.json`). One fresh reader per model and chapter used the same `BRIEF.md` and was not told about the planted errors. Their tool calls show no use of published chapters, raws, git or the key.

| | Sonnet | Opus |
|---|---|---|
| Planted errors caught | 53 of 60 | 59 of 60 |
| Meaning | 25/27 | 27/27 |
| Wrong person | 14/14 | 14/14 |
| Dropped detail | 4/9 | 8/9 |
| Awkward English | 8/8 | 8/8 |
| Added detail | 2/2 | 2/2 |
| Other findings accepted | 13 of 22 | 17 of 20 |
| Time per chapter | about 45 s | about 45 s |

The other findings were on unplanted paragraphs and were judged by the coordinator (Opus 5.6), who knew which model wrote them. Only 3 of the 27 accepted problems were found by both models. All 27 were repaired in run `R-20261225-reader-test`.

**Reading.** Opus is the better single reader, mainly on dropped details. The small overlap on real problems means one reader of either model leaves many subtle ones, so two independent readers are worth having. Planted errors are easier to notice than the real ones that remain. A few Sonnet fixes were clumsy or wrong (arc09_ch025 157 would have erased a deliberate "you"), so every fix needs a judge before it is applied.

**Limits.** Six chapters, one run per model, and planted errors written by the same model family as the readers.
