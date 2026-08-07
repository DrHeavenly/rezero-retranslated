# Arc 9 — translation plan (draft-only standard, 2026-08-07)

First-time translation (no legacy finals exist). Units as in `ARC7_PLAN.md`: a **Prompt** is
one orchestrating session of **10 chapters by default, 10 at most**; a **Wave** is 3–5
chapters run through translate → machine gate → glossary settle. No other stage runs unless
the user explicitly asks for it by name. Wave boundaries may shift at dispatch on packet
char counts, except across the marked ⚠ constraint.

## Scope

59 raws in `raws_jp/arc_9/`: ch 001–059, contiguous, no A/B variants. Three extras
(`extras/arc09_ext01_makuai`, `arc09_ext02_makuai`, `arc09_ext03_shuumaku`) are **not
numbered chapters** (DL-0036) — translate only if asked; `raws_jp/READING_ORDER.md` gives
their position.

## Prompts

| # | Chapters | Default waves | Notes |
| --- | --- | --- | --- |
| 1 | 001–010 (10) | 001–005 · 006–010 | |
| 2 | 011–020 (10) | 011–015 · 016–020 | |
| 3 | 021–030 (10) | 021–025 · 026–030 | |
| 4 | 031–040 (10) | 031–035 · 036–040 | |
| 5 | 041–050 (10) | 041–045 · 046–050 | |
| 6 | 051–059 (9) | 051–055 · 056–059 | ⚠ 052–053 (『アルデバランⅠ』/『アルデバランⅡ』) are a numbered two-part unit — same wave, in order |

## Standing notes

- **Sequencing:** run after Arc 8 (Arc 9 continues Arc 8's cast and terminology).
- **Glossary:** `glossary/arc_9.md` does not exist yet — Prompt 1 creates it, seeding carried
  terms from `glossary/arc_8.md`; settle after every wave as usual.
- Finals go to `final_chapters/arc_9/arc09_chNNN_final.md`; `batch_status.py` is the progress
  view.
