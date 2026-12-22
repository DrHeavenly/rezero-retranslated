# Arc 9 new-model translation comparison

December 22, 2026. Four new configurations against the standard, GPT-6.2 Sol high, on three complete chapters (Arc 9 Chapters 7, 28 and 47), judged blind by GPT-6.3 Astra medium, Opus 5.6 medium and GPT-6.2 Sol high.

## Result

**GPT-6.3 Astra low produced better first drafts than GPT-6.2 Sol high.** It led by 0.16 in round 1 and 0.31 in round 2, and ranked above Sol in 16 of 18 judgments. Opus, the only judge that shares a model with neither, preferred Astra all six times. No other model beat Sol.

| Writer | Round 1 | Round 2 | Mean | Ranked above Sol | Fidelity (R2) | English (R2) |
|---|---:|---:|---:|---:|---:|---:|
| GPT-6.3 Astra low | 9.04 | 9.17 | **9.10** | 16 of 18 | 9.08 | 9.16 |
| GPT-6.2 Sol high | 8.88 | 8.86 | **8.87** | n/a | 8.66 | 9.14 |
| Opus 5.6 low | 8.79 | 8.83 | **8.81** | 9 of 18 | 8.87 | 8.21 |
| Sonnet 5.6 medium | 8.55 | 8.61 | **8.58** | 4 of 18 | 8.68 | 7.79 |
| Gemini Helium high | n/a | 8.40 | **8.40** | 1 of 9 | 8.18 | 8.38 |

- **Astra** matched Sol's English and was more faithful. Its recurring weakness is dropped forms of address, such as Petra's 姉様.
- **Opus** is close to Sol overall. It is more faithful but stiffer. The verdict depends on the judge: Opus put it 0.19 ahead of Sol, Astra 0.27 behind and Sol 0.09 behind.
- **Sonnet** is accurate but literal, with the weakest English of the five.
- **Helium** reads more smoothly than Sonnet and has the most meaning errors, including wrong referents. Its gap to Sonnet is only 0.06 to 0.07 for the Astra and Sol judges, and 0.49 for Opus, which shares a vendor with Sonnet.

## Method

Prompts and chapters are byte-identical to the [November 20 study](../2026-11-20-arc09-five-models/REPORT.md), whose Sol drafts were reused by hash. Each new draft came from one fresh agent session with no glossary or review. Round 1 judged four drafts per chapter. Helium was requested after round 1 was scored, so round 2 re-judged the same drafts with Helium added, using new shuffles and nine new sessions. See the [protocol and amendment](PROTOCOL.md).

All 12 new drafts match the source's paragraph count. Session records show every writer read only its own prompt and every judge ran at the requested model and effort. All judge quotations matched their texts exactly.

## Limits

- Three chapters and one draft per model per chapter. Round 2 repeats the judging, not the writing.
- This measures raw drafting without the glossary, references and reviewer used in production. It says nothing about these models as reviewers.
- Three writers share a model with a judge. Scores are not comparable in absolute terms with the November rounds.

## Evidence

[Checked claims](VERIFICATION.md) · round 1 [results](results.json) and [scores](scores.csv) · round 2 [results](five-way/results.json) and [scores](five-way/scores.csv) · [chart](comparison.html) · [tooling](round.py). Assessments are in each round's `chNNN/council/slot-N/assessment.md` (slot 1 Astra, 2 Opus, 3 Sol).
