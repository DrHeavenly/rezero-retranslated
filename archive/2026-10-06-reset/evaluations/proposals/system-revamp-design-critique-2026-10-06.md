# System revamp: independent design critique — 2026-10-06

Proposal only. No production rules, translations, glossary records, instruments, or ledger were changed. This critique inspected the prior audit, current dispatch/style/instrument documentation, status scripts, and site publication code without reading source chapters or translation prose.

## Recommendation

Make compact whole-chapter translation the provisional default; evaluate whether any additional quality stage earns its cost. Separate three questions: what information a translator needs, how the translator drafts, and whether another reader improves the result. A short prompt with better retrieval is not evidence that independent revision is unnecessary. Nor does a successful revision establish that the current long revision rulebook is necessary.

The strongest immediate changes are administrative: one contract, one reading policy, one check interface, explicit candidate/accepted/published states, and relevant references. These remove contradictions without gambling on model competence. Do not replace the old rule stack with a similarly elaborate preparation/retrieval/review stack.

## Six workflows worth comparing

All arms receive the same authoritative source, relevant reference facts, house conventions, and final machine checks. Different reference coverage would confound the process comparison.

| Arm | Raw → candidate → accepted translation | Question and selection criterion |
| --- | --- | --- |
| A. Direct | One translator produces a whole chapter, with ordinary source comparison and an English reread, then repairs machine findings. | Cheapest default. Select if additional stages do not reliably reduce important source errors or improve literary handling after accounting for new errors and total cost. |
| B. Delayed self-check | One translator drafts, then performs an explicitly separate source-based error search and narrow repairs within its existing context. | Does a prescribed extra pass add value beyond A's normal competence? Record confirmed errors removed and errors introduced, not reported edits. |
| C. Independent source reviewer | A fresh bilingual reader receives source and candidate, lists evidenced defects, and makes minimal repairs. No broad rewriting mandate. | Does independent attention fix errors A and B miss? Prefer when source-error reduction persists across chapters and models; measure needless changes and repaired-stage regressions. |
| D. Escalation | Start with A. An independent reader examines only declared ambiguous sites and objective risk triggers; full review is reserved for unresolved cases. | Can cheaper targeted review match C? Measure missed errors outside flagged sites and escalation frequency. Trigger design must be tested; the author's own uncertainty declarations alone are an unreliable detector. |
| E. Interpret then write | The translator first creates a short scene-level interpretation covering agents, action, withheld facts, and unusual devices; then writes and checks against the full source. | Is compact understanding scaffolding useful? Compare against A and the current block-note procedure. A skeleton must never replace the Japanese or become an invented ground truth. |
| F. Two drafts plus resolution | Two independent translators create candidates; a bilingual resolver uses the source to resolve substantive differences and chooses/patches one candidate. | Is diversity worth multiple complete generations? Retain only if it clearly outperforms C at comparable total budget. Agreement is not proof; the resolver must inspect disputed source sites. |

A whole-chapter versus scene-segmented comparison is an additional resource experiment, not automatically another quality stage. Segment only when actual output/context limits or demonstrated long-chapter failures warrant it. Avoid translating every segment with the full chapter and then hiring a full-chapter stitcher unless the measured benefit justifies the repeated input.

An English-only edit is a separate ablation for readability, never a source-fidelity substitute. Evaluate additions, lost ambiguity, flattened repetition, and register drift against Japanese after it runs. Avoid automatically appending it to all six arms.

## Minimal operational architecture

**Prepare:** Resolve chapter identity, verify source availability, select relevant names/voices/house conventions and bounded prior context. Emit one inspectable brief. Include reference provenance and allow targeted lookup when selection misses something. Missing Japanese aliases are a data problem; including every glossary section is not a solution.

**Translate:** One worker receives source, compact contract, and brief. It writes a candidate and a small result sidecar containing unresolved questions, new reference proposals, and any declarations required by exact checks. Machine-derived counts stay machine-derived. Workers do not edit shared state.

**Check and settle:** One coordinator-owned command runs the applicable checks, reports hard failures separately from advisory leads, and reruns after targeted repairs. Resolve shared term conflicts against the Japanese before accepting affected candidates. One coordinator writes settled reference entries. Additional review stages occur only under the workflow selected by evidence or explicit user request.

**Accept:** Record exact source/output hashes and the check profile. Move the candidate into its canonical final path only after success. A successful acceptance record means the selected process completed; its declared review scope must distinguish machine checks, translator self-check, targeted independent review, and complete bilingual review.

**Publish:** The site accepts only a final whose current bytes match a valid acceptance record. Editing it invalidates acceptance; rebuilding/deploying remains its own operation. Presentation speaker maps remain optional, hash-pinned metadata after prose editing.

### An important current inconsistency

`batch_status.py` treats a final's existence as completion. However, `lib/chapters.ts` and `lib/ifStories.ts` filter through `lib/publicationGate.ts`: publication requires a matching hash in `reviews/ledger.tsv`. `review_status.py` writes that ledger after validating revision artifacts. The ledger uses a 16-hex-character SHA-256 prefix. Thus a translator's completed draft and a site-publishable final currently have different acceptance mechanisms.

Introduce a generated translation-acceptance record rather than relabeling the historical revision ledger as machine evidence. Preserve historical review records. Store full source/output hashes, contract/reference/check versions, actual model/settings when available, and review scope; omit verbose transcript-like attestations. During migration, retain existing publication eligibility and explicitly map legacy acceptance. Never silently certify unreviewed old files. Status and the site must consult the same acceptance predicate. Do not make experimental directories publishable through filename discovery.

## Concrete file migration

* `AGENTS.md`: short task router, immutable-source rule, role permissions, canonical locations, and current acceptance semantics. `CLAUDE.md`: pointer to that router, without a second policy.
* `docs/translation/01_translating.md`: 500–800-word runtime contract. Preserve expanded explanations and incidents in a dated on-demand handbook, outside required reading.
* `docs/translation/README.md`: the one prepare→translate→check→accept workflow. `04_instruments.md`: on-demand tool catalog with exact write modes. `05_style_sheet.md`: short authority and ownership policy.
* Translation skills: execution adapters referencing one contract and one resolved input specification. Single and batch differ only in scheduling. Remove prompt copies, universal chapter-count caps, and automatic character thresholds; use actual session/resource budgets and wave checks.
* `GLOSSARY.md`, section glossaries, KB, false-friend/idiom files: preserve facts; separate lexical/voice records from operational decision history. Initially add stable record boundaries and Japanese aliases in the existing format. Do not require a database migration before obtaining the large context savings. Merge duplicates only with provenance and scope intact.
* `reading_notes/`: retain searchable continuity knowledge; reconcile retrieval policy. Prior-only context is the default. Exclude target/later notes from production translation unless an explicit, separately evaluated policy changes that boundary.
* `reviews/work/translation/<run>/<chapter>/`: candidate, generated brief, and result JSON. Keep all experiments under `evals/`; never copy them into final directories automatically.
* New generated acceptance state: consumed by unified status and publication code. Retain `reviews/ledger.tsv` for historical/explicit revision evidence. Existing checking scripts can remain behind a thin wrapper; deletion is not the objective.
* Revision/editing docs: retain as on-demand role instructions while the process experiment runs. Compress a winning role rather than loading its full historical rulebook by default.

## Check simplification without overclaiming

Hard checks cover decidable obligations: file/heading form, supported typography, structural mapping, declared repetition pins, and established spellings where applicable. Advisory checks identify suspicious voice, idiom, ratio, and attribution sites. Human/model source judgment decides those leads.

Equal paragraph counts do not prove equal meaning or even correct paragraph alignment. Translator-supplied speaker labels and repetition declarations are useful inputs, not independent semantic audits. Back-translation and model agreement are fallible probes. A green machine result must say exactly which invariants passed, without calling fidelity verified. Improve parser support rather than forcing awkward English solely to satisfy its quote-position assumptions.

## What the small same-model pilot cannot answer

It can discover contradictions, costly stages, promising alternatives, and concrete defect classes. It cannot establish quality preservation across Opus 5.5, GPT 6.1 Sol, and Gemini 3.8 Flash; estimate rare omission/spoiler failures; prove whole-arc continuity; establish segmentation limits; or choose universal thresholds. Same-model writer/reviewer/judge agreement has correlated blind spots and potential self-preference.

Follow with frozen per-model comparisons on independent complete chapters, including difficult and long cases, repeated generation, blinded source-based scoring, and separate English readability assessment. Track source errors by severity, literary effects, added/lost information, repair regressions, and complete input/output/tool cost. Match extra-stage budgets where feasible. Do not count judge votes as independent source items or pool models to hide one model's regression. Adopt the simplest workflow supported by each model's evidence; uncertainty should limit claims rather than recreate an elaborate mandatory pipeline.
