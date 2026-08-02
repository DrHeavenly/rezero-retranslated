# Arc 8 — translation plan (translate → revise pipeline)

First-time translation under the new stack (no legacy finals exist). Units as in
`ARC7_PLAN.md`: a **Prompt** is one orchestrating session (~15 chapters here), a **Batch** is
4–5 chapters run through translation and revision before the next batch starts. Agent English
editing is excluded unless the current user explicitly requests it. Batch boundaries may
shift at dispatch on packet char counts.

## Scope

74 raws in `raws_jp/arc_8/`: ch 001–074, contiguous, no A/B variants. Two extras
(`extras/arc08_ext01_makuai`, `arc08_ext02_shuumaku`) are **not numbered chapters**
(DL-0036) — translate only if asked; `raws_jp/READING_ORDER.md` gives their position.

## Prompts

### Prompt 1 — ch 001–015 (15)
Batches: 001–005 · 006–010 · 011–015

### Prompt 2 — ch 016–030 (15)
Batches: 016–020 · 021–025 · 026–030

### Prompt 3 — ch 031–045 (15)
Batches: 031–035 · 036–040 · 041–045

### Prompt 4 — ch 046–060 (15)
Batches: 046–050 · 051–055 · 056–060

### Prompt 5 — ch 061–074 (14)
Batches: 061–065 · 066–070 · 071–074

## Standing notes

- **Sequencing:** run after Arc 7 (translators read `reading_notes/` for their arc and the
  arcs before it; Arc 8's terminology builds on Arc 7's settled glossary).
- **Glossary:** `glossary/arc_8.md` does not exist yet — Prompt 1 creates it, seeding carried
  terms from `glossary/arc_7.md`; settle after every batch as usual.
- No chapter titles indicate a multi-part continuous unit; no ⚠ batch constraints.
- Finals go to `final_chapters/arc_8/arc08_chNNN_final.md`; gate via the ledger
  (`review_status.py`), which is the only truthful progress view mid-batch.
