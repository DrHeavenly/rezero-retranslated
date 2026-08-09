# Arc 6 ch 55–90 — translation plan (draft-only standard + trailing revision, 2026-08-09)

All old-system arc 6 finals (ch 001–090, including the 2026-08-01 re-translations of
055–057) were archived to `final_chapters/archive/arc_6/` on 2026-08-09 — they no longer
publish. Arc 6 restarts clean: **ch 055–090 (36 chapters) are translated under the current
standard; nothing else in arc 6 is translated.** Ch 001–054 stay unpublished permanently.

Units and the trailing-revision pairing rule are as in `ARC7_PLAN.md`: a **Prompt** is one
orchestrating session of 10 chapters by default (10 at most); a **Wave** is 3–5 chapters run
through translate → machine gate (`structure_gate.py` + `check_render.py`) → glossary
settle, with revision (`REVISING.md`) trailing as paired waves once translation is ≥3 waves
ahead. No other stage runs unless the user explicitly asks for it by name.

## Prompts

| # | Chapters | Default waves | Notes |
| --- | --- | --- | --- |
| 1 | 055–064 (10) | 055–059 · 060–064 | |
| 2 | 065–074 (10) | 065–069 · 070–074 | ⚠ 072–074 are a continuous unit (staged title sequence) — same wave, in order, never split |
| 3 | 075–084 (10) | 075–079 · 080–084 | |
| 4 | 085–090 (6) | 085–087 · 088–090 | tail prompt |

## Standing notes

- **Archived finals:** the old renders in `final_chapters/archive/` are reference only —
  never edit them, never move them back. New finals are written fresh to
  `final_chapters/arc_6/`.
- Progress views work again now that the arc is clean: `batch_status.py` for what needs
  translating, `review_status.py 6` for what needs revising. Ch 001–054 showing as
  untranslated there is expected and permanent.
- Glossary: `glossary/arc_6.md` carries the arc 7 conventions and the (now archived) 55–57
  seed lines; settle after every wave as usual.
- Serving note: the site's arc 6 listing starts at ch 055 by design.
