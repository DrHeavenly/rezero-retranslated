# Arc 7 — translation plan (draft-only standard, 2026-08-07)

All Arc 7 output from the pre-2026-08-01 system was deleted; the arc starts clean under
`AGENTS.md` and `TRANSLATING.md`. Units:

- **Prompt** — one orchestrating session. **Sized 10 chapters by default, 10 at most**
  (short tail prompts are fine). One block-note translator per chapter; drafts are the
  deliverable.
- **Wave** — 3–5 chapters: translate → machine gate (`structure_gate.py` +
  `check_render.py`) → settle glossary, then the next wave. No other stage runs unless the
  user explicitly asks for it by name. Wave boundaries may shift at dispatch on packet char
  counts, but never across a hard constraint marked ⚠.

## Scope

116 raws in `raws_jp/arc_7/`: ch 001–110 plus B-variants 054b–059b. No extras. The ep-511 gap
is a side story, outside the arc. Publication order places 054b–059b **after** ch 060.

## Prompts

| # | Chapters | Default waves | Notes |
| --- | --- | --- | --- |
| 1 | 001–010 (10) | 001–005 · 006–010 | 001 already drafted (`test_renders/drafts/`) — promote or redo at dispatch |
| 2 | 011–020 (10) | 011–015 · 016–020 | |
| 3 | 021–030 (10) | 021–025 · 026–030 | |
| 4 | 031–040 (10) | 031–035 · 036–040 | |
| 5 | 041–050 (10) | 041–045 · 046–050 | |
| 6 | 051–060 (10) | 051–055 · 056–060 | |
| 7 | 054b–059b + 061–064 (10) | 054b–056b · 057b–059b · 061–064 | ⚠ B-variants retell the siege from the other side: only after prompt 6's glossary lines are settled; if split, B-variants move whole into a later prompt, never earlier |
| 8 | 065–074 (10) | 065–069 · 070–074 | |
| 9 | 075–084 (10) | 075–079 · 080–084 | |
| 10 | 085–094 (10) | 085–089 · 090–094 | |
| 11 | 095–103 (9) | 095–099 · 100–103 | |
| 12 | 104–110 (7) | 104–106 · 107–110 | ⚠ 104–106 (『頂点乱麻』前編/中編/後編) is one continuous unit — one wave, in order, never split |

## Standing notes

- Prompts run in order; each inherits the previous prompt's settled glossary
  (`glossary/arc_7.md`).
- `batch_status.py` keys on a final existing — it is the progress view for this arc.
- Budget rule of thumb: a chapter draft ≈ 1.5–3% of a session; a 10-chapter prompt should fit
  in roughly a quarter of one.
- Serving order for the site: 054b–059b publish after ch 060 regardless of when translated.
