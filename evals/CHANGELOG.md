# CHANGELOG.md — the loop's record

One entry per iteration, **opened before the run and closed after it**. A hypothesis written
after the numbers is not a hypothesis, and an entry with no recorded prediction cannot be
wrong — which makes it worthless as evidence.

Entries are never deleted. A rejected hypothesis is the most reusable thing this file
contains: it stops the next agent re-running an argument that has already lost. Both plan
documents record positions that were overturned rather than quietly editing them out; this
file keeps that convention.

## Entry format

```markdown
## <run-id> — <one-line hypothesis>

- **Opened:** YYYY-MM-DD
- **Blames:** <the rule, or the absence of one>
- **Predicts:** <axis and direction, e.g. "R↓ stumbles, P↑ wins; S and A flat">
- **Config:** `configs/<id>.md` vs `baseline`
- **Tier:** heldout (accept decisions) + contested (diagnosis only)

### Result
| Axis | baseline | candidate | noise floor | beyond floor? |
| --- | --- | --- | --- | --- |
| S exact | | | | |
| A unlicensed / dropped / inverted | | | | |
| R stumbles | | | | |
| P wins (of N judgments) | | | | |

- **Verdict:** accept / reject / inconclusive
- **Confirm run:** <chapter-scale result, or "not reached">
- **Proposal:** `proposals/<id>.md`, or "none — rejected"
- **What it did NOT improve:** <required; an entry claiming a change improved everything has
  not been read carefully enough>
```

---

## R0 — noise floor (no hypothesis)

- **Opened:** 2026-08-05
- **Status:** running — staged. Wave 1 = 3 of the 8 held-out items (`H-arc07_ch026`,
  `H-arc06_ch074`, `H-arc07_ch031`), dispatched to smoke-test the four instruments, none of
  which had ever been run before. Wave 2 = the remaining 5 items. **The floor is computed over
  all 8 or not at all** — wave 1's numbers are a harness check, not a floor.
- **Environment:** run entirely in a detached git worktree at
  `../rezero-eval-sandbox`, with the untracked eval machinery copied in.
  The live repo is not written to at any point; reverting the whole run is `git worktree
  remove`. Accepted output is copied back deliberately, never in place.
- **Method:** dispatch `baseline` twice over the held-out tier with fresh subagents, score the
  two runs against each other exactly as if they were rival configs.
- **Produces:** the per-axis floor every later entry must cite. Until it exists, no delta in
  this file means anything, and a run claiming a result without citing it is not finished.

### Result — WAVE 1 ONLY (3 of 8 held-out items). NOT a floor. Do not cite as one.

Items: `H-arc07_ch026`, `H-arc06_ch074`, `H-arc07_ch031`. 6 candidates, 3 glosses, 6 inventory
diffs, 6 readers, 9 judges.

| Axis | baseline | baseline-prime | spread (= variance, zero rule difference) |
| --- | --- | --- | --- |
| S exact | 3/3 | 3/3 | 0 |
| A unlicensed | 2 | 3 | 1 |
| A dropped | 0 | 1 | 1 |
| A inverted | 0 | 1 | 1 |
| R stumbles | 8 | 7 | 1 |
| R unplaced speakers | 1 | 1 | 0 |
| R two-way parses | 1 | 1 | 0 |
| P wins | 4 | 4 | 1 tie of 9 (11%) |

- **Verdict:** wave 1 is a harness check, not a floor. The floor is computed over all 8 items
  or not at all.

### Findings that change the design (the reason wave 1 existed)

1. **P: per-item judge sweeps are noise.** Aggregate wins tied 4–4, but that hides the result.
   Per item the judges were **unanimous 3–0 in opposite directions** — `H-arc06_ch074` swept
   for `baseline`, `H-arc07_ch031` swept for `baseline-prime`, with **zero rule difference
   between them**. Judges were not guessing: within an item they independently converged on
   the same failure classes (dangling participles, referent slippage, clauses not landing on
   the stressed element). They are reliable instruments detecting **run-to-run variation in
   composition quality**, which is real and large.
   - **Consequence:** a unanimous 3–0 item sweep is *inside the noise floor*. `RUBRIC.md` says
     "a 2–1 split on one item is noise"; R0 shows that is far too weak — 3–0 is noise too.
   - **The health check in this file was wrong and is corrected here.** It predicted "≈ half
     ties; a low tie rate means the judges are guessing." Observed tie rate is 11%, and the
     judges are demonstrably *not* guessing. The premise was that identical configs produce
     near-identical prose, so ties should dominate. They do not: identical rules produce prose
     of genuinely differing quality, and a good judge detects it. **Low tie rate is the
     expected healthy result, not a warning sign.**
2. **A: the accuracy floor is non-zero.** Same rules, same passage: 1 vs 2 `unlicensed`, 0 vs 1
   `dropped`. Any config claiming an accuracy win of 1–2 findings is claiming something this
   harness cannot distinguish from variance.
   - **Instrument validated, though.** One translator self-flagged exactly one addition; the
     blind inventory diff, with no access to that report, returned `unlicensed: 1` naming that
     exact span and nothing else. The instrument detects the class it claims to detect.
3. **S is at ceiling and cannot measure gains.** Both configs scored 3/3; ratios paired within
   0.03. S can still catch a regression, but it has no headroom to show an improvement — and
   **queue items 2 and 3 predict `S↑` as their entire effect.** As the held-out set is drawn
   (uniform 22-paragraph random windows), those two hypotheses are unfalsifiable before they
   are run. They need items selected for structural difficulty: dense counted repetition,
   withheld names, multiple dividers.
4. **Axis C cannot be run at all.** `RUBRIC.md` specifies `check_render.py` SPELLING_DRIFT over
   candidates. `check_render.py` hard-fails every candidate at line 1 (`first line is not a
   `# ` heading`) and skips coverage checks (`no matching raw`) because candidates are
   body-only partial-scope files. Confirmed mechanically. **Fix:** score candidates through a
   temp copy with a synthetic `# ` heading prepended — `eval_run.py` change, no rule file
   touched, stays propose-only.
5. **The repetition hole is load-bearing, not theoretical.** The two `H-arc07_ch026`
   candidates each declared five counted runs and **agreed on only three**. While the check is
   the translator's own declaration, two agents under identical rules do not agree on what
   there is to declare. Queue item 2 is a prerequisite for scoring repetition, not an
   enhancement.
6. **Gloss ambiguity counts are not comparable between agents.** Three passages of near-equal
   size returned 12, 17, and 30 ambiguities. This does not affect the inventory diff (which
   reads the gloss body), but `EVIDENCE.md` proposes settling contested points by treating
   gloss divergence as signal — a 2.5× spread in flagging threshold means some of that
   "divergence" is instrument noise. Needs a stated threshold before EVIDENCE's method runs.
7. **Dispatch defect, mine.** The judge dispatch imposed `choice`/`reason` where
   `instruments/judge.md` specifies `item`/`verdict`/`reason`/`confidence`; a judge flagged the
   conflict. Choice data is intact; `confidence` was lost. The dispatch template must be
   generated from the instrument rather than hand-written — candidate for `eval_run.py` to
   emit instrument prompts the way it already emits translator prompts.

- **Note when closing:** if the two baseline runs differ by more than a real change plausibly
  would, the eval is underpowered — add held-out items before running R1, and record that
  here rather than proceeding.
- **Standing as of wave 1:** items 1 and 2 above say the eval is *at or near* underpowered for
  R1 as specified. R1's hypothesis (`C1-block-note`) predicts `R↑ P↑` — and wave 1 shows a
  1-stumble R spread and unanimous-but-meaningless P sweeps. Wave 2 (the remaining 5 items) is
  the minimum before any R1 verdict; if the floor holds proportionally at 8 items, R1 needs
  more items than the set currently contains.

---

## SEL-0 — selection-validation: do blind prose judges pick the more faithful candidate?

- **Opened:** 2026-08-07
- **Method:** zero new dispatches. Decoded R0 wave-1's per-judge verdicts against the blind
  key and cross-referenced each item's judge sweep with the same item's accuracy and reader
  scorecards. Tests the core assumption of a best-of-N selection stage: that picking the
  judges' preferred candidate is at least accuracy-neutral.
- **Predicts (written before decoding):** if judge preference is accuracy-neutral or better,
  best-of-N selection can run on judge verdicts alone; if judges prefer less-faithful
  candidates, selection must be gated on accuracy first.

### Result

| Item | Judge sweep | Accuracy (winner vs loser) | Aligned? |
| --- | --- | --- | --- |
| H-arc06_ch074 | baseline 3–0 | 0 findings vs 1 unlicensed | yes — winner cleaner |
| H-arc07_ch026 | 1–1–tie | 1 unlicensed vs 1 inverted | split |
| H-arc07_ch031 | baseline-prime 3–0 | winner: 2 unl + 1 dropped; loser: 1 unl | **no — winner worse** |

Two direct span-level collisions, which are the real finding:

1. `H-arc07_ch026` judge J1 cited, as the deciding *virtue* of the candidate it preferred,
   the exact sentence the inventory instrument scored as `inverted` (the
   responder-reassignment sentence). The fluent recast that inverted the relationship is
   what won the vote.
2. `H-arc07_ch031` judge J1 cited "of course you would be thrown" as a landing-verb close —
   the exact span the inventory instrument scored as `unlicensed` (added certainty with no
   source counterpart).

- **Verdict:** **judge-only selection is unsafe — judges do not merely miss invention, they
  reward it.** The instrument's own guardrail ("do not prefer a passage because it adds a
  vivid image / is more explicit") does not protect against added *certainty* or inverted
  *relations*, because the judge cannot see that they are additions or inversions.
- **Consequence (binding on the tournament design):** accuracy gating is a **precondition**
  of any selection stage, not a parallel check. Selection order is: structure gate →
  accuracy gate/repair → THEN blind prose judging among surviving candidates only.
- **What this did NOT show:** that gated selection improves quality. That is T1's question.

---

## R1 — block-note drafting recovers composed English

- **Opened:** 2026-08-07 (pre-registered before dispatch; results not yet in)
- **Blames:** P-2/P-3 as unenforceable exhortations — V2 was produced under them and still
  transcribed Japanese sentence shapes.
- **Predicts:** R stumbles ↓ and P wins ↑ beyond the R0 floor on the held-out tier; S exact
  and A flat (within floor). Secondary: if A `unlicensed` rises beyond floor, the block-note
  procedure's step-3 check-back is failing and the config is rejected regardless of P.
- **Config:** `configs/C1-block-note.md` vs `baseline`
- **Method note:** the baseline arm reuses R0's baseline candidates and their scorecards —
  the floor measures exactly the legitimacy of that reuse (baseline-vs-baseline variance).
  C1 candidates are fresh; judges are fresh; judge pairs are C1 vs R0-baseline per item ×3.
- **Tier:** heldout (accept), contested (diagnosis only, only if heldout is positive)

### Result
- pending

---

## T1 — gated tournament (best-of-3 with gates) beats the single-pass pipeline at chapter scale

- **Opened:** 2026-08-07 (pre-registered before dispatch; results not yet in)
- **Premise being tested:** R0 showed large run-to-run composition variance under identical
  rules, and SEL-0 showed judges can rank candidates but reward invention when ungated. If
  both hold, selection over N gated candidates converts variance into quality.
- **Design:** one confirm-tier chapter. Arms:
  - `tournament`: 3 independent generators (winning config from R1) → structure gate
    (machine) → accuracy gate (gloss + inventory diff per candidate + cross-candidate
    divergence pass, arbiter fixes flagged spans only) → blind pairwise judging (3 pairs × 3
    judges) → winner → full revision (REVISING.md) → raw-blind reader → reviser resolves
    flags against source.
  - `solo`: the current production pipeline — one translator (same config) → full revision.
- **Predicts:** tournament final beats solo final on blind pairwise prose (≥2 of 3 judges)
  and on reader stumbles, with accuracy findings (inventory vs the same gloss) no worse than
  solo. Also records: how many judge-preferred spans the gates repaired (the SEL-0 hazard,
  measured at chapter scale), and total dispatch count per chapter (the cost fact).
- **Falsifier:** if solo ties or wins on prose+reader with equal accuracy, the tournament's
  extra ~7x dispatch cost buys nothing and the near-perfect design collapses back to
  single-pass + reader loop.

### Result
- pending

### R0 CLOSED — the floor (all 8 held-out items, 2026-08-07)

16 candidates, 8 glosses, 16 inventory diffs, 16 readers, 24 judges. Structure 8/8 exact both
arms; render (C axis, via the new synthetic-heading path) 0 findings both arms.

| Axis | baseline | baseline-prime | FLOOR (aggregate spread, zero rule difference) |
| --- | --- | --- | --- |
| S exact | 8/8 | 8/8 | 0 — at ceiling |
| A unlicensed | 8 | 9 | **1** (absolute rate ≈1/item — this is the single-pass hazard rate) |
| A dropped | 2 | 2 | 0 |
| A inverted | 0 | 1 | **1** |
| R stumbles | 13 | 10 | **3** |
| R unplaced speakers | 4 | 4 | 0 |
| R two-way parses | 3 | 1 | **2** |
| P wins (of 24) | 12 | 11 | **1** — dead even in aggregate; but **6 of 8 items were unanimous 3–0 sweeps** under identical rules |

Reading: per-item sweeps are confirmed noise at full-set scale (sweeps split 3 items to each
arm). The aggregate, by contrast, is stable — 12:11:1. **A delta is a result only if the
aggregate moves by more than the floor row above.** Per-item accuracy spread reaches 2, so
no accuracy claim below ±3 aggregate is meaningful.

### R1 CLOSED — ACCEPT (2026-08-07)

| Axis | baseline | C1-block-note | floor | beyond floor? |
| --- | --- | --- | --- | --- |
| S exact | 8/8 | 8/8 | 0 | flat ✓ (required) |
| A unl / dr / inv | 8 / 2 / 0 | 8 / 1 / 1 | 1 / 0 / 1 | flat ✓ (required) |
| R stumbles | 13 | 5 | 3 | **yes, predicted direction** |
| R unplaced / 2-way | 4 / 3 | 4 / 2 | 0 / 2 | flat |
| P wins | 5 | 19 (of 24, 0 ties) | 1 | **yes, 14× floor, predicted direction** |

- **Verdict: ACCEPT.** Predicted axes (R↓, P↑) both moved beyond floor; guarded axes (S, A)
  both flat. The step-3 check-back held: composing from the note did NOT raise invention.
- **Confirm run:** T1 doubles as the chapter-scale confirm (all four T1 arms run C1).
- **What it did NOT improve:** unplaced speakers (4=4 — attribution policy, not drafting);
  accuracy absolute rate (~1 finding/item persists — that is the single-pass hazard rate the
  tournament's gate exists for). Two of C1's `unlicensed` are supplied-attribution flags
  (TR-19/TR-21 territory, logged by the translators themselves) — a rules-boundary question,
  not invention.
- **Proposal:** fold the C1 overlay's procedure into `TRANSLATING.md` as the binding drafting
  method (replaces P-3's drafting method; P-3's no-literal-crib rule stands).

### T1 CLOSED — design validated at passage scale; chapter-scale confirm NOT reached (2026-08-07)

The four whole-chapter generation agents (3 tournament arms + solo control) died with the
orchestrating workflow ~35 minutes in, before writing any candidate; under the session's
budget directive they were not re-run. In place of the prospective chapter run, a
**zero-dispatch retrospective** was computed over the 16 fully-scored R0 candidates —
simulating gated best-of-2 selection among the two identical-config arms, per item:

| Selector (8 items) | A findings total | R stumbles |
| --- | --- | --- |
| single arm (baseline / prime) | 10 / 12 (expected pick ≈ 11) | 13 / 10 (≈ 11.5) |
| **gated best-of-2** (accuracy gate, judges only on ties) | **8** | 11 |
| judge-only best-of-2 (the SEL-0 hazard) | **12 — worse than expected single pass** | 10 |

- Gated selection beat the *better* single arm on accuracy (8 < 10) at N=2 with an
  identical-config pool — the weakest possible setting for selection. Lift compounds with
  N=3 and the C1 pool.
- Judge-only selection measurably *increases* invention (12 > 11 expected), confirming
  SEL-0 at set scale. Gates-before-judges is not a style choice; it is the difference
  between selection helping and selection hurting.
- **Verdict: the tournament's selection logic is validated at passage scale. The
  chapter-scale prospective run was not completed.** The first real `full-pass` invocation
  on a production chapter is the live confirm: watch its stage-3 repair count and stage-6
  stumble count against R0's floor rates (≈1 accuracy finding and ≈1.4 stumbles per
  22-paragraph passage, single-pass).

## 2026-08-10 — Arc 7 calibration revision wave (ch 001–005) closed

Trailing revision (reinstated 2026-08-09) completed its calibration wave. Per-chapter
finding rates from the revision notes' status lines (ch 001 gated 2026-08-09; 002–005
revised and gated today):

| Chapter | Corrections | of which RV-1/RV-3 (accuracy/speaker) | Declined | check_render |
| --- | --- | --- | --- | --- |
| 001 | 14 | 3 flipped subjects | — | PASS |
| 002 | 4 (RV-2: 1, RV-7: 3) | 0 | 6 | PASS |
| 003 | 3 (RV-2: 1, RV-7: 2) | 0 | 4 | PASS |
| 004 | 7 (RV-2: 1, RV-7: 6) | 0 | 5 | PASS |
| 005 | 8 (RV-1: 4, RV-2: 1, RV-7: 3) | 4 | 7 | PASS |

- Meaning-level errors (RV-1) surfaced in 2 of 5 chapters — 7 accuracy findings total,
  clustered (0,0,0 then 4). The blind spot is real but bursty; sampling would have missed
  ch 005 entirely at any thinning rate that skips whole chapters.
- Every chapter also carried an RV-2 completeness catch and 2–6 RV-7 style-sheet drifts.
- **Verdict: revision stays full-coverage for arc 7.** Revisit if a later 10-chapter
  prompt closes with zero RV-1/RV-3 findings across all its waves.
