# Arc 6 ch 58–90 — re-translation plan (translate → revise pipeline)

Arc 6 ch 1–54 stay legacy permanently; ch 55–57 were re-translated under the new stack on
2026-08-01. This plan covers the remaining **33 legacy chapters, ch 058–090**. Units are as in
`ARC7_PLAN.md`: a **Prompt** is one orchestrating session (15–17 chapters), a **Batch** is 4–5
chapters run through translation and revision before the next batch starts. Batch boundaries may shift
at dispatch on packet char counts, except across a marked ⚠ constraint.

## Prompts

### Prompt 1 — ch 058–074 (17)
Batches: 058–062 · 063–067 · 068–071 · 072–074
⚠ 072–074 are a continuous unit (the chapter titles form a staged sequence) — keep them in
one batch, in order.

### Prompt 2 — ch 075–090 (16)
Batches: 075–079 · 080–084 · 085–087 · 088–090

## Standing notes

- **Legacy finals:** the old-system finals for 058–090 still exist and are gated in the
  ledger. At each batch's translate step the new translation overwrites the legacy file; the
  hash mismatch re-opens the gate automatically, and `--record` closes it after revision.
  Agent English editing runs only if the user explicitly requests it. Do not bulk-delete
  058–090 up front—that unpublishes a
  third of the arc for the whole redo.
- Until all of 058–090 are re-translated, the website's "legacy translation" note applies to
  ch 1–54 **plus whatever part of 58–90 is not yet redone**; when the redo completes, the note
  shrinks to ch 1–54 only.
- Glossary: `glossary/arc_6.md` is already seeded by ch 55–57 and the arc 7 conventions;
  settle after every batch as usual.
- `batch_status.py` cannot see re-translation work at all here (finals exist throughout);
  the ledger (`review_status.py`) is the only truthful progress view.
