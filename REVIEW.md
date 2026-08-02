# REVIEW.md — superseded

This file governed the old render/review pipeline. The active pipeline is **translate →
revise**, with agent English editing available only when the current user explicitly asks:

- Stage one (translation): **`TRANSLATING.md`**
- Stage two (bilingual revision, the accuracy gate): **`REVISING.md`**
- Optional English editing: **`EDITING.md`**
- Orchestration and batches: **`AGENTS.md`**, skills `translate-batch` / `revise-batch`

If a prompt or tool points here for review rules, follow `REVISING.md`. Follow `EDITING.md`
only after an explicit user request for agent editing. The gate ledger and note locations are
unchanged (`reviews/ledger.tsv`, `reviews/notes/`).
