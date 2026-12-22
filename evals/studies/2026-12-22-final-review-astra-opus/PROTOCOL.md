# Minimal final-reviewer check: Astra low and Opus 5.6 low against Sol high

Frozen 2026-12-22, before dispatch. Question: is GPT-6.3 Astra low (or Claude Opus 5.6 low) as good a final-pass reviewer as GPT-6.2 Sol high? The owner asked for a minimal, low-token comparison.

- **Sample:** arc07_ch025 and arc09_ch001, the two chapters of [round 3](../2026-11-24-final-review-models/REPORT.md) of the November reviewer study, with byte-identical packets: same English with 8 planted errors, same v3 brief, same references.
- **Baseline:** round 3's Sol high v3 reviewer output, reused unchanged and before its checker ran. Not regenerated.
- **New sessions:** one fresh review per model per chapter (4), then one blind grading session per chapter by Opus 5.6 medium (2). No checker stage.
- **Grading:** every block any arm changed, labels shuffled, same assessor brief as November. Opus shares a model with one arm and with neither Astra nor Sol, so the Astra–Sol comparison has an outside grader and Opus's own result does not.
- **Measures:** planted errors restored (checked by the coordinator against the Japanese), real defects fixed out of the graded pool, defects missed, English improvements, neutral changes, errors or worse blocks introduced. Error and worse ratings are checked against the Japanese.
- **Reading it:** the pool contains only defects some arm touched. A gap of a few defects is a tie. A clear loss is missing planted errors, or fixing markedly fewer defects than Sol. Two chapters and one session each show direction only.
