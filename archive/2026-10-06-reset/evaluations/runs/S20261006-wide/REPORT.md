# S20261006-wide — exploratory workflow screening

## Scope and method

Two complete short Japanese chapters (217 body paragraphs total) were translated through eight workflow variants plus a fresh compact repeat: 18 output artifacts, 17 unique blinded texts. All generation and assessment used inherited GPT-6.1-Sol high effort. This is not a held-out acceptance test, an unmodified full-production baseline, or an Opus/Gemini benchmark. No production rules, raw sources, shared references, finals, or ledger entries changed.

All drafting arms received the same source-specific reference packet and output interface. The full-rulebook arm received the frozen current translator rulebook, with explicit sandbox/scoped-reference overrides. Compact A1 used 711/793 supplied instruction/reference words for the two items, versus 4,970/5,052 for A3 (85.7%/84.3% less). Word counts exclude shared platform context, source, output, private reasoning, and extra-stage usage; actual token usage, latency, and billed cost were not available.

One fresh blind bilingual assessor and one fresh blind English assessor reviewed each item completely. Identical A1/A7 output on I01 was deduplicated so it received no extra vote. Independent confirmation checked selected important findings and all requested review/resolution changes. Assessment is same-model and fallible; counts are findings, not gold error rates.

## Primary blind observations

Source cells give critical/major/minor findings before severity confirmation. English cells give ordinal clarity (0–4) and confusion-flag count. Uncertain source readings are recorded separately in score JSON and are not counted as defects.

| Workflow | Source I01 | Source I02 | English I01 clarity/flags | English I02 clarity/flags |
|---|---:|---:|---:|---:|
| A0 Minimal native instruction | 0/0/0 | 0/0/2 | 4/0 | 4/0 |
| A1 Compact contract | 0/0/1 | 0/0/1 | 3/0 | 3/1 |
| A2 Compact + block notes | 0/0/0 | 0/0/2 | 3/0 | 3/1 |
| A3 Full current rulebook, scoped facts | 0/0/1 | 0/1/1 | 3/0 | 4/0 |
| A4 Compact + source inventory | 0/0/1 | 0/0/2 | 3/0 | 3/0 |
| A5 Fresh compact repeat | 0/1/2 | 0/0/2 | 3/0 | 4/0 |
| A6 Compact + bilingual revision | 0/0/0 | 0/0/0 | 4/0 | 3/0 |
| A7 English flags + bounded source repair | 0/0/1 | 0/0/0 | 3/0 | 3/1 |
| A8 Two drafts + source resolution | 0/0/0 | 0/0/1 | 4/0 | 4/0 |

**Severity confirmation matters:** the primary major findings in A5-I01 and A3-I02 were independently downgraded to minor. No reported critical/major finding remained independently confirmed after that adjudication. This does not prove that no important unobserved defect exists. A further local minor was found during confirmation; therefore zero primary findings is not a guarantee.

## What the added stages actually changed

| Process | I01 confirmed changes | I02 final confirmed changes |
|---|---|---|
| Fresh bilingual revision | 1 clarity repair; 1 valid variation | 1 source correction; 1 valid variation; 1 uncertain |
| Raw-blind flags then bounded repair | No flags; repair skipped; output identical to draft | 1 source correction |
| Independent drafts then source resolution | 2 clarity repairs; 10 valid variations | 1 source correction; 1 clarity repair; 17 valid variations; 2 uncertain |

Use `I02-confirm-addendum.json` for the final I02 classifications; it explicitly supersedes earlier severity and necessity judgments in `I02-confirm.json`. The source idiom repaired by revision and bounded repair was only a minor loss, and remained unrepaired in the two-draft resolved text. Most edits self-reported as necessary by resolvers were independently classified as valid alternatives. No source error was independently confirmed as introduced at the assessed changed sites. This assessment does not certify every remaining site.

The native and compact variants showed no clear inferiority to the full rulebook in this small screening. Explicit block notes and source inventories did not show a consistent advantage. Fresh review produced modest real benefits; these two items do not establish a mandatory review requirement or justify universal removal of review. English-only diagnostics missed localized source issues and cannot certify fidelity. The fresh compact repeat showed variation, limiting causal claims from one generation per arm.

## Mechanical findings and safeguards

Completed initial outputs were frozen under `initial/` before targeted repair. Two candidates required apostrophe normalization (75 and 80 ASCII apostrophes). Two contract failures were adjudicated as false positives for source-supported elongated address forms and were left unchanged. Final machine runs returned zero on 34/36 invocations; the two nonzero exits remain explicitly recorded as adjudicated exceptions. No unexpected mechanical failure remains.

The existing instrument regression suite passed 24 test groups. Production/reference/tool snapshot checks matched 18/18 recorded hashes, and git changes are confined to evaluation/proposal artifacts. Machine success is not semantic accuracy validation.

## Decision

Proceed with the proposed extensive governance/context cleanup. Confirm a compact direct translator as the leading candidate; retain compact source review as the most plausible extra-stage finalist. Keep block notes, inventories, reader-triggered repair, and two-draft resolution out of the proposed default unless broader per-model confirmation shows their value. No live procedure is adopted by this screening.

Confirm only finalists on preselected varied complete units and actual requested model families, with real usage/cost telemetry. Preserve source-sensitive checks and publication eligibility during migration. The main proposal gives implementation phases and decision limits.

## Reproducibility

- `manifest.json`: input, rule, reference, config, and tool hashes; model/settings and limitations.
- `configs/`: frozen generation and assessment instructions.
- `initial/`, `candidates/`: initial and final experimental bytes.
- `blind/`, `scores/*-blind-map.json`: opaque texts and withheld mappings.
- `scores/summary.json`: decoded primary findings and coverage.
- `scores/I01-confirm.json`, `scores/I02-confirm-addendum.json`: final independent confirmation evidence.
- `scores/mechanical.json`, `scores/mechanical-final.json`, `notes/`: initial checks, targeted repairs, final checks, and false-positive evidence.
- `scores/instruction-volume.json`, `scores/candidate-artifacts.json`, `scores/protected-state-check.json`: measured text footprint, artifact hashes, and unchanged-state checks.
