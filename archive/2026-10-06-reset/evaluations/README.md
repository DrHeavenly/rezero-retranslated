# evals/ — the translation self-improvement loop

**Status: active.** This directory is machinery, not a proposal. Nothing here changes
`docs/translation/01_translating.md`, `docs/translation/02_revising.md`, `docs/translation/03_editing.md`, `AGENTS.md`, or either batch skill — the loop
runs *beside* the live pipeline and emits **proposals** the user accepts or rejects.

## What this is for

`evals/design/alt_plan.md` and its three review layers argue seven design points to a standstill. Every
disagreement still open is empirical:

- Does the block-note drafting procedure actually recover V3's prose, or is it an
  unenforceable exhortation like the ones it replaces?
- Does a raw-blind reader produce flags worth acting on, or noise?
- Does a reviser fixing a flagged line write good English, or translationese in a smaller box?
- Is the licensing audit catching anything the existing RV-2 misses?

No fourth design document settles any of these. Measurement does. This is the measurement.

**The loop is the deliverable, not any single rule change.** A rule change that survives it
is worth having; the loop is worth more, because it makes the next hundred changes decidable
instead of arguable.

## The four invariants

Violating any one of these turns the loop into an expensive way to confirm what you already
believed.

1. **One variable per iteration.** A run compares baseline against baseline-plus-*one*
   minimal rule change. Two changes at once and you learn nothing about either.
2. **Accept only on the held-out tier.** The contested passages are the bugs we already
   found; a set built from them can only confirm we fixed them. They are for *diagnosis* —
   read them to understand a failure, never to justify accepting a change.
3. **Blind the judges.** Candidates are filed under config names, but every agent instrument
   receives them relabelled and shuffled, with no indication of which config produced which,
   and never sees the hypothesis. A scorer that shares the generator's priors is a mirror.
4. **Measure the noise floor before believing any delta.** Run 0 exists solely to establish
   how much two runs of the *same* config differ. A change smaller than that gap is not a
   result. This is the single most-skipped step in evaluation work and the one that makes
   everything downstream honest.

## Who arbitrates what

The user does not read Japanese, and under this plan's premise there is no per-chapter human
edit pass. So each axis goes to whoever can actually judge it, and the harness is explicit
about which cells are weak.

| Axis | Arbiter | Instrument | Strength |
| --- | --- | --- | --- |
| **S — Structure** | machine | `evals/eval_run.py structure` | exact; not a judgment call anywhere |
| **A — Accuracy** | blind gloss → inventory diff | `instruments/gloss.md`, `instruments/inventory.md` | catches additions and drops only — *not* register, nuance, or evidential stance |
| **R — Readability** | raw-blind reader | `instruments/reader.md` | countable stumbles; the reader cannot know what the raw said, which is the point |
| **P — Prose** | blind pairwise judges | `instruments/judge.md` | 3 judges, order-shuffled, config-blind; report ties honestly |
| **C — Consistency** | machine, partial | `tools/check_render.py` SPELLING_DRIFT | covers settled spellings; does not cover register drift |

**The accuracy cell is the weak one and stays weak.** Two models disagreeing about Japanese
is not ground truth. The blind-gloss diff is deliberately scoped to the failure class it
*can* settle — content present in the English with no source span, and content in the source
missing from the English — because that is exactly the class that costs a translation its
credibility with readers who cannot check it. Anything the gloss diff reports about nuance
is a lead, not a finding.

## The iteration

1. **State one hypothesis.** Name the rule (or the missing rule) you blame, the axis you
   predict moves, and the direction. Write it into `CHANGELOG.md` *before* running. A
   hypothesis recorded after the numbers is not a hypothesis.
2. **Write the config overlay** — `configs/<id>.md`. An overlay is a small file that
   overrides `docs/translation/01_translating.md` where the two differ. It is never an edit to the live rule
   file; that is what keeps the loop propose-only and keeps the shipping pipeline stable
   while the loop runs.
3. **Scaffold and dispatch.**
   ```bash
   python3 evals/eval_run.py new R3 baseline C1-block-note
   python3 evals/eval_run.py prompts R3 C1-block-note      # one fresh subagent per printed prompt
   ```
   One subagent per candidate, always fresh. A subagent that produced a baseline candidate
   never produces the paired candidate.
4. **Score.**
   ```bash
   python3 evals/eval_run.py structure R3                  # machine, immediate
   ```
   Then dispatch the three agent instruments and write their scorecards to
   `runs/R3/_scores/{accuracy,reader,prose}.json` in the shapes given below.
5. **Report and rule.**
   ```bash
   python3 evals/eval_run.py report R3
   ```
   **Accept** requires, on the held-out tier: the predicted axis improves by more than the
   noise floor, *and* no other axis regresses by more than the noise floor. Anything else is
   **reject** or **inconclusive** — and inconclusive is a real, common, honest verdict.
6. **Confirm at chapter scale.** A passage-level accept is provisional. Re-run on the two
   `confirm` chapters before proposing. Passage-level wins that vanish over a whole chapter
   are the expected failure mode for anything touching structure, refrains, or pacing.
7. **Propose.** Write `proposals/<id>.md`: the exact diff to the live rule file, the measured
   evidence, the noise floor it beat, and what it did *not* improve. The user accepts or
   rejects. On accept, the diff is applied to the live rule file and the changelog entry is
   closed with the commit.

## Scorecard shapes

`runs/<run>/_scores/accuracy.json`
```json
{"<config>": {"<item>": {"unlicensed": 0, "dropped": 0, "inverted": 0, "notes": ["…"]}}}
```
`runs/<run>/_scores/reader.json`
```json
{"<config>": {"<item>": {"stumbles": 0, "unplaced_speakers": 0, "two_way_parses": 0}}}
```
`runs/<run>/_scores/prose.json` — pairwise wins per config, summed across judges
```json
{"<config>": {"<item>": 2}}
```

## What this loop does not do

- **It does not verify accuracy.** Nothing available can, without a bilingual human. The
  harness measures a subset and labels the rest unmeasured rather than papering over it.
- **It does not score register, psychic distance, or tense alternation.** These are the
  losses the reviews argue a raw-blind fixer would cause, and they remain unmeasured — which
  is precisely why any proposal that hands prose authority to a raw-blind agent must be read
  as a bet, not a measurement.
- **It does not touch `final_chapters/`, `reviews/`, or the ledger.** Eval candidates are not
  finals and never become finals. The `confirm` chapters, if their config is accepted, are
  re-translated through the real pipeline afterwards.

## The queue

Ordered by the reviews' own logic: cheapest first, and each one's result changes whether the
next is worth running.

| # | Hypothesis | Blames | Predicts | Status |
| --- | --- | --- | --- | --- |
| **0** | *(no change — baseline against itself)* | — | establishes the noise floor | **run this first** |
| 1 | Block-note drafting recovers composed English | P-2/P-3 unenforceable | R↑ P↑, S/A flat | ready — `configs/C1-block-note.md` |
| 2 | Declared repetition contract survives what the packet misses | `repeated_runs()` matches adjacent-only | S↑ on counted-run items | needs tooling |
| 3 | Withheld-name check catches identification leaks | TR-6 unenforced | S↑, catches the error TR-6 calls the worst | needs tooling |
| 4 | Targeted licensing checklist in RV-2 | RV-2 too broad to run | A↓ unlicensed | after 1 |
| 5 | Reader→reviser loop is load-bearing | no stage judges the English | R↑ | **only after 1** — if 1 closes the gap, this is a policy reversal bought for nothing |

Item 5 is the one that reverses the permission boundary in `AGENTS.md` and DL-0040. It is
last on purpose: it is the only item whose upside a monolingual reader can judge and whose
downside nobody can. Run 1 first, and let its numbers decide whether 5 is solving a real
problem.
