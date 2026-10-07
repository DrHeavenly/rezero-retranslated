---
name: eval-loop
description: Test a proposed change to the translation rules before making it, using the evals/ harness - frozen held-out set, config overlays, blind agent instruments, noise floor. Use when the user wants to change 01_translating.md / 02_revising.md / 03_editing.md, or says "test this rule", "run an eval", "does this actually help".
---

# The rule-improvement loop

Changes to the rule files are **tested, not argued**. Two boundaries define this lane:

- **Propose-only.** The loop writes `evals/proposals/`. Only the user moves a diff into a live
  rule file. Never edit `docs/translation/01_translating.md` (or 02/03) from inside a run.
- **Sealed off from production.** Eval candidates never touch `final_chapters/`, `reviews/`,
  the ledger, or any glossary. **A candidate is not a final and never becomes one.**

**Required reading:** `evals/README.md` (the loop, the tiers, the scorecard shapes),
`evals/RUNBOOK.md` (the commands), `evals/RUBRIC.md` (the axes).

## A run

```
python3 evals/eval_run.py new <RUN> <config-a> <config-b> --tiers heldout
python3 evals/eval_run.py prompts <RUN> <config-a>     # one fresh subagent per prompt
python3 evals/eval_run.py prompts <RUN> <config-b>
python3 evals/eval_run.py structure <RUN>              # machine scoring, immediate
python3 evals/eval_run.py report <RUN>
```

Then dispatch the agent instruments in `evals/instruments/` and write their scorecards to
`evals/runs/<RUN>/_scores/{accuracy,reader,prose}.json` in the shapes `evals/README.md` gives.
Close the entry in `evals/CHANGELOG.md`.

A hypothesis is expressed as a **config overlay** — it overrides a rule file without editing
it. Never test a change by editing the live rule.

## Dispatch discipline

One fresh subagent per candidate. **No subagent produces both halves of a pair, and no judge
ever sees a config name.**

## The floor

R0 is two dispatches of the *same* rules scored against each other. Whatever difference appears
is the noise floor; **anything smaller than it is not a result.** The recorded floor (R0,
2026-08-07): R stumbles ±3, A unlicensed ±1, P wins ±1.

Accept requires, on the **held-out tier only**: the predicted axis moves beyond the floor, and
no other axis regresses beyond it. Then confirm on the two `confirm`-tier chapters before
writing to `evals/proposals/`.

## Report

Run id, configs compared, per-axis deltas against the floor, accept/reject with the reason, and
the proposal path if one was written. Say plainly when a result is inside the floor — that is
the common outcome and reporting it honestly is the point of the harness.
