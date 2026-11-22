# Japanese → English

The production process is **prepare → translate → brief independent source review → check/repair → accept**. This replaces the previous block-note/one-pass policy by user instruction on 2026-10-06, following the GPT-6.1-Sol workflow screen. That study compared GPT-6.1-Sol workflows. The later [one-chapter raw-model screen](../../evals/studies/2026-11-14-raw-models/REPORT.md) compared five writer profiles with three blinded judges; it did not test full production workflows or establish general model rankings. Use the same compact contract without claiming comparable workflow benchmark results.

The writer reads [Translate](01_translating.md), [Output](output.md), the source and the prepared references. The fresh reviewer reads [Check against the Japanese](02_revising.md), the same output profile/references and the draft/source. Neither reads an entire doctrine stack. The coordinator follows the translation skill and uses `tools/translation.py`.

[Gemini Tasks](gemini-tasks.md) documents the file-based workflow used to finish Arc 8 and planned for the start of Arc 9. It keeps whole-chapter writing and independent review while running up to four chapters per wave.

Canonical spellings and voice choices remain in `GLOSSARY.md`, `REZERO_KNOWLEDGE_BASE.md` and `glossary/`. Preparation selects relevant whole records; missing context is looked up specifically. [Reference ownership](05_style_sheet.md) explains scope. [Commands](04_instruments.md) documents execution.

Only `accept` writes a final and its adjacent acceptance receipt. Status and the site use matching accepted bytes, not file existence or the retired ledger. A prose edit makes acceptance stale. Explicit reconciliation revokes affected receipts; unrelated glossary changes do not unpublish the library.

Previous translations, doctrine, review records, comparisons and experiments are preserved under `archive/2026-10-06-reset/`; retired WCT material is in `archive/legacy/`. They are history, never a phrasing source. [Decision evidence](../../archive/2026-10-06-reset/evaluations/runs/S20261006-finalists/REPORT.md).
