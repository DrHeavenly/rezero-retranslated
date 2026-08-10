# Arc 7 — translation plan (draft-only standard, 2026-08-07; trailing revision, 2026-08-09)

All Arc 7 output from the pre-2026-08-01 system was deleted; the arc starts clean under
`AGENTS.md` and `TRANSLATING.md`. Units:

- **Prompt** — one orchestrating session. **Sized 10 chapters by default, 10 at most**
  (short tail prompts are fine). One block-note translator per chapter; drafts are the
  deliverable.
- **Wave** — 3–5 chapters: translate → machine gate (`structure_gate.py` +
  `check_render.py`) → settle glossary, then the next wave. Editing (`EDITING.md`) stays
  dormant unless the user explicitly asks for it by name. Wave boundaries may shift at
  dispatch on packet char counts, but never across a hard constraint marked ⚠.

## Trailing revision (reinstated 2026-08-09)

Revision (`REVISING.md`) runs as a **second track** that trails translation — decided after
the arc07 ch001 audit (pipeline final: 3 flipped subjects + 11 lesser findings; a blind
reviser running `REVISING.md` caught all of them; WCT's EMTL of the same chapter: 188 errors).

- **Pairing rule.** Each translation **wave dispatch** is paired with revision of the
  **oldest un-gated translated wave**, provided translation stays ≥3 waves ahead; until the
  lead is ≥3 waves, translation waves run alone. A standard 10-chapter prompt therefore
  carries 2 translation waves + up to 2 revision waves, run as sequential paired dispatches
  (one translation wave + one revision wave in flight at a time — never the whole prompt at
  once). Never more than one revision wave per translation wave, even if backlog exists;
  backlog persists to the next dispatch. Matching per-wave throughput (not per-prompt) is
  what keeps the lag fixed at ~3 waves instead of growing by half a prompt every prompt.
- **Same boundaries.** Revision waves reuse the translation wave boundaries in the table
  below, including every ⚠ constraint (104–106 revises as one unit, in order, etc.).
- **Revisers are self-contained.** Each reviser: full comparison per `REVISING.md`
  (packet first), fixes in place per RV-10, writes the revision note to
  `reviews/notes/arc_7/arc07_chNNN.md` (all five required headings — `review_status.py`
  rejects incomplete notes), and re-runs `check_render.py` itself. The orchestrator never
  ingests findings logs — it reads one status line per chapter and runs
  `review_status.py --record` on the finals whose notes verify.
- **State lives on disk, not in the session.** What needs translating: `batch_status.py`.
  What needs revising (and what went stale after a later edit — the ledger is content-hash
  keyed): `review_status.py 7`. Both are run at the start and end of every prompt; the
  end-of-prompt output is the session's closing report. No progress fact is ever carried
  in conversation memory alone.
- **Calibration wave.** The first revision wave is ch 001–005 (001 gated 2026-08-09). Its
  finding rates — especially supplied-subject errors (RV-1/RV-3), the known drafting blind
  spot — decide whether revision stays full-coverage for the arc or thins to sampling.
  Record the verdict here and in `evals/CHANGELOG.md` when the wave closes.
  **Closed 2026-08-10 — verdict: full-coverage stays.** Ch 002–005 revised and gated:
  4/3/7/8 corrections; RV-1 accuracy errors in 2 of 5 chapters (7 total, bursty — 4 in
  ch 005 alone), plus an RV-2 completeness catch in every chapter. Sampling that skips
  chapters would have missed the ch 005 cluster. Full rates in `evals/CHANGELOG.md`.
  Revisit if a later full prompt closes with zero RV-1/RV-3 findings.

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
