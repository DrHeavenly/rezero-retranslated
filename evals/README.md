# Translation experiments

These studies chose the models and checks used in production. The figures on the site's [How it was translated](https://rezero-retranslated.vercel.app/about/translation) page come from them.

Use `python3 tools/translation.py prepare <raw> --kind evaluation --run <id>` to create a sandbox with the same compact profiles and scoped facts. Evaluation runs cannot be accepted as production finals.

For a workflow comparison, select complete varied sources before generation, freeze profiles/inputs, use fresh writers and reviewers, blind labels, and independently verify source findings and changed paragraphs. Measure full drafting/review/repair/reference usage. Use fresh repeats; count chapters as samples and keep preferences/uncertainties separate from confirmed defects. Write up the conclusions before changing the production workflow.

The [November 14 raw-model study](studies/2026-11-14-raw-models/REPORT.md) preserves one complete Arc 8 source, five writer submissions, exact prompts, three independent blinded judgments and all scores. The leading drafts were close and the judges chose different winners. It is evidence for that chapter and run, not a full workflow benchmark or a universal ranking.

The [November 24 final-review study](studies/2026-11-24-final-review-models/REPORT.md) compares Gemini 4 Neon, GPT-6.2 Sol high and Opus 5.5 medium as final-pass reviewers on four Arcs 7–10 chapters, using planted errors and blind grading. Two follow-up rounds tested a nuance brief, a rhythm brief and a nuance checker. It chose Sol high with the v3 brief and checker for the Arcs 7–10 final pass. It is four chapters, one session per model each, so the counts show direction rather than precise rates.

The [December 22 new-model study](studies/2026-12-22-arc09-new-models/REPORT.md) compares GPT-6.3 Astra low, Opus 5.6 low, Sonnet 5.6 medium and Gemini Helium high with GPT-6.2 Sol high as raw first-draft writers on Arc 9 Chapters 7, 28 and 47. Astra low ranked above Sol in 16 of 18 blinded judgments; no other model beat it. It covers three chapters with one draft each and does not test the production workflow.

The [December 22 reviewer check](studies/2026-12-22-final-review-astra-opus/REPORT.md) tests GPT-6.3 Astra low and Opus 5.6 low as final-pass reviewers on two chapters against saved GPT-6.2 Sol high reviews. All caught the 8 planted errors; Sol fixed 39 of 42 other defects, Opus 34 (graded by its own model) and Astra 16.

The [December 23 Opus study](studies/2026-12-23-opus-diligence-effort/REPORT.md) tests two changes on the December 22 benchmarks. An "extremely diligent" instruction raised Opus 5.6 low from 45 to 58 of 59 defects fixed as a final-pass reviewer (Sol high 46; graded by Opus). Opus 5.6 high translated slightly better than low (8.94 against 8.79) and stayed behind Astra low (9.06).

Later studies in `studies/`: [line readers](studies/2026-12-25-line-readers/REPORT.md) and [the Haiku filter](studies/2026-12-25-haiku-filter/REPORT.md) (which lines to recheck), [speaker labels](studies/2026-12-26-speaker-labels/REPORT.md), the [2,000-paragraph quality sample](studies/2026-12-26-quality-sample/REPORT.md) and the [comparison with Witch Cult Translations](studies/2026-12-27-wct-comparison/REPORT.md).
