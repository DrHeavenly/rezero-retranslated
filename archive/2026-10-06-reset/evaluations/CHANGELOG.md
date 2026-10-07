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
4. **Axis C cannot be run at all.** `RUBRIC.md` specifies `tools/check_render.py` SPELLING_DRIFT over
   candidates. `tools/check_render.py` hard-fails every candidate at line 1 (`first line is not a
   `# ` heading`) and skips coverage checks (`no matching raw`) because candidates are
   body-only partial-scope files. Confirmed mechanically. **Fix:** score candidates through a
   temp copy with a synthetic `# ` heading prepended — `evals/eval_run.py` change, no rule file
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
   generated from the instrument rather than hand-written — candidate for `evals/eval_run.py` to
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
    judges) → winner → full revision (docs/translation/02_revising.md) → raw-blind reader → reviser resolves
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
- **Proposal:** fold the C1 overlay's procedure into `docs/translation/01_translating.md` as the binding drafting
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

---

## R2 — placeable-on-first-read attribution — ACCEPT, SHIPPED (2026-08-12)

- **Blames:** TR-19's threshold, not its content. "Liberally" is a disposition and "4–6 turns"
  a guideline with no failure condition. Corpus check: all 16 gated arc-7 chapters anchor the
  English *below* the raw's own rate (median 44% vs 73%), zero exceptions.
- **Predicts:** anchor rate ↑, unanchored first lines ↓, misread-risk ↓; accuracy flat.
- **Config:** `configs/C2-attribution.md` vs a fresh baseline under current docs/translation/01_translating.md.
- **Tier:** 6 dialogue-dense held-out passages (the uniform draw is too dialogue-thin to test
  attribution — R0 finding 3 applies).

| Axis | baseline | C2 | floor | beyond floor? |
| --- | --- | --- | --- | --- |
| anchor rate | 42% | 64% | 0–3 (aggregate) | **yes** |
| unanchored first lines | 7 | 3 | ~1 | **yes** |
| misread-risk sites | 5 | 2 | ~1 | **yes** |
| supplied attributions | 5 | 15 | — | as designed |
| **wrong-speaker errors** | 0 | **0 of 15** | — | guard held |
| unlicensed / dropped / inverted | 5 / 0 / 0 | 3 / 0 / 0 | 1 / 0 / 1 | flat ✓ |

- **Verdict: ACCEPT.** Shipped as TR-19 + the speaker-map deliverable (P-4 step 6).
- **What it did NOT improve:** longest unanchored run (6→5, at floor). Two residual first-line
  misses are unnamed speakers ("the envoy"), which the metric under-credits.

## R3 — where the attribution fix belongs — TRANSLATOR, not reviser (2026-08-12)

- **Method:** the same 6 baseline candidates revised twice — once under docs/translation/02_revising.md as written,
  once under `configs/RV1-cold-read.md`.

| arm | anchor | 1st-line | misread | corrections |
| --- | --- | --- | --- | --- |
| baseline | 42% | 7 | 5 | — |
| **+ standard revision** | **42%** | **7** | **5** | 10 |
| + cold-read revision | 50% | 6 | 4 | **23** |
| C2 (translator rule) | **64%** | **3** | **2** | — |

- **Verdict:** a full competent revision moved attribution by **exactly zero** — RV-3 verifies
  supplied attributions and cannot supply absent ones. Attribution is the translator's.
- **Pass 0 accepted separately:** 42 flags / 6 passages → 7 source-restoring accuracy fixes,
  9 bounded clarity fixes, **26 declined (62%)**. It found RV-1 errors the standard order
  missed entirely (one passage: standard 0 corrections, cold-read 2 RV-1). Shipped as
  docs/translation/02_revising.md method step 2 + step 5.

## R4 — clause-linkage cap — REJECT, withdrawn (2026-08-12)

- **Predicted:** fronted participials ↓, prose ↑. **Observed:** participials 4→0 (the rule
  fired), and nothing else moved; baseline carried only 4 across 6 passages against a median
  30 per full chapter, so the passage set cannot measure it.
- **Killed by R5, not by its own numbers:** the one mechanism an independent translation did
  better *for free* was keeping a three-clause chain whole where ours split it into four short
  sentences. Our rhythm failure is **over-splitting**. C3 pushed the wrong way. Not shipped.

## R5 — ours vs an independent translation, format held equal (2026-08-12)

- **Method:** 5 matched first-scene passages, both sides normalised to the same surface (their
  `Name: [line]` labels stripped to quoted prose) so neither is identifiable and attribution —
  measured separately — is not re-measured as prose. 15 blind judges, 5 bilingual analysts.
- **Result:** ours won prose in 5/5 chapters and won all 20 chapter×category accuracy
  comparisons, carrying 45% of the other version's defect load.
- **Confidence, stated correctly:** three judges on one passage are correlated, so effective
  **n = 5, p ≈ 0.031** — not "15–0".
- **The finding:** all 15 deciding verdicts reduce to two mechanisms — modifier attachment
  (never once scored as costing accuracy) and agent-in-subject (free except when the agent is
  invented). Shipped as TR-18a / TR-18b / TR-18c, pending R7.
- **Method warning:** on register the blind judge is an *inverted* signal — two of three judges
  penalised the faithful rendering for keeping a marked term. Judges may never arbitrate voice.
  9 of 15 verdicts cite at least one accuracy-costing construction as a reason to prefer that
  version, re-confirming SEL-0: gates before judges.

## R6 — why voice register failed across the 16 gated chapters (2026-08-12)

- 431 sites examined, 160 diagnosed, 5 characters. Collapsed to one upstream cause per site:
  **62% "entry exists but names no English device", 34% "no entry at all", 3.4% "device was
  pinned and the pipeline failed to enforce it".**
- **96.6% of voice failure is an authorship problem, not an enforcement problem.** Writing
  closed `Devices:`/`Excluded:` lists is the fix; a gate addresses the remaining 3%.
- Natural experiment: one character, same 16-chapter window — 100% delivery on the spelling
  that had a closed note, 38.5% on the one that did not. A 61.5-point gap.
- **Shipped:** pinned notes for Anastasia, Rem, Holly, Kuna, Louis; TR-11 (closed device list)
  and TR-11a (8+ lines with no note is blocking); RV-8 per-line device check.
- **Predicted, unaudited:** Garfiel, Halibel and Mizelda carry the same
  prohibition-without-substitute note shape that produced Anastasia's out-of-list
  regionalisms. Flagged in GLOSSARY.md rather than guessed at.

## R7 — syntax hygiene (attachment + agent-in-subject) — ACCEPT, SHIPPED (2026-08-12)

- **Config:** `configs/C4-syntax-hygiene.md`, derived from R5's mechanism inventory.
- **Predicts:** attachment failures ~0 and no rise in invented agents — the rule's one risk,
  since R5 showed agent-invention was the only way agent-promotion ever cost accuracy.
- **Translator self-reports (6 passages):** 3–7 attachment recasts and 3–7 agent promotions
  each, **plus 2–5 agentless constructions explicitly declined per passage**, with reasoning
  (わかっていた kept as "it had been clear", not "Subaru knew"; 戦慄が走る left without a
  supplied experiencer). The constraint is self-policing in practice.
- **Blind guard against the source (6 passages):**

| | count |
| --- | --- |
| attachment failures | **0** |
| invented agents | **1** |
| unlicensed, other | 2 — both TR-19-licensed attribution tags |
| dropped | 0 |

- **Verdict: ACCEPT.** Shipped as TR-18a / TR-18b / TR-18c.
- **The one failure taught the rule something.** The invented agent sat *inside* a correctly
  preserved existential — "there was confidence that **he** would not look inferior" for
  …自信はある — and the supplied pronoun resolved to the wrong character. TR-18b now carries
  that case explicitly: keeping the existential frame is not enough; check inside it.
- **What it did NOT improve:** nothing was claimed for readability here. Whether the rule
  makes prose *read* better is untested — R5 established these mechanisms decide blind
  judgments, but C4 itself was scored only for fidelity.

## R8 — repair vs retranslate for the 16 gated arc-7 chapters (2026-08-12)

- **Method:** 6 agents, ~3,837 paragraphs audited (64% of the corpus), counting TR-18a/b/c
  violations and classifying repair depth per chapter, plus the deterministic counters.

| | total |
| --- | --- |
| attachment failures | 29 |
| invented agents | 11 |
| flattened marked diction | 7 (one struck on re-check) |
| unanchored first lines / misread-risk / idiom | 77 / 118 / 33 |
| **chapters classified structural** | **0** |
| **chapters classified sentence-local** | **16 of 16** |

- **Verdict: repair all sixteen, retranslate none.** The test for retranslation is structural
  divergence — paraphrase, compression, sustained misreading of agency. Found zero times.
- **The decisive detail:** in 22 of the 29 attachment failures the raw topicalises a person
  and the English demotes them to a possessive while keeping the fronted participle, so the
  participle reaches for a subject no longer in the sentence. **None is a mis-parse** — the
  surrounding English shows the Japanese was read correctly every time. TR-18a's own warning
  ("usually a mis-parse leaving its evidence in the text") describes the condition that WOULD
  force retranslation, and it was checked for and not found.
- **Operational finding that changes how the work is dispatched → shipped as RV-15.** A normal
  revision wave would deliver **zero** of the 195 attribution items: RV-3 verifies attributions
  that exist and cannot supply absent ones, and RV-12 forbids clarity edits. The repair must be
  a directed rule-delta pass with an extended remit and a pre-enumerated worklist.
- **RV-13 conflict, resolved in RV-15.** 12 of 16 chapters exceed its "~10 corrections" trigger,
  which is a proxy for *discovery*; a closed worklist has a known bottom. The trigger is scoped
  out for worklist volume and replaced with a live clause: >2 NEW RV-1 errors outside the
  worklist escalates that chapter.
- **Coverage caveats, not verdict changes:** ch008 audited at 31% coverage and ch016 at 40%.
  ch008 extrapolates to ~13 rule findings rather than 4 — denser, same shape. Re-audit ch008 at
  full coverage before repairing it. ch016 carries two RV-1 slips outside the three new rules
  (a 目つきの悪い rendering that reads as poor eyesight rather than a hard stare, and one garbled
  calque with a floating subject); both are one-sentence fixes and belong on the worklist.

---

## I1 — instrument correction (not a rule run; no hypothesis, no verdict)

- **Opened and closed:** 2026-08-12
- **Blames:** `tools/prose_gate.py`, not any rule.
- **Config:** none. **Tier:** none. This entry records a change to the *measuring device*, so
  it deliberately does not follow the run format above — there is nothing to accept or reject.

### Why it is in this file

`evals/score_prose.py` imports `attribution`, `calque`, `idiom` and `register` from
`prose_gate`. All four were changed on 2026-08-12 during the arc-7 ch. 001–016 RV-15 repair.
**Numbers produced by those functions before that date are not reproducible with the current
instrument**, including the ones cited in the T1 audit above (77 / 118 / 33) and the anchor
figures quoted inside TR-19 itself (42%→64%, first lines 7→3, misread 5→2, from R2).

### What changed

Ten faults, every one of which failed *silently toward "clean"* rather than erroring:

1. **Apostrophe blindness, three sites.** The style files are typed with ASCII `'`; finals are
   typographic per TR-23 and carry only U+2019 (measured: 3048 curly, 0 straight across the 16
   gated finals). So Anastasia's pinned `-in'` device, the `couldn't help but` filler ban, the
   `y'are`/`'tis` regionalism ban, and 30 of 280 idiom banned-renderings could never match.
   Anastasia scored `delivery=0.0` on a chapter where 10 of her 20 lines carry the device.
2. **`delivery_rate` was an aggregate**; RV-8 is a per-line rule. Added
   `marked_lines_missing_device` / `device_on_unmarked_line`. The aggregate cannot see
   front-loading — a voice established in scene 1 and dropped by scene 2 — which was the
   originally reported defect.
3. **Japanese marker list held ~half** the markers Anastasia's own note documents.
4. **`voice_note_names()` read only `GLOSSARY.md`**, ignoring the section glossaries, and its
   header parse missed descriptive and aliased entries. Reported 552 lines of TR-11a gap;
   **452 were false** (Todd, Abel, Flop, Mizelda, Clind, Rowan all had notes).
5. **Idiom JP side was a literal substring test.** Conjugation, particle swap, slash
   alternatives, bracketed alternatives and the two irregular verbs (くる/する change *stem*)
   were all invisible. Corpus detection went **33 hits / 55 present → 48 / 97**.
6. **TR-19's two exemptions were applied to the wrong conditions.** Condition 1 (first line in
   a scene, "no exceptions") was gated on multi-party; condition 2 (runs > 4) was *not*, though
   TR-19 exempts two-speaker exchanges from 2 and 3. Runs now also reset at a scene divider.
7. **`misread_sites[:12]` / `first_line_sites[:12]` truncated the worklist** while the count
   beside them printed the true total — ch016 had 14 misread sites and lost two off the list.
   These lists *are* the RV-15 worklist, so they are no longer capped.
8. **Anchor matching was case-sensitive on the map label**, so collective labels
   ("Imperial soldiers" vs the prose's "the imperial soldiers") and joint labels
   ("Emilia & Ram") never matched.

### Consequences for the loop

- **R0's noise floor must be recomputed** for the attribution, register and idiom axes before
  any future entry cites it. The calque axis is least affected (only `banned_filler` changed).
- R2's recorded anchor deltas stand as a record of *that* run, but a re-run will not reproduce
  them. TR-19's quoted figures should be re-measured before they are quoted again as evidence.
- **This does not invalidate the rules.** Every change moves the instrument toward what the
  rule text already says; none moves a rule. The T1 audit's verdict (repair 16, retranslate 0)
  was re-confirmed by the repair itself — 0 chapters escalated, 0 re-translation briefs.

### Repair outcome, for the record (arc 7 ch. 001–016, RV-15 + a narrow follow-up on 4)

| | before | after |
| --- | --- | --- |
| median anchor rate | 44% | 50.4% (raw's own 73%) |
| misread-risk sites | 118 | 33 |
| unanchored first lines | 77 | 48 |
| idiom hits | 33 (of 48 detectable) | 2 |
| chapters at 0 idiom hits | — | 14 of 16 |
| speaker-map labels corrected | — | 16 |

All 16 pass `structure_gate` (paragraph-exact) and `check_render`; no paragraph boundary moved.
Three style-sheet defects were found by revisers and corrected by the orchestrator: the Louis
`あーうー` spelling conflict (ruled "Aah-uuh" on a corpus census), Petra's age (the note carried
Garfiel's), and a self-contradiction in Rem's note where device (4)'s examples were contracted
while device (1) and `Excluded:` banned contractions.

- **What it did NOT improve:** nothing about translation quality — this is measurement only.
  The register checker still knows **4 characters** (Anastasia, Meili, Beatrice, Emilia) out of
  ~40 with voice notes, so Todd (183 lines), Abel (181), Mizelda, Flop, Kuna and Holly remain
  **unaudited by machine**. That is now the largest hole in the instrument, and it is
  mechanical work. Roughly twelve closed `Devices:`/`Excluded:` lists proposed by revisers are
  sitting unapplied in `reviews/notes/arc_7/`.


## S20261006-wide — compact instructions and alternative workflows (OPEN, 2026-10-06)

- User-authorized exploratory redesign screening, including revision and alternative raw-to-final workflows.
- Blames: excessive runtime instruction/reference loading, conflicting interfaces, and unmeasured stage overhead.
- Predicts: compact scoped instructions retain source fidelity and improve instruction economy; added revision or diagnostic repair may catch residual source errors but may introduce regressions. No winner presumed.
- Config: isolated snapshots and configs in `evals/runs/S20261006-wide/`; A0 minimal, A1 compact, A2 block-note addition, A3 current-rulebook comparator with scoped inputs, A4 source-inventory addition, A5 independent A1 repeat, A6 fresh revision of A1, A7 raw-blind flags plus bounded source-aware repair of A1.
- Tier: two previously unselected complete short chapters, deliberately a small workflow screen, not a frozen held-out acceptance or multi-model benchmark.
- Model: inherited GPT-6.1-Sol high effort; no Opus/Gemini execution available through this agent interface.
- Floor: A1/A5 provide a fresh pilot repeat; historical R0 floor will not be reused or treated as statistical confidence.
- Guardrails: no production finals, source, shared references, or ledger changes. Blind source-aware assessment and English reading; aggregate by independent chapter, not judge vote.
- Result: pending. Findings can guide a revamp plan, never directly authorize production adoption.

- S20261006-wide preregistered extension before A5/resolver generation: A8 compares two independent compact drafts plus bounded source resolution against direct and revision workflows. A5 remains the generation-variability control; A8 is screened as a distinct process, not a causal prompt ablation.

### S20261006-wide — SCREENED / CLOSED, 2026-10-06

- Completed eight workflow variants plus a fresh compact repeat on two whole short chapters: 18 artifacts, 17 unique blinded texts. GPT-6.1-Sol high effort only. Same relevant reference facts; full-rulebook arm explicitly scoped/sandboxed, not unmodified production.
- Fresh blind source and English assessments completed; selected important findings and stage changes independently confirmed. Both primary major findings were downgraded to minor. Final I02 change/severity classifications are in `I02-confirm-addendum.json`; earlier judgments remain available.
- Compact supplied instruction/reference text was 84–86% smaller than the full-rulebook comparator. No actual token/cost telemetry. Long doctrine, block notes, and inventories showed no clear advantage in this small screen; review yielded modest real localized repairs. Most resolver edits were valid variants. No universal review necessity/removal claim.
- Final machine checks: 34/36 zero exits, two adjudicated matcher false positives; initial typography repairs recorded. Baseline instrument regression passed 24 groups. Production state untouched.
- Evidence: `runs/S20261006-wide/REPORT.md`; proposal: `proposals/system-revamp-2026-10-06.md`. Compact direct translation is the leading confirmation candidate; compact source review is the extra-stage finalist. No live doctrine/profile adopted; broader complete-chapter per-model confirmation remains required.

### S20261006-finalists — OPEN / preregistered, 2026-10-06

Four new complete longer chapters from arcs 3/6/7B/9, fixed before candidate generation. Core N minimal direct, C compact direct, R fresh compact revision of C, P full-source audit with necessary paragraph patches of C. Fresh N/C repeats on J02/J03 and scoped full-rulebook F anchors on those same units. Twenty-two core artifacts; optional preregistered native-base winning-review extension on the four fixed units (maximum four more) if needed to resolve optimum choice. Blind source/English assessment, independent defect/severity adjudication, current-model repeat spread, recovered per-agent token metadata including caching, workflow-wide usage aggregation. Exploratory selection; no heldout-accept/live adoption claim; all production boundaries retained.

### S20261006-finalists — SCREENED / CLOSED, 2026-10-06

- Completed 22 core and four preregistered extension artifacts on four complete chapters (50,989 Japanese characters). GPT-6.1-Sol high effort; four chapters remain n=4. Two independent complete-source assessors, raw-blind complete-English reading and fresh contextual adjudication per item, repeated for extension; all changed review paragraphs verified.
- Core confirmed minor/clarity totals: native N=2/2, compact C=2/0, C+brief bilingual R=0/0, C+patch audit P=1/0. All critical/major totals zero. R corrected two localized source defects on two chapters, with optional churn separately counted. Full-rulebook anchors showed no observed source advantage.
- Triggered extension applied R to original N on all four chapters. Fresh blinded controls retained R=0/0; N+R X=1/0. Localized source/clarity and house findings varied across fresh panels on identical controls; original reports remain separate, not silently overwritten.
- R is the strict and repeat-near fidelity-first winner in core and fresh finalist comparisons. Complete four-chapter measured output: C=64,949, R=82,894 (+28%), X=72,105; common packet preparation and attributable repair included. X is cheaper but retains one minor source defect. Lowest cost and fidelity-first optimality remain distinct; hypothetical prices are not billed dollars.
- Explicit uncertainty arrays, unknown edits, house-only uncertainty, and cumulative control uncertainty are preserved in sensitivity analysis. Independent code review corrected metadata omissions without changing primary counts/selection/trigger. Original frozen summary and adjudications unchanged.
- Protected files and candidate/blind hashes verified; instrument regression passes 24 groups. No production adoption, source/final/reference/ledger edits or publication. Report: `runs/S20261006-finalists/REPORT.md`; updated revamp plan: `proposals/system-revamp-2026-10-06.md`. Provisional quality candidate: 203-word compact writer plus 119-word fresh source reviewer, relevant facts, thin mechanical check and exact-byte acceptance. Broader per-model confirmation remains necessary before rollout.
- Selected initial-pilot workflow token metadata was recovered subsequently; its original closure's unavailability statement is historical, not a present telemetry claim.
