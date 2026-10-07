# RUNBOOK.md — how to start the loop

> **Draft — nothing here is settled.** The set, the overlays, the instruments, and the axes
> are all expected to change before the first real run. If this file disagrees with what you
> want to do, change the file. It is a convenience, not a contract.

## R0 — the noise floor (run this before any hypothesis)

Two dispatches of the *same* rules, scored against each other. Whatever difference appears is
the floor; anything smaller than it is not a result.

```bash
python3 evals/eval_run.py new R0 baseline baseline-prime --tiers heldout
python3 evals/eval_run.py prompts R0 baseline           # 8 prompts — one fresh subagent each
python3 evals/eval_run.py prompts R0 baseline-prime     # 8 more — different subagents
python3 evals/eval_run.py structure R0                  # machine scoring, immediate
python3 evals/eval_run.py report R0
```

Then dispatch the agent instruments (`evals/instruments/`) and write their scorecards to
`evals/runs/R0/_scores/{accuracy,reader,prose}.json` in the shapes given in
`evals/README.md`. Close the R0 entry in `evals/CHANGELOG.md` with the floor per axis.

**Dispatch discipline:** one fresh subagent per candidate. No subagent produces both halves of
a pair, and no judge sees a config name.

## R1 — the first hypothesis

```bash
python3 evals/eval_run.py new R1 baseline C1-block-note --tiers heldout,contested
python3 evals/eval_run.py prompts R1 baseline
python3 evals/eval_run.py prompts R1 C1-block-note
python3 evals/eval_run.py structure R1
python3 evals/eval_run.py report R1
```

Accept requires, on the **held-out tier only**: the predicted axis moves beyond R0's floor,
and no other axis regresses beyond it. Then confirm on the two `confirm`-tier chapters before
writing anything to `evals/proposals/`.

## Re-drawing the set

Editing the tiers or the sample size means re-running `python3 evals/eval_run.py sample`, which
invalidates every comparison made against the old draw. Do it freely *now*; do it reluctantly
once R0 has a floor recorded.
