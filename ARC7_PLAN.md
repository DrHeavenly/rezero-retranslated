# Arc 7 — translation plan (translate → revise pipeline)

Replaces the render/review plan abandoned 2026-08-01. All Arc 7 output from the old system was
deleted; the arc starts clean under `AGENTS.md` and the three rule files. Units here:

- **Prompt** — one orchestrating session running translation and revision over its chapters,
  batch by batch. Sized 15–17 chapters, inside the ~12–18 ceiling in `AGENTS.md`.
- **Batch** — 4–5 chapters (3 at a prompt's tail edge): translate → check → settle glossary →
  revise → record, then the next batch. Agent English editing is excluded unless the current
  user explicitly requests it. Batch boundaries below are
  the default; the orchestrator may shift them at dispatch on packet char counts, but never
  across a hard constraint marked ⚠.

## Scope

116 raws in `raws_jp/arc_7/`: ch 001–110 plus B-variants 054b–059b. No extras. The ep-511 gap
is a side story, outside the arc. Publication order places 054b–059b **after** ch 060.

## Prompts

### Prompt 1 — ch 001–017 (17)
Batches: 001–005 · 006–010 · 011–014 · 015–017

### Prompt 2 — ch 018–034 (17)
Batches: 018–022 · 023–027 · 028–031 · 032–034

### Prompt 3 — ch 035–050 (16)
Batches: 035–039 · 040–044 · 045–047 · 048–050

### Prompt 4 — ch 051–060 + 054b–059b (16)
Batches: 051–055 · 056–060 · 054b–056b · 057b–059b
⚠ The B-variants retell the siege from the other side: they run **only after** 051–060's
glossary lines are settled and appended, or the two sides will disagree on shared terminology.
Keeping them in this prompt (as its last two batches) satisfies that; if the prompt is split,
the B-variants move whole into a later prompt, never earlier.

### Prompt 5 — ch 061–077 (17)
Batches: 061–065 · 066–070 · 071–074 · 075–077

### Prompt 6 — ch 078–094 (17)
Batches: 078–082 · 083–087 · 088–091 · 092–094

### Prompt 7 — ch 095–110 (16)
Batches: 095–099 · 100–103 · 104–107 · 108–110
⚠ 104–106 (『頂点乱麻』前編/中編/後編) is one continuous unit — never split across batches.

## Standing notes

- Prompts run in order; each inherits the previous prompt's settled glossary
  (`glossary/arc_7.md`). The ledger makes stopping mid-prompt and resuming free.
- `batch_status.py` keys on a final existing and cannot see an unfinished file; trust the
  ledger (`review_status.py`) over the file count whenever they disagree.
- Serving order for the site: 054b–059b publish after ch 060 regardless of when translated.
