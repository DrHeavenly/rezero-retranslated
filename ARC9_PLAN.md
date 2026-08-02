# Arc 9 — translation plan (translate → revise pipeline)

First-time translation under the new stack (no legacy finals exist). Units as in
`ARC7_PLAN.md`: a **Prompt** is one orchestrating session (~15 chapters here), a **Batch** is
4–5 chapters run through translation and revision before the next batch starts. Agent English
editing is excluded unless the current user explicitly requests it. Batch boundaries may
shift at dispatch on packet char counts, except across the marked ⚠ constraint.

## Scope

59 raws in `raws_jp/arc_9/`: ch 001–059, contiguous, no A/B variants. Three extras
(`extras/arc09_ext01_makuai`, `arc09_ext02_makuai`, `arc09_ext03_shuumaku`) are **not
numbered chapters** (DL-0036) — translate only if asked; `raws_jp/READING_ORDER.md` gives
their position.

## Prompts

### Prompt 1 — ch 001–015 (15)
Batches: 001–005 · 006–010 · 011–015

### Prompt 2 — ch 016–030 (15)
Batches: 016–020 · 021–025 · 026–030

### Prompt 3 — ch 031–045 (15)
Batches: 031–035 · 036–040 · 041–045

### Prompt 4 — ch 046–059 (14)
Batches: 046–050 · 051–055 · 056–059
⚠ 052–053 (『アルデバランⅠ』/『アルデバランⅡ』) are a numbered two-part unit — keep them in
one batch, in order.

## Standing notes

- **Sequencing:** run after Arc 8 (translators read `reading_notes/` for their arc and the
  arcs before it; Arc 9 continues Arc 8's cast and terminology).
- **Glossary:** `glossary/arc_9.md` does not exist yet — Prompt 1 creates it, seeding carried
  terms from `glossary/arc_8.md`; settle after every batch as usual.
- Finals go to `final_chapters/arc_9/arc09_chNNN_final.md`; gate via the ledger
  (`review_status.py`), which is the only truthful progress view mid-batch.
