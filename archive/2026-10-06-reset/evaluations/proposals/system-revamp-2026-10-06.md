# Translation system revamp — 2026-10-06

**Proposal only.** This plan changes no production rules, sources, translations, shared references, or publication records. The user authorized broad isolated experiments, including whether revision and alternative workflows improve the raw-Japanese-to-final process. The initial pilot and expanded four-chapter finalist screen are complete; their evidence and limits are incorporated below.

**Recommended direction:** replace the current stack of overlapping instructions with one compact translation contract, one relevant reference packet, one execution/check interface, and one acceptance predicate shared by status and the site. Use whole chapters as the normal unit. For GPT-6.1-Sol, the provisional quality default is the tested compact writer followed by one brief fresh bilingual source check. That check earned its place through two confirmed localized corrections on two chapters; it remains a measured cost tradeoff and a proposal, not live policy or a proven requirement for every model.

**Determination:** the system loads an unnecessary amount of general translation doctrine and operational history for the capable models assumed in the request. Simplification should be extensive: target roughly 70–85% less routine non-source context, retire duplicated runtime policy, and remove compulsory intermediate artifacts without demonstrated value. Spend context on information the source cannot supply by itself: project-specific canonical choices, applicable voice behavior, necessary prior facts, and the output/check interface. Retain a short fidelity contract because natural fluency alone does not establish source accuracy.

## 1. The target experience

The user asks for a chapter or range. The proposed system resolves the exact Japanese source, prepares relevant names/voices/continuity, translates, runs the short source review selected by evidence, checks and repairs, settles genuinely new shared choices, and records acceptance. The site includes a final only when its bytes match acceptance at build/content-loading time. The user sees completion, material unresolved issues, and what verification actually ran.

```mermaid
flowchart LR
    J[Immutable Japanese source] --> P[Select relevant reference data]
    P --> T[Whole-chapter translation]
    T --> V[Brief fresh source review]
    V --> C[One mechanical check command]
    C -->|bounded findings| R[Targeted repair]
    R --> C
    C --> A[Settle shared choices and accept exact output]
    A --> F[Canonical final]
    F --> S[Site uses matching acceptance]
```

The source-review step is the provisional GPT-6.1-Sol finalist, not an adopted production default. Evaluation and experiments remain separate from production. This is a plan for the complete system, not merely a shorter translation prompt.

## 2. What is being simplified

The prior audit found 4,327 words in the translator rulebook alone and an illustrative 16,335 words of directed non-source input before own-arc notes. The digest retains whole unrelated voice and historical-decision sections. Active documents disagree about reading requirements, output permissions, stage ownership, and the meaning of completion.

The [complete Markdown audit](markdown-audit-2026-10-06/report.md) records the inventory and individual dispositions: 1,875 project Markdown files were mechanically inspected, with semantic review focused on 59 governance/reference documents. Raw and final bodies were audited mechanically rather than used as translation examples by the orchestrator; fresh experimental workers and assessors read the six selected complete sources across the two screens. Repository dependency/build directories were excluded from that project inventory.

Resolve these specific conflicts early: full-reference loading versus scoped-digest loading; obsolete DL-0040's stage mandate versus the active one-stage policy; final-only writes versus required internal sidecars; checks scheduled before their required metadata exists; and file-existence completion versus publication-hash eligibility. This cleanup is justified independently of literary-quality experiments.

Targets:

| Surface | Target |
|---|---|
| Root task router | Approximately 150–250 words, plus paths if necessary. |
| Standing translator contract | Approximately 200–300 words, based on the tested 203-word writer; separate short output interface. |
| Source reviewer contract | Approximately 100–150 words, based on the tested 119-word reviewer; no long review doctrine. |
| Ordinary worker reference packet | Approximately 300–1,000 words of relevant records. |
| Prior continuity | Usually none or 150–500 relevant words; targeted lookup remains available. |
| Exceptional device/site checklist | Short relevant subset; no routine full inventory dumped by default. |
| Ordinary worker non-source input | Roughly 1,000–1,500 words with relevant facts/interface in the tested screen; larger necessary continuity is explicit. Measure writer and reviewer separately. |
| Worker handoff | Status plus exceptions/proposals. Counts and check results are generated. |
| Process | Compact writer, one brief source reviewer for the selected quality profile, one mechanical check interface, exact-byte acceptance. Single-pass remains a lower-cost measured alternative. |

These are budget goals, not limits that license deleting necessary context. Do not shorten the Japanese source or remove an essential voice record to hit them. Measure tokens with the actual model's accounting during confirmation, rather than treating word counts as token measurements.

## 3. One authority for each kind of instruction

**Root routing:** `AGENTS.md` holds task selection, source immutability, allowed artifact locations, shared-reference ownership, and the active acceptance policy. `CLAUDE.md` points there. Neither teaches literary translation. Site coding, fetching, translation, and evaluation have different reading paths.

**Translation contract:** one file states source sovereignty; natural complete English; no invention or compression; supported grammatical inference; source withholding and ambiguity; meaningful register/person/tense/self-reference; paragraph/divider/beat structure; deliberate repetition; relevant established choices; house typography; source verification and coherent English. Instructions name exactly which output files the worker can write.

**Reference facts:** glossaries bind spellings, scoped source-equivalent choices, and applicable voice behavior. They do not define workflow. Superseded operational decisions move into dated rationale records. Each record has a stable boundary, Japanese aliases when possible, and scope; elaborate database migration is not required initially.

**Execution:** skills call one common prepare/translate/check/accept protocol. Single and batch workflows differ in scheduling, not in translation rules, reading lists, or copied worker prompts. Resource limits use available concurrency/output budgets and measured performance, not universal fixed chapter caps or character thresholds.

For a large batch, keep the coordinator on source identities, shared decisions, and generated status rather than loading every chapter pair. A one-off session can act directly as the translator. Make the role distinction explicit instead of combining an absolute prohibition on coordinator reading with an unexplained inline exception.

**Rationale and experiments:** incident reports, retired approaches, design arguments, and evaluation records remain searchable, but outside ordinary required reading. The new proposal must not grow a second overlapping doctrine stack.

## 4. Source and reference preparation

Resolve chapter IDs using existing reading-order data. Preserve A/B perspective suffixes, IF identity and multipart source ordering, and extras as distinct requested units. Missing source remains blocked; fetching is a separate operation. Never modify a fetched raw.

Prepare one inspectable packet containing relevant canonical spellings, address forms, the applicable voice state, any necessary prior continuity, and unusual device/repetition obligations. Retrieve whole records, not arbitrary lines matched against Japanese substrings. Record source/reference hashes and provenance without copying those details into prose-facing instructions.

Do not include unrelated cast, all historical decisions, all prior-arc digests, or target/later chapter notes. Provide an exact lookup route when a relevant fact is absent. Handle uncertain cast/referents conservatively: internal reference knowledge never licenses an early name in the English. A compact packet that omits a necessary distinction is not a successful simplification.

Existing Markdown can remain the reference store. First fix record boundaries/aliases and selection. Consolidate KB/glossary duplication only after scope-preserving comparison; do not erase useful distinctions or force every ordinary word into a mandatory translation table.

## 5. Translation and alternative quality processes

Whole-chapter direct translation is the provisional simplest workflow. The translator receives the complete Japanese source, the compact contract, and relevant data; it drafts natural English, compares against Japanese, and checks coherent English. Private reasoning remains the model's responsibility unless a tested procedure improves outcomes.

The experimental question is which additions help enough to justify cost:

| Workflow | Question |
|---|---|
| Minimal direct instruction + shared house/reference facts | How much does native competence deliver without the general doctrine? |
| Compact contract + same facts | Do a few project-specific fidelity reminders suffice? |
| Compact contract + block notes | Does explicit block-level understanding scaffolding still help? |
| Current full rulebook + same scoped facts | Does instruction length/procedure add value when reference coverage is held constant? |
| Compact contract + source semantic inventory | Is short source planning a better aid than many rules or detailed block notes? |
| Compact translation + fresh bilingual revision | Does an independent reader remove important errors the writer misses, and what errors does revision introduce? |
| Compact translation + raw-blind flags + bounded source repair | Can a cheaper diagnostic route improve coherence without full review? What source errors remain unflagged? |
| Two independent drafts + source-based resolution | Does generation diversity outperform one writer plus revision at comparable budget? Included in the exploratory pilot; confirmation still requires measured total cost. |

Do not merge drafting and revision experiments into one comparison and claim a causal mechanism. Screen workflows broadly, then confirm important component changes individually. A good compact writer does not prove revision unnecessary; a useful reviewer does not prove the existing long review rulebook necessary.

If independent revision wins on important source errors across varied chapters, the default may be compact translation followed by compact source review. If targeted review matches it on source fidelity with substantially lower cost, use triggers validated against missed errors outside flagged sites. If added stages merely produce preferences or new errors, keep direct translation. Resolve these questions separately for each actual model; do not impose the weakest model's extra scaffolding on every translator without evidence.

An English-only rewrite is a separate controlled ablation. It cannot certify source fidelity. Segmentation is a resource/long-chapter experiment: use scene boundaries when necessary, preserve chapter-wide device state, and avoid rereading the entire source in every small worker unless measurements justify that cost.

## 6. Checks that state exactly what they know

Expose a single command conceptually shaped as `translation check <candidate> --source <source> --profile <profile>`. Reuse current instruments behind a thin wrapper rather than replacing useful scripts wholesale.

The summary distinguishes:

1. **Exact/decidable checks:** supported Markdown/typography, source and output structure, wordless beats/dash counts, validated declared repetition pins, established spellings where unambiguous, required artifacts and hash validity.
2. **Source-judgment leads:** suspected subject/speaker problems, idioms, register, suspicious repetition, ratio, and parser-dependent attribution counters. They identify sites to inspect; they do not license rewriting solely to satisfy a counter.
3. **Unmeasured meaning:** semantic accuracy not assessed independently by the selected workflow. Never label a machine pass as faithful translation verified.

Run checks on the candidate before acceptance, after a repair, and after any shared-choice reconciliation that changes it. Capture initial defects, repairs and regressions separately. Counts remain machine-derived. Equal paragraph counts alone do not prove alignment or meaning; a merge and split can cancel.

Use deterministic tooling for context-independent representation fixes when safe, with an exact diff and recheck. Apostrophe normalization should not require another translator agent. Meaning-sensitive repairs still need source judgment. A known false positive is recorded with the exception and evidence; it is not disguised as a passing exit code or resolved by distorting prose.

Keep checking speaker data only if a selected check actually depends on it. It is internal, correctly permissioned data, distinct from optional presentation maps. Fix quote-position parser limitations before relaxing the corresponding supported format. Support source-sensitive exceptions with evidence, without normalizing every exception into a global ban or turning all warnings into forced edits.

## 7. Completion, acceptance, and publication

Code inspection adds a material finding to the prior Markdown audit: `batch_status.py` considers a final's existence complete, but `lib/chapters.ts` and `lib/ifStories.ts` filter through `lib/publicationGate.ts`, requiring a matching current hash in `reviews/ledger.tsv`. Recording that ledger currently requires revision-note artifacts. At inspection, 32 non-archive finals existed and only 24 matched publication hashes. This is evidence of inconsistent state definitions, not a reason to silently publish the other eight.

Adopt one state model:

| State | Meaning |
|---|---|
| Missing source | No available authoritative input. |
| Pending | Source exists; no completed candidate. |
| Working | A resumable candidate/run exists. |
| Needs repair/decision | A check fails or a material question remains unresolved. |
| Accepted | Output bytes match a generated receipt for the selected completed process. |
| Stale | Output bytes no longer match, or explicit source/reference reconciliation has revoked acceptance. |

Publication is a derived predicate: canonical final exists and has a currently valid acceptance. It is not a separate claim of independent semantic review. Status commands and the site must call the same predicate. A later edit invalidates local acceptance and presentation-map hashes. The current site gate runs at build time: deployed content updates through a rebuild, rather than continuously monitoring local files. Preserve that model; no runtime publication service is required.

Use one compact generated acceptance receipt with full source/output hashes, process/profile versions, relevant reference snapshot identity, actual model/settings when available, checks performed, and explicit review scope (`translator-self-check`, `targeted-source-review`, or `complete-source-review`). Do not rename the old revision ledger into machine evidence or hand-edit it. Preserve historical review records.

The initial implementation needs one receipt format and one writer: the common accept command. Eligibility checks the canonical identity, allowed receipt/run type, non-revoked acceptance, explicitly compatible acceptance policy, and exact current output hash. Source/reference hashes and model/profile settings remain compact provenance, without an automatic dependency-monitoring subsystem. Source immutability remains enforced at preparation; an actual corrected source or binding reference explicitly revokes acceptance through that same tool, then is reconciled before reacceptance. An unrelated reference addition must not invalidate accepted work. Policy/model versions do not retroactively unpublish every prior final unless a deliberate migration declares incompatibility. Keep this behavior covered by shared fixtures for the Python status tools and TypeScript site predicate.

A receipt can live beside its final as `<final filename>.acceptance.json`, containing format version, canonical identity/path, full output SHA-256, acceptance policy, kind (`legacy` or `production`), revocation flag, and the compact evidence record. Production evidence references its run/check results and actual review scope; legacy evidence references the frozen ledger path/hash pair. During transition, an existing receipt takes precedence and an invalid receipt cannot fall through to a matching old ledger row. Use the ledger adapter only for unmigrated paths, then retire that fallback after eligible-set parity is verified.

During migration, map currently eligible legacy finals to documented legacy acceptance without inventing a new audit. Keep stale/unaccepted files stale/unaccepted. Acceptance writes and canonical placement must be atomic or ordered so a crash cannot expose an unchecked file. Experiments remain under `evals/` and cannot become production finals simply by renaming or copying them.

Concrete migration rules:

- A legacy receipt is generated only for a canonical final whose current hash matches the latest existing ledger row. It preserves that eligibility and identifies the ledger evidence; unknown historical model/source/reference details remain unknown. Its scope is `legacy-eligibility`, not a newly performed source review.
- A new production receipt requires a production run, the resolved canonical source/final identity, exact source/output hashes, and completion of that run's selected checks/review scope. Accepted policy versions are explicit; supplying an arbitrary version string cannot bypass validation.
- The accept command rejects experiment/archive/test-render provenance and paths, mismatched chapter/part identities, and incomplete or stale runs. The site accepts only canonical outputs with valid legacy or production acceptance. A copied experimental candidate cannot acquire production eligibility through the migration utility.
- Freeze the currently eligible path/hash pairs, then migrate and compare them before switching the site adapter. Both paths and accepted bytes must remain identical; the eight currently unmatched finals receive no eligibility merely because they exist.

Compute the status labels from source/candidate/receipt/check facts wherever possible. Do not add a persisted state machine, workflow database, or live watcher to display them.

## 8. File migration and implementation order

| Phase | Work | Completion criterion |
|---|---|---|
| 0 — Freeze and measure | Snapshot active policy/inputs/tools; run the exploratory pilot and record limitations. | Reproducible inputs, config paths, model identity, initial and post-stage results; no production writes. |
| 1 — Remove contradictions | Shorten root routing; unify reading and write permissions; separate obsolete workflow decisions from lexical data; fix live paths. | Exactly one authority per policy; no incompatible mandatory reading/output instructions. |
| 2 — Prepare compact execution | Build the candidate contract and shared adapter in an isolated profile; implement scoped reference selection and one check profile. | Same relevant facts are supplied with much less context; single and batch dispatch use the same protocol. Production translation behavior remains on its existing profile pending phase 4. |
| 3 — Acceptance integration | Add generated acceptance records; align batch/review status and site publication; preserve legacy eligibility and historical ledger. | Existing eligible content stays eligible, stale content stays ineligible, edits invalidate acceptance, experimental artifacts cannot publish. |
| 4 — Confirm process choice | Run full-chapter, per-model comparisons and ablations; choose direct, targeted, or complete review based on net source-error benefit. | Quality/cost evidence supports the selected workflow; unsupported claims remain explicit. |
| 5 — Adopt and remove unused branches | After confirmation, activate the compact contract and selected process; compress retained role docs, move unused paths to history, remove duplicated prompts/check invocations. | Ordinary tasks load only their contract and relevant data; one maintained process per selected model/profile. |
| 6 — Roll out in waves | Start with a small new-production wave, verify acceptance and consistency, then expand. | No systematic defect propagates; each wave has accepted records and settled shared choices. |

Main edit map: `AGENTS.md`, `CLAUDE.md`, `docs/translation/README.md`, `01_translating.md`, `04_instruments.md`, `05_style_sheet.md`, both translation skills, `tools/style_digest.py` or its record-selection replacement, `tools/batch_status.py`, the check wrapper, `lib/publicationGate.ts`, `lib/chapters.ts`, `lib/ifStories.ts`, and generated acceptance state. Review role documents become compact on-demand instructions if that process wins. Update outdated eval paths and freeze config snapshots before reusable future comparisons.

Do not make repository-wide lexical changes, retranslate existing finals, or change source files as part of administrative migration. Preserve the site's current output-path conventions. Keep a migration checkpoint and switch acceptance adapters back if necessary; rollback must preserve real user edits.

After touching any instrument, run `python3 tools/test_instruments.py`, as the repo requires. Add meaningful checks for reference selection completeness/scope, acceptance invalidation, archive/experiment exclusion, multipart and A/B identity, and crash-safe acceptance. Run the applicable application checks/build after publication integration. Avoid tests that merely assert that a new instruction file contains chosen wording.

## 9. Evidence and rollout decision rules

The initial exploratory pilot used two complete short chapters; the expanded finalist screen used four additional complete longer chapters, including a B variant. Both used actual GPT-6.1-Sol high effort and cannot establish model-family comparisons or rare-error rates. Its independent compact repeat provides local variability, not a statistical confidence interval. English judges are blind to treatment names; source-aware assessors examine supported defects separately. Same-model assessment remains correlated and fallible.

Follow-up confirmation should include ordinary narration, multiple speakers, withheld names, marked voices, repetition, a long chapter, a parallel variant, and a multipart route, selected before generation. Freeze the contemporary full-process baseline and compact inputs. Run actual Opus 5.5, GPT 6.1 Sol, and Gemini 3.8 Flash separately with recorded settings; do not pool away one model's regression. Historical R0 noise figures are not reused.

Start with 8–12 complete, varied units per model. Compare the compact finalist with the frozen active baseline and only the most promising extra-stage alternative, rather than repeating this entire exploratory matrix. Repeat selected pairs to measure variability. Independently validate reference-packet coverage before blaming instructions for omitted reference facts. Extend the sample if important regressions or close results remain unresolved; zero defects in this small set would still not establish a rare-error guarantee.

Measure important source errors remaining, necessary corrections removed, new errors introduced, omitted/added meaning, literary device loss, register/withholding, first-read English clarity, structure and consistency, and complete generation/review/repair cost. Count independent chapters as experimental units; several judge votes do not create more source samples. Capture latency and usage from actual runner telemetry; file word counts are only instruction-volume proxies.

For default review, the criterion is repeatable net removal of source errors that readers cannot detect, at a cost worth paying. A count of edits alone is not evidence. For removing scaffolding, require no material fidelity regression in complete chapters. For acceptance migration, exact hash/state correctness is mandatory regardless of literary scores. Extend the sample when variability or inconclusive findings prevent a decision.

Operational confirmation limits should be frozen before the next run: start with eight complete units per model, extend once by four if necessary, then retain the active procedure if the evidence remains inconclusive. Adopt the compact finalist only with no new critical error, no worse confirmed major-error total than the baseline, no unresolved recurring treatment-linked defect, and no higher measured total model cost. Minor errors and clarity flags must be compared with fresh-repeat variability rather than counted as decisive single votes. An extra review stage needs independently confirmed net source corrections on at least two different units, no introduced critical/major errors, and a measured quality-per-cost comparison against the simpler finalist. These are conservative rollout thresholds, not a statistical proof; choose any tighter expenditure ceiling before generation. Do not keep expanding the experiment to obtain a preferred result.

The aim is the simplest process that meets the fidelity/English standard, with observable exceptions. A small pilot can identify useful hypotheses and obvious waste; it cannot justify a guarantee of professional accuracy or universal removal of independent review.

## 10. Pilot results

The [pilot report](../runs/S20261006-wide/REPORT.md) records eight workflows plus a fresh compact repeat, on two complete short chapters: 18 output artifacts and 17 unique blinded texts. Generation and assessment used GPT-6.1-Sol high effort. Each unique text received complete blind source comparison and complete blind English reading; independent confirmation examined important findings and the review/resolution changes. This is exploratory evidence, not a held-out acceptance or multi-model benchmark.

The compact contract used 711–793 words of supplied instructions/references, compared with 4,970–5,052 for the frozen full-rulebook comparator: **84–86% less supplied text**. Both received identical relevant reference facts. The comparator deliberately used scoped references and sandbox overrides, so this does not establish a win over the entire unmodified production stack. Execution telemetry was unavailable when that pilot closed. Selected-workflow token metadata was subsequently recovered in the expanded run; no actual dollar billing is claimed.

| Question | Observed result | Consequence for this plan |
|---|---|---|
| Does the full rulebook help? | No clear advantage over native/compact variants in these two items. Localized errors occurred with the full rulebook too. | Confirm the compact contract as the leading replacement; do not preserve long doctrine merely because it exists. |
| Are explicit block notes necessary? | No consistent source/clarity advantage over compact direct drafting. Private planning was not instrumented. | Remove compulsory block artifacts/procedure only after confirmation; leave useful private planning to the writer. |
| Is a source inventory a better intermediate representation? | No consistent advantage in this screening. | Do not introduce a mandatory Japanese-analysis stage or semantic schema. |
| Is fresh bilingual revision necessary? | Independent confirmation found one clarity repair on I01 and one source correction on I02; other changes were valid alternatives or uncertain. | Retain a compact source-review option and confirm its quality/cost benefit; universal necessity is not established. |
| Can English-only flags replace source review? | Zero flags on I01, one repaired localized source issue on I02; other local source issues were missed. | Treat flags as limited diagnostics, not fidelity certification or proven complete-review replacement. |
| Are two drafts plus resolution better? | Of 33 changed paragraphs, final independent classification found 1 source correction, 3 clarity repairs, 27 valid variations, and 2 uncertain changes. A local baseline idiom loss remained unrepaired on I02. | Keep this outside the proposed default. Self-reported “necessary changes” greatly overstated demonstrated corrections. |
| Does one generation settle the choice? | The fresh compact repeat differed in its defect profile. Two primary major findings were independently downgraded to minor; confirmation also found a missed local minor. | Preserve repeats, severity confirmation, and uncertainty; avoid treating assessor counts as gold error rates. |

The final machine runs returned zero on 34/36 invocations. Two remaining contract exits were adjudicated false positives for source-supported elongated address forms. Two initial typography failures needed 155 apostrophe normalizations in total. These results justify keeping useful mechanical checks, deterministic representation repair, and evidence-bearing exceptions. The instrument regression suite passed 24 test groups.

**Initial-pilot recommendation (superseded for finalist choice by section 12):** proceed with extensive cleanup of authority, reading paths, references, reports, and acceptance semantics. The leading production candidate is compact whole-chapter translation with source self-comparison and one check/repair interface. Compact independent source review is the extra-stage finalist for confirmation. Do not adopt mandatory block notes, semantic inventories, English-only polishing, or two-draft resolution on the strength of this pilot. Do not declare revision universally unnecessary from two short chapters.

The current production procedure remains unchanged. Before activating the new contract/process, confirm on varied complete units and the actual Opus 5.5, GPT 6.1 Sol, and Gemini 3.8 Flash configurations. The pilot supports a major simplification direction; it does not provide those other models’ empirical results or prove rare-error safety.

## 11. Concrete disposition of the current system

| Current surface | Proposed action |
|---|---|
| Root `AGENTS.md` and `CLAUDE.md` | Replace repeated translation teaching and historical policy with one short router and one pointer. |
| `01_translating.md` | Replace the numbered doctrine with the compact contract below; retain incident examples as optional rationale. |
| `02_revising.md`, `03_editing.md` | Keep outside routine reading. Replace retained source-review instructions with a short review contract if that process is selected. English editing stays an explicit user operation. |
| `04_instruments.md` | Replace the tool-by-tool mandatory-reading burden with the common command interface; move implementation details into tool documentation. |
| `05_style_sheet.md` | Reduce to reference scope, ownership, and conflict handling; move execution policy into the adapter. |
| Global and section glossaries, KB | Keep useful facts; remove workflow mandates from live records, consolidate duplicates, add reliable record boundaries and aliases. |
| `reading_notes/` | Keep as optional, provenance-bearing prior context. Supply only necessary earlier facts, never a blanket whole-arc dump. |
| Translation skills and their Codex mirrors | One shared worker protocol, two thin scheduling entry points; preserve the existing `.agents/skills` symlink to `.claude/skills`. No new mirror-generation mechanism. |
| `style_digest.py` | Replace whole-section aggregation with scoped record selection, preserving a lookup fallback for missing facts. |
| Packets, contracts, speaker/repetition sidecars | Retain only data used by selected checks or relevant literary constraints. Generate it once; remove duplicated inventories and unused attestations. |
| Instrument suite | Preserve useful checks behind one wrapper; describe limits, fix unsupported parser assumptions, remove repeated invocations. |
| Six-line reports and ritual declarations | Replace with generated status/counts and exceptional unresolved issues or new terminology proposals. |
| Batch caps and segmentation thresholds | Replace universal constants with resource-aware scheduling; use whole chapters until measured constraints require scenes. |
| Review ledger and publication gate | Preserve historical records, add explicit acceptance for the selected process, and share the acceptance predicate with status tools. |
| Legacy tournament skills and archive | Historical material only; no runtime discovery path or phrasing use. |
| Dialogue Assist | Preserve as optional presentation metadata requested after prose editing; separate it from translation acceptance. |
| Evaluation harness | Fix stale paths and freeze configs, inputs, model settings, and measurements. Keep a small repeatable suite; do not require an elaborate tournament for ordinary work. |

### Candidate writer and source-review contracts

Use the tested compact profiles as the starting point, rather than expanding them into another rulebook. The following writer contract is the actual tested C wording. Its last sentence scopes the writer's own responsibilities: the execution adapter separately dispatches R under the selected proposed profile. Output typography, paths and ownership live in one short shared interface.

> Translate this Japanese chapter into complete, natural literary English. The source alone governs the prose: preserve meaning-bearing detail, relationships, certainty, register, authorial oddity, and deliberate difficulty. Do not summarize, embellish, or import outside story facts into the translation.

> Read the whole source and the supplied relevant reference data. Resolve omitted subjects, number, and tense only as English requires and the scene supports. Preserve deliberate ambiguity, withheld identities, staged naming, meaningful person/tense shifts, self-reference, and address-form changes. Minimal speaker support is allowed only when it restores what the Japanese reader could recover; never reveal an identity early or invent action/tone.

> Preserve paragraph/divider/beat structure, suspended utterances, and purposeful repetition with its count and wording. Ordinary recurring words can vary where their senses or functions differ. Translate idioms at their contextual meaning and register; retain imagery the author activates. Keep unusual source diction unusual.

> Apply supplied names, terms, and relevant voices only where the present source supports them. The source wins conflicts. Compose natural English, verify it against the source, and read the English for coherent speakers, references, and grammar before finishing. Flag a genuine unresolved issue in your notes; do not guess confidently. No prescribed intermediate notes or separate review stage.

The separate reviewer receives the source, the same scoped facts and one draft. The tested R profile begins:

> Read the English first for genuine confusion, then compare every paragraph against the Japanese. Correct source-supported mistranslations, missing or added meaning, incorrect subjects/speakers, register or uncertainty drift, and broken devices. Retain the draft's accurate natural English. Do not polish for preference or force a quota of defects.

Its handoff is a copied candidate with minimal corrections and exceptional uncertainty. Preserve a generated diff for inspectability; do not require a narrative defense of every valid sentence. The experiments found optional churn despite this instruction, so restraint needs confirmation rather than being assumed. The original profiles and their shared interface remain frozen under `evals/runs/S20261006-finalists/configs/`.

### Shared worker protocol

The adapter resolves one source identity and hashes it, selects reference records, supplies one contract/profile, and assigns one candidate path. The writer returns that candidate and exceptional questions. Under the provisional quality profile, the adapter dispatches one fresh short source reviewer; it then runs the selected mechanical checks, sends only actionable findings for bounded repair, reconciles accepted shared choices, reruns checks after changes, and records acceptance of the exact bytes. Batch scheduling wraps this protocol without another set of translation instructions.

The reference packet can initially remain Markdown with explicit sections for canonical names/terms, relevant voice/address behavior, necessary prior context, and source-specific obligations. A small metadata record stores source ID, record provenance, hashes, and profile identity. Do not add a database, retrieval agent, or extra generated synopsis until a demonstrated problem requires it.

Material uncertainty means the translator cannot choose a source-supported English reading or reconcile a binding choice. Intentional authorial ambiguity is preserved in the prose and does not itself block acceptance. A new shared term needs one source-supported scoped decision; it does not justify rerunning an entire chapter or expanding the standing contract.

## 12. Expanded finalist result and resulting decision

The [expanded report](../runs/S20261006-finalists/REPORT.md) records 26 artifacts on four new complete chapters, with two independent full-source assessors, one raw-blind English reader and an independent contextual adjudicator per item, repeated for the preregistered extension. Every changed review paragraph was checked. The selection rule and maximum extension were fixed before judging. Four chapters remain n=4; the earlier two are background, not a pooled gold benchmark.

**There is now a clear provisional fidelity-first winner: compact C drafting plus brief R source review.** Core C had two minor source defects on two chapters; C→R had none confirmed and no confirmed clarity defect. A patch-only audit left one defect. Minimal drafting plus R was 13% cheaper in output tokens but left one minor source defect in the fresh finalist panels. The byte-identical C→R control retained zero source/clarity defects in those fresh panels. All main processes had zero confirmed critical/major errors, so the evidence does not prove that review is required to avoid material errors or identify an absolute monetary optimum.

| Process | Confirmed minor source defects | Complete four-chapter measured output tokens |
|---|---:|---:|
| Compact single pass C, core panel | 2 | 64,949 |
| Compact plus short R, core and fresh finalist panels | 0 | 82,894 |
| Compact plus patch audit P, core panel | 1 | 79,525 |
| Minimal plus R, fresh finalist panels | 1 | 72,105 |

These usage totals include common factual-packet preparation and attributable mechanical repair; they are not dollar prices. R adds about 28% output and 31% uncached input over complete C. On two paired anchors, the full-rulebook author used about 2.16 times compact direct output, and 1.50 times compact-plus-review author/reviewer output, without an observed source-quality advantage; that diagnostic excludes shared preparation and grouped repairs. Do not extrapolate it as a full four-chapter monetary comparison.

This strengthens the simplification decision while retaining one useful safeguard: replace thousands of instructional words and mandatory intermediate artifacts with the tested 203-word writer, 119-word reviewer, 149-word interface and relevant facts. Use one human-understandable path from raw to accepted final. Source review has a demonstrated small-sample quality benefit; a long revision stage or routine English-polishing stage does not follow from that finding.

The packet preparers themselves consumed 14,081 output tokens, plus substantial cached/uncached input. Prioritize deterministic scoped record selection and reuse so pruning writer context does not merely shift work to another agent. No-reference drafting and automated packet completeness were not tested; preserve useful factual context.

Fresh judges disagreed with earlier localized findings and house interpretations on fixed bytes. The original records and unresolved evidence are retained; zero confirmed errors is not certification. Both strict selection and conservative unresolved-source/change scenarios retain C→R, but price-grid wins are conditional on its quality eligibility. Compact direct C remains the lower-cost alternative with a visible localized-quality tradeoff. The rollout requirements in section 9 still apply before activation, especially confirmation against the active baseline and testing actual Opus/Gemini separately. All live production rules remain unchanged.
