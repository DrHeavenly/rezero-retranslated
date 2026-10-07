# Expanded GPT-6.1-Sol workflow screen — 2026-10-06

**Result: compact direct translation followed by one brief, fresh bilingual source check is the provisional quality winner.** This is C → R in the frozen experiment. It wins the four-chapter core comparison and remains ahead when reassessed against minimal drafting plus the same reviewer. It is the best tested choice under the preregistered fidelity-first rule, not a demonstrated universal or monetary optimum.

Recommended candidate process:

**Immutable Japanese + relevant reference facts → compact whole-chapter translation → brief necessary-only bilingual review → mechanical check/targeted repair → acceptance of exact final bytes.**

The experiments support extensive instruction and orchestration simplification. They do not support removing every independent source check. No production rules, finals, sources, references or ledger records were changed; no experimental output becomes a final.

## Scope and assessment

This expands the [earlier two-chapter screen](../S20261006-wide/REPORT.md), which also tested block notes, source inventories, English-only diagnostic flags and dual-draft resolution. Its results are background, not pooled into this run's comparable counts.

Four new complete chapters were selected before generation: Arc 3 chapter 20, Arc 6 chapter 80, Arc 7 chapter 54b, and Arc 9 chapter 40. They contain 50,989 Japanese characters and 1,063 body paragraphs. The B variant remains a separate source identity. The sample unit is **four chapters**, not 26 artifacts, paragraphs or judge votes.

All generation and assessment used actual GPT-6.1-Sol with high effort. No empirical Opus/Gemini results are claimed. All arms received identical scoped facts on an item. This does not test eliminating references or automated retrieval reliability.

| Arm | Actual process | Coverage |
|---|---|---|
| N | Minimal native translation instruction | Four chapters |
| C | Compact translation contract | Four chapters |
| R | C plus fresh brief bilingual revision | Four chapters |
| P | C plus full-source audit returning paragraph patches | Four chapters |
| F | Current 4,327-word rulebook, scoped facts and experiment adapter | J02/J03 |
| N2/C2 | Fresh N/C repeats before judging | J02/J03 |
| X | Original N plus the winning R review method | Four-chapter extension |

There are 22 core artifacts and four extension artifacts. F is an adapted scoped-rulebook comparator, not the entire unmodified production stack. Private planning was allowed; removing compulsory notes does not establish that internal planning was absent.

The compact writer contract is 203 words, reviewer 119, common output interface 149, and factual packets 633–975. On the paired F anchors, C's supplied contract/interface/facts total is approximately 78–81% smaller than F's rulebook/adapter/interface/facts total. Word counts are instruction-volume proxies, separate from measured tokens.

The [design](DESIGN.md), inputs and selection rule were frozen before judging. Each core item received two fresh independent full-source assessors, one raw-blind complete-English reader with shuffled pairwise comparisons, and a fresh bilingual adjudicator. The adjudicator verified the union of reports and **every** changed paragraph. Workflow labels, mappings and reviewer necessity claims were hidden. Original reports remain intact.

R corrected two C minor source defects, exceeding the fresh minor-repeat envelope of zero, and triggered the preregistered extension. Four fresh reviewers applied R to original N drafts without earlier findings. New opaque panels compared N, X and byte-identical original R controls, using the same complete assessment process. This exposes assessment drift rather than hiding it.

All eight panels have complete coverage. Adjudicators decided 89 reported records and verified 30 changed paragraphs; these do not increase n. Initial candidate bytes were frozen before uniform machine checks. Actual formatting failures received minimal repair; unsupported matcher flags received evidence-bearing exceptions. Findings were deduplicated into confirmed, rejected or uncertain. Preference is not a source correction.

## Core results

These are adjudicated observations, not a gold error rate. All four main workflows had zero confirmed critical or major source errors.

| Workflow | Minor source defects J01/J02/J03/J04 | Confirmed clarity defects | Confirmed house findings after diagnostic correction |
|---|---|---:|---:|
| N | 0 / 0 / 2 / 0 | 2 | 4 |
| C | 1 / 0 / 1 / 0 | 0 | 2 |
| C → R | 0 / 0 / 0 / 0 | 0 | 2 |
| C → P | 0 / 0 / 1 / 0 | 0 | 1 |

R corrected two localized C source defects on J01 and J03, without a confirmed introduced semantic/clarity defect. P corrected J01 but left the J03 defect. This favors the short reviewer process over the patch-only audit in this screen; output representation alone was not isolated as the cause.

R changed 11 paragraphs: two necessary-source components, 14 optional variations and one unknown component. P changed six: one necessary-source component, six optional variations and one unknown. Components and paragraphs differ because one paragraph can contain multiple changes. Necessary-only instructions did not make every edit necessary. Keep accurate wording and make changed-paragraph inspection easy.

Fresh repeats yielded descriptive aggregate envelopes of zero for critical, major and minor, and one for clarity. Strict zero-tolerance and the declared repeat-near rule both select R. This tiny repeat set does not validate equivalence margins or rare-error reliability.

F had one minor source defect across its two anchors, the same as C; R had none. F also had four house findings against C/R's two. The full rulebook showed no observed advantage here; it was not tested on J01/J04.

## Extension and evaluator drift

| Workflow in fresh panels | Minor source defects J01/J02/J03/J04 | Clarity defects | House findings |
|---|---|---:|---:|
| Original N | 0 / 1 / 1 / 0 | 2 | 6 |
| N → R, called X | 0 / 1 / 0 / 0 | 0 | 3 |
| Original C → R control | 0 / 0 / 0 / 0 | 0 | 0 |

X corrected one source defect and two clarity defects on J03 but left a source defect on J02. Its 13 changed paragraphs contained one necessary-source component, two clarity components, ten optional components and one unknown. No confirmed introduced semantic/clarity defect was found.

R remains the strict and repeat-near winner in the fresh panels. X is cheaper but not an observed quality tie under the frozen rule. C/P were not reassessed here: this confirms the core winner against the new challenger, rather than independently reranking every earlier arm.

Fixed N bytes received different localized findings between panels: the J01 clarity finding did not recur; a J02 minor finding appeared; J03's source/clarity classifications shifted. R retained zero source/clarity defects but its house count changed from two to zero. These are assessment/context differences, not generation variability or proof that earlier findings disappeared. Draft-repeat envelopes do not calibrate evaluator drift. Both records are retained separately.

Selected R still has an unknown J02 review change in the core audit, a source uncertainty in fresh J02, and a house-only uncertainty in J04. Hypothetical adverse scenarios charge unresolved source findings and unknown change paragraphs as minor or major errors, excluding house uncertainty. R remains selected. A separate cumulative-control scenario carries earlier unresolved N/R evidence forward on identical bytes; R still wins. These are conservative decision checks, not resolutions or confirmed errors.

## Actual measured workflow use

Usage comes from whitelisted cumulative local rollout metadata. U is uncached input, C cached input, O output including reasoning; reasoning is not added twice. Each complete workflow includes drafting, its review/audit, attributable mechanical repair and **one common reference-preparation charge**. C drafting is counted once within each C-plus-review workflow. Repeats, judgments and experiment coordination are benchmark overhead.

| Complete four-chapter workflow | U | C | O |
|---|---:|---:|---:|
| N | 317,340 | 2,676,096 | 53,593 |
| C | 396,649 | 3,954,688 | 64,949 |
| C → R | 520,196 | 5,041,280 | 82,894 |
| C → P | 552,856 | 5,211,648 | 79,525 |
| N → R, X | 499,349 | 4,039,936 | 72,105 |

R adds approximately **28% output, 31% uncached input and 27% cached input** over complete C for two localized source corrections. Excluding common preparation, its output premium is about 35%. X uses about 13% less output than R and less of both input components, but retains one confirmed minor source defect. N has the lowest usage; all main arms had zero observed critical/major defects. A fidelity-first winner and lowest-expenditure choice are therefore distinguishable. These data do not supply a monetary value for avoiding a localized error.

On paired J02/J03 anchors, author/reviewer-only usage, excluding preparation and grouped repairs, was:

| Paired author-stage diagnostic | U | C | O |
|---|---:|---:|---:|
| C | 78,047 | 601,472 | 20,971 |
| F | 147,375 | 1,884,928 | 45,218 |
| C → R | 129,520 | 932,352 | 30,187 |

F used about 2.16 times C's output and 1.50 times C→R's output without an observed fidelity advantage. This is an author-stage diagnostic, not an extrapolated four-chapter full-process cost.

Reference preparation used U=154,650/C=1,846,016/O=14,081. It must not vanish from raw-to-final accounting. Reliable scoped record selection/reuse are part of simplification: another agent repeatedly digesting large files can transfer the burden rather than remove it. Retrieval completeness was not ablated.

The selector prioritizes confirmed quality, then usage among repeat-near candidates. Its hypothetical U+c*C+o*O grid uses c={0,0.1,0.5,1}, o={1,2,4,8}; these are not actual prices. R wins all scenarios **within the quality-eligible set**, containing only R. It is not globally cheapest. Output-first tie-breaking is explicit, not monetary optimality. Cache/harness overhead affects measurements. Parallel durations cannot be summed as production latency; per-agent durations/calls are retained, and root coordination use is not isolated as workflow usage.

One completed N/J02 agent later performed unrelated C mechanical triage. Its original snapshot is charged to N and only its incremental reuse segment to C. No full-session double charge occurs. Selected earlier-pilot telemetry was subsequently recovered in `telemetry/prior-selected-workflows.json`; the old report's unavailability statement describes what was known then.

## Revamp decision

The proposed GPT-6.1-Sol quality default is the actual tested compact writer plus short reviewer, with one scoped packet and one mechanical check/repair interface. Keep review bounded to source-supported corrections and genuine confusion. Do not revive a long revision rulebook or add routine English polishing. Single-pass C remains a lower-cost alternative with the observed tradeoff of two localized defects. An absolute cost optimum needs a quality/expenditure objective.

Remove mandatory block-note outputs, semantic inventories, ordinary dual-draft resolution, whole-reference dumps, repeated attestations and duplicated instruction routes from the proposed routine path. The earlier screen supports those removal hypotheses; this run principally tests compact drafting/source review. Preserve canonical choices, relevant voice facts, source identity, paragraph/beat structure and honest exact-byte acceptance. A machine pass does not establish semantic accuracy.

The [revamp plan](../../proposals/system-revamp-2026-10-06.md) incorporates this stronger recommendation. Broader per-model confirmation and acceptance-migration safeguards still apply. Four purposive chapters, same-model assessment and no human gold oracle cannot establish universal optimality, professional accuracy, review necessity on every chapter, or transfer to Opus/Gemini.

## Reproducibility and protected state

`manifest.json` freezes sources/configs/references and trigger calculations. `scores/summary.json` and `scores/summary-extension.json` contain decoded metadata, selection, sensitivity and usage; `scores/summary-core-frozen.json` preserves the original result. `coordinator.py check Jxx [--extension]` validates upstream coverage; the two analysis scripts apply the frozen selector. Eligibility rests on those coverage checks and evidence-bearing mechanical triage, not just score-file existence.

Posthoc corrections are documented. Independent house verification rejected three overstrict J01 claims and separated an uncertain J04 dash claim; original adjudications remain unchanged. A coordinator source-body counting bug was corrected before judging using manifest counts. J03 extension blinding was recreated after mechanical repair; no assessor consumed the premature copy. Independent code review corrected omitted uncertainty arrays and house-only adverse counting without changing primary counts, winner or trigger. Separate cumulative uncertainty sensitivity preserves earlier unresolved control evidence.

Protected-state checks verify 1,613 original non-eval Markdown files and 427 snapshotted production/reference/instrument files unchanged, plus frozen source/reference inputs and core adjudications. Candidate and blind hashes are checked at closure. Instrument regression passes all 24 test groups. No publication or production migration occurs.
