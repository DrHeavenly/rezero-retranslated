---
name: full-pass
description: Run one chapter (or a small batch) through the gated-tournament pipeline — N independent translations, mechanical structure gate, accuracy gate with bilingual arbitration, blind prose selection, full revision, reader→reviser loop — with no human input beyond the invoking prompt. Use when asked for a "full pass" on a chapter.
---

> **RETIRED LANE — a record, not rules.** The gated tournament was demoted 2026-08-07 for cost:
> at ~10x the tokens per chapter it is the exception, not a default. It is not in
> `.claude/skills/` and must never be dispatched unless the current user asks for a "full pass"
> by name in this conversation. See AGENTS.md.

# Full pass — the gated tournament (one chapter, best available quality)

Built 2026-08-07 from the self-improvement loop's measured results (`evals/CHANGELOG.md`:
R0, SEL-0, R1, T1). Selection is validated at passage scale (T1 retrospective: gated
best-of-2 beat the better single arm on accuracy even with an identical-config pool;
judge-only selection was *worse* than a single pass). **Chapter scale is not yet confirmed**
— the first production full pass is the live confirm: report its stage-3 repair count and
stage-6 stumble count against R0's single-pass floor (~1 accuracy finding, ~1.4 stumbles
per 22-paragraph passage). The design facts this encodes:

- **Identical rules produce meaningfully different chapters** (R0: 6 of 8 items swept 3–0 by
  blind judges under zero rule difference). Generation variance is real, large, perceptible —
  and harvestable by selection.
- **Blind prose judges reward invention when ungated** (SEL-0: judges twice cited flagged
  unlicensed/inverted spans as deciding virtues). So the accuracy gate is a **precondition**
  of judging, never a parallel check. Order is load-bearing: structure gate → accuracy gate →
  only then prose selection.
- **Single-pass accuracy hazard is ~1 finding per 22-paragraph passage** (R0 floor). The
  gate exists because that rate is otherwise invisible.

**The orchestrator never reads a raw, a candidate, or a final.** Subagents read and write;
the session dispatches, runs the mechanical checks, holds the blind labels, and settles the
style sheet. All reporting stays numeric/structural.

## Stage 0 — contract

`python3 tools/chapter_packet.py <raw>` — counts are binding for every stage. A raw over ~15k JP
chars is segmented per `translate-batch` and stitched **before** any gate or judging; every
downstream quantity is defined on the stitched whole.

## Stage 1 — generate N=3

Three fresh translator subagents, same rules (`docs/translation/01_translating.md`, which now carries the
block-note drafting procedure — R1's accepted win), full style sheet, same dispatch shape.
Do not vary rules across candidates: the point is sampling diversity, not configs. Each
returns its self-check counts and its **repetition declarations**
(`{token, n, line_lo, line_hi, english}` — `english` is the exact literal repeated string,
one entry per instance if instances vary deliberately).

## Stage 2 — structure gate (machine, exact)

Per candidate: paragraphs, dividers, wordless beats and per-beat dash counts vs the raw;
`tools/check_render.py` clean (via a synthetic-heading temp copy if the file is body-only);
declared repetition contracts verified against raw slice and English; withheld-name
first-use not before the raw's first supply. A failing candidate gets one repair dispatch
(mechanical fixes only); still failing → discarded and one replacement generated.

## Stage 3 — accuracy gate

1. **Gloss** — one raw-blind word-for-word crib (`evals/instruments/gloss.md`); for chapters
   over ~8k JP chars, two glosses, findings must be supported against both.
2. **Inventory diff** per candidate (`evals/instruments/inventory.md`): unlicensed / dropped
   / inverted, gloss-only, config-blind.
3. **Divergence pass** (`evals/instruments/divergence.md`): one agent diffs the candidates
   against each other; substantive and register divergences only.
4. **Arbiter** (`evals/instruments/arbiter.md`): one bilingual agent, raw open, rules on
   every finding and repairs flagged spans in place — minimal, span-level, never style.
   "Open" rulings become ambiguity-register entries. An unrepairable candidate is
   disqualified.

## Stage 4 — selection (blind pairwise)

Copy the surviving candidates under meaningless labels; 3 pairings × 3 judges
(`evals/instruments/judge.md`), order shuffled per judge, label→candidate key held by the
orchestrator only. Winner = most aggregate wins (ties → fewest reader-visible accuracy
repairs in stage 3, then fewest stumbles in stage 6's reader report on both finalists).
Judges choose among **certified-faithful** candidates, so their taste decides exactly and
only what taste can judge.

## Stage 5 — full revision

The winner goes through standard `docs/translation/02_revising.md` revision by a fresh bilingual reviser —
sentence-by-sentence, the publication gate, unchanged. The tournament does not replace
revision; it hands revision a better draft.

## Stage 6 — reader → reviser loop

1. A raw-blind reader (`evals/instruments/reader.md` discipline) reads the revised chapter
   with the style digest only, and reports stumbles / unplaced speakers / two-way parses
   with line numbers. It proposes no wording and fixes nothing.
2. The reviser resolves each flag against the source: minimal fix preserving semantic
   inventory, register, tense, and every counted device — or **declined: authorial
   difficulty**, logged. The reviser never initiates prose changes on its own judgment.

Stumble counts are the pipeline's longitudinal quality signal; log them in the note file.

## Stage 7 — record and settle

`tools/review_status.py --record` as usual; revision note written; glossary proposals and
ambiguity-register entries routed to the orchestrator, which appends settled lines after
the chapter (the wave-settle rule). Dialogue-assist and any user-facing extras stay
user-triggered as before.

## Cost and batching

A full pass is ~12–15 dispatches per chapter (vs ~2–3 for translate+revise). Batch at most
3–4 chapters per prompt, sequentially or lightly pipelined; the ledger makes stopping and
resuming free. For bulk work where this cost is not wanted, `translate-batch` +
`revise-batch` remain the throughput pipeline.

## What this does not claim

Accuracy here is *independent convergence*, not verification — five uncorrelated checks
(translator self-check, cross-candidate divergence, gloss diff, arbiter, revision) sharing
one base model. Register/tense/psychic-distance have no dedicated instrument yet; the
reader flags some of it, the arbiter rules on what divergence surfaces, and the rest is the
known open edge (`evals/EVIDENCE.md`).
