# Arc 8 — translation plan (draft-only standard, 2026-08-07)

First-time translation (no legacy finals exist). Units as in `ARC7_PLAN.md`: a **Prompt** is
one orchestrating session of **10 chapters by default, 10 at most**; a **Wave** is 3–5
chapters run through translate → machine gate → glossary settle. No other stage runs unless
the user explicitly asks for it by name.

## Scope

74 raws in `raws_jp/arc_8/`: ch 001–074, contiguous, no A/B variants. Two extras
(`extras/arc08_ext01_makuai`, `arc08_ext02_shuumaku`) are **not numbered chapters**
(DL-0036) — translate only if asked; `raws_jp/READING_ORDER.md` gives their position.

## Prompts

| # | Chapters | Default waves |
| --- | --- | --- |
| 1 | 001–010 (10) | 001–005 · 006–010 |
| 2 | 011–020 (10) | 011–015 · 016–020 |
| 3 | 021–030 (10) | 021–025 · 026–030 |
| 4 | 031–040 (10) | 031–035 · 036–040 |
| 5 | 041–050 (10) | 041–045 · 046–050 |
| 6 | 051–060 (10) | 051–055 · 056–060 |
| 7 | 061–070 (10) | 061–065 · 066–070 |
| 8 | 071–074 (4) | 071–074 |

No chapter titles indicate a multi-part continuous unit; no ⚠ wave constraints.

## Standing notes

- **Sequencing:** run after Arc 7 (translators read `reading_notes/` per P-1's economy rule;
  Arc 8's terminology builds on Arc 7's settled glossary).
- **Glossary:** `glossary/arc_8.md` does not exist yet — Prompt 1 creates it, seeding carried
  terms from `glossary/arc_7.md`; settle after every wave as usual.
- Finals go to `final_chapters/arc_8/arc08_chNNN_final.md`; `batch_status.py` is the progress
  view.
