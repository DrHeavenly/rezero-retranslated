# REVIEW.md — superseded

This file governed the old render/review pipeline. On 2026-08-01 the project adopted the
professional three-stage stack **translate → revise → edit**:

- Stage one (translation): **`TRANSLATING.md`**
- Stage two (bilingual revision, the accuracy gate): **`REVISING.md`**
- Stage three (English editing): **`EDITING.md`**
- Orchestration and batches: **`AGENTS.md`**, skills `translate-batch` / `revise-edit-batch`

If a prompt or tool points you here for review rules, follow `REVISING.md` (accuracy against
the source) and `EDITING.md` (English clarity) instead. The gate ledger and note locations
are unchanged (`reviews/ledger.tsv`, `reviews/notes/`).
