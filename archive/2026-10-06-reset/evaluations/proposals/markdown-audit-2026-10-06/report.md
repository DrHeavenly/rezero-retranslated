# Re:Zero translation context audit — 2026-10-06

**Determination: the system loads substantially more instruction and general reference material than the task requires. Simplify the runtime system aggressively, while preserving chapter-specific facts, consistent spellings, literary constraints, and useful machine checks.**

Under the user's premise that the translators are Opus 5.5, GPT 6.1 Sol, and Gemini 3.8 Flash, teaching general translation competence repeatedly is a poor default. Those models still need the project's particular choices and information they cannot safely infer from one chapter. The distinction is between teaching the skill and specifying this assignment. Much of the current stack mixes the two, along with historical explanations and operational policy.

Recommended design target: **500–800 words of standing translator instructions**, down from 4,327 words in the current translator rulebook alone: an **82–88% reduction**. Aim to reduce the ordinary chapter's **total non-source input by approximately 70–85%**, using selective reference retrieval. This second percentage is a proposed budget, not a measured quality-preserving result. Especially difficult chapters may need more local context. Do not shorten the Japanese source to meet that budget.

Confidence is high that contradictory instructions, duplicated procedures, and irrelevant reference sections should be removed from the runtime path. Confidence is lower about removing particular drafting or voice procedures. The repo has evidence supporting some of them, but no identified controlled comparison of the current full stack against a compact stack on the three assumed models.

**1. Scope and method**

I inventoried and mechanically scanned **all 1,875 project Markdown files**, including hidden skill files, gitignored root archives, and the nested `final_chapters/archive/` directory. Total file size: **61,752,316 bytes**. Of those, **1,626 are Git-tracked**. Third-party dependencies and generated infrastructure in `node_modules`, `.next`, `.git`, and `.vercel` were excluded. The `.agents/skills` directory is a symlink to `.claude/skills`; it is one physical instruction set, not an additional duplicated set of skills.

The accompanying inventory has one row per file, with its role, size, character and word counts, content hash, instruction markers, rule references, link results where applicable, and audit scope. Exact duplicate detection found 58 groups containing 123 redundant copies. Most are saved data or evaluation copies; duplication on disk does not establish repeated context loading.

Detailed findings concern the active instructions, dispatch prompts, shared-reference design, evaluation evidence, and documentation consistency. Source chapters and translation bodies were processed mechanically without loading their prose into the model's context, following the repo's orchestration restriction. This is **not a bilingual or literary-quality audit of every translation**. Historical designs were examined as evidence, not adopted as instructions. No spoiler-bearing story details are reproduced here.

| File role | Markdown files | Loading implication |
|---|---:|---|
| Japanese source data | 783 | The assigned source is necessary; the corpus is not worker context. |
| Source reading-order index | 1 | Resolve the requested file mechanically; do not read the entire index for an ordinary chapter. |
| Published translation data outside archive directories | 32 | Outputs, not standing instructions. |
| Historical archives, including 90 nested archived finals | 339 | No default translation context. |
| Continuity reference data | 153 | Retrieve relevant prior information; do not load the collection. |
| Governance, instructions, and design documents | 52 | Only a small task-specific subset should govern a worker. |
| Shared style references | 7 | Relevant entries matter; whole-file loading is the main avoidable burden. |
| Evaluation artifacts | 233 | Offline evidence, not production reading. |
| Historical review evidence | 191 | Targeted defect/history lookups only. |
| Working briefs and findings | 6 | Experimental/task-local material. |
| Working translation data | 67 | Intermediate data, not doctrine. |
| Site comparison data | 11 | Live site data, not a translation reference. |

The large corpus itself is not the problem. **A file existing does not mean an LLM receives it.** I traced what instructions tell agents to load and measured selected tools' actual output. I did not have complete worker execution traces, model usage logs, or per-model token accounting. The load estimates below are therefore documented dispatch requirements and measured tool-output sizes, not a claim about every historical agent's actual behavior.

**2. Measured context burden**

Words below are simple whitespace counts, not model-specific tokens. Token counts would differ across the three model families, especially for Japanese. Counts include the complete named documents exactly as they exist at audit time.

| Ordinary Arc 7 worker input | Words |
|---|---:|
| `docs/translation/01_translating.md` | 4,327 |
| `GLOSSARY.md` | 4,582 |
| `glossary/arc_7.md` | 2,924 |
| `REZERO_KNOWLEDGE_BASE.md` | 1,490 |
| Subtotal directed by full-reference reading instructions | **13,323** |
| Immediately preceding arc digest | 795 |
| Chapter 1 packet output | 676 |
| Chapter 1 contract output | 1,541 |
| Illustrative pre-source total | **16,335** |

That total excludes the Japanese source, the own-arc note sections, the dispatch prompt, inherited repo instructions, additional tool results, and the emerging English draft. The section glossary also points to applicable cast notes in the IF glossary. Reading that whole additional file would add another 1,608 words, although the pointer can be satisfied by scoped reading.

The runtime load is not merely the translator rulebook. Shared reference prose is the larger component. The global glossary contains **2,361 words of voice notes** and **1,542 words of standing decisions**. Together, those two sections account for approximately 85% of the glossary's words. Most are unrelated to any given chapter.

I ran the packet, contract, and digest on six existing sources, capturing only output counts for this audit:

| Source | Style digest words | Packet words | Contract words |
|---|---:|---:|---:|
| Arc 1, Chapter 1 | 4,484 | 254 | 367 |
| Arc 6, Chapter 55 | 5,395 | 536 | 1,408 |
| Arc 7, Chapter 1 | 6,109 | 676 | 1,541 |
| Arc 7, Chapter 8 | 6,178 | 750 | 1,791 |
| Arc 7, Chapter 70 | 4,952 | 449 | 925 |
| Sloth source file | 4,956 | 263 | 746 |

All 18 read-only invocations exited successfully. These measurements validate output volume, not translation quality or tool completeness.

The six style digests range from **29,941 to 40,345 characters**. They are not small chapter briefs. In the Arc 1 example, the digest includes 66 bold bullet entries, unrelated IF-variant voice notes, and the obsolete pipeline decision discussed below. A short chapter receives almost as many words of style material as the complete global glossary.

There is also a good existing constraint: **all 12 continuity digests satisfy their 6,000-character limit**. Their actual lengths range from 4,903 to 6,000 characters. That mechanism is working. The remaining problem is deciding which information to retrieve. Arc 7's detailed notes have 154 second-level blocks, with a median block size of 6,216 characters and a maximum of 16,858. This measures note blocks, not necessarily one block per chapter. A vague instruction to read the recent stretch can still add substantial context unless exact boundaries are supplied.

**3. Concrete findings, ordered by impact**

**F1 — The selective-reference policy is not implemented by the translation prompts. High impact; directly established.**

`05_style_sheet.md:40` says not to hand over the full sheet and directs dispatch to generate a chapter-specific digest. The single-chapter skill at lines 11–15 and batch translator prompt at lines 56–65 instead direct the worker to read the global glossary, section glossary, and KB. The batch prompt subsequently says the KB should be targeted, creating ambiguity inside the prompt itself. `04_instruments.md` documents the digest for dispatch, but the normal batch loop does not perform that step.

Recommendation: one authoritative input specification for the worker. Supply selected entries and allow targeted lookup on misses. Remove whole-file reading requirements. This is a documentation and retrieval correction, not a weakening of fidelity.

**F2 — The existing digest preserves too much and can miss useful entries. High impact; implementation inspected and volume measured.**

`tools/style_digest.py` keeps entire sections whose heading contains `voice`, `typograph`, `house`, or `standing`. It scans every section glossary, not merely the assigned section. This imports whole unrelated voice sections and historical decisions. Its docstring still describes a different role than the current translation-dispatch documentation.

The alternative branch matches Japanese terms literally against individual lines. Established English name entries without a searchable Japanese key can be omitted; entries whose relevant term and explanation are on different lines can be fragmented. A name's spelling and voice may not share a Japanese search key. Thus simply enforcing today's digest requirement is insufficient.

Recommendation: retrieve complete records keyed by Japanese aliases, established referents, section, and applicable character/voice state. Include voices for the chapter's relevant cast, plus live terminology and exceptional devices. Keep source-based safeguards against revealing identities in the prose. Selection may conservatively include an uncertain relevant entry; it should not import all voices as a fallback.

**F3 — A binding glossary decision contradicts the active pipeline. High impact; directly established.**

`AGENTS.md:14–16` makes the translator's draft the deliverable. `GLOSSARY.md:115`, DL-0040, still imposes a mandatory two-role publication sequence. The glossary is explicitly binding and is required reading. The conflicting decision also survives into the generated style digest, so it is not safely isolated historical text.

Recommendation: only one file defines the active workflow. Move historical workflow decisions out of the runtime glossary or mark them superseded. The glossary should bind current lexical/voice choices, not restate operational policy. Adding another warning on top would perpetuate the problem.

**F4 — Output permissions and check order are internally inconsistent. High impact; directly established.**

The translator self-check requires a speaker JSON artifact at `reviews/speaker_maps/...`, but the rulebook's last line permits only the single translation output file. The batch prompt repeats that restriction. The single-chapter skill tells the agent to append glossary decisions and then prohibits editing any other file. This forces the agent to resolve contradictory permissions before completing ordinary work.

The prose-gate command appears before the step that creates the required speaker map. The self-check numbering is `4`, `4b`, `4a`, `5`, `6`. A sequential reading reaches a required gate with its prerequisite missing. The map is a legitimate internal checking artifact; the two different map purposes are not inherently redundant. Their ownership, allowed writes, and dependency order need to be stated once.

Recommendation: explicitly permit the final and its checking sidecars; the coordinator owns glossary changes. Create prerequisite artifacts before checking. Keep task status short and put detailed declarations in structured data.

**F5 — Instructions repeatedly respecify a native skill. High impact; design judgment supported by duplication.**

The translator rulebook has seven professional-core principles and 32 defined TR identifiers, before its procedural substeps. Fidelity is restated across P-2/P-5/P-6/P-7, TR-1–4, TR-6/8, TR-12a/b, TR-17, TR-18a–c, and TR-19/20, with substantial examples and incident histories. Most of the core obligations can be retained in a much shorter contract.

The distinction matters: source paragraphing, special quote treatment, honorific policy, consistent names, exact deliberate repetition, and withholding are assignment-specific choices. General injunctions to use grammatical English, understand an idiom, attach modifiers correctly, and avoid inventing details do not each need a miniature essay for the assumed models.

Recommendation: preserve those obligations, consolidate their wording, and move explanations and examples to an on-demand handbook. Retain a brief reminder about subject inference because this corpus's documented failures make it more useful than generic grammar instruction.

**F6 — Required reading has several incompatible definitions. Medium/high impact; directly established.**

`AGENTS.md:34–45` first prescribes four translation documents, then says each agent reads only its own rule file and applicable style sheet. `CLAUDE.md:15` exempts the coordinator from the translator rulebook. The translation skills have their own reading lists. `reading_notes/README.md:27,70` prescribes every prior arc's digests, while the active translator rule and batch prompt prescribe only the immediately preceding arc plus targeted earlier lookup.

Recommendation: root instructions should route by task/role. A translation worker gets its contract and task inputs. A coordinator gets paths, state, dispatch, and checks. Site work should not begin by loading a translation rulebook. Prior continuity should be bounded and task-specific, with retrieval available when the local source depends on earlier information.

**F7 — Reporting requirements exceed their dispatch contract. Medium impact; directly established.**

The six-line report requires supplied-speaker evidence, counted-run declarations, ambiguities, new terms, and defects. The rulebook additionally requires per-speaker voice-device counts, proposed missing voice notes, and idiom proposals. The fixed prompt is not a complete interface for those required artifacts. A single numbered line can grow arbitrarily long, so six lines is not a reliable budget.

Recommendation: generate machine counts automatically; store detailed declarations in one small structured sidecar; return only status, check results, exceptions, and proposals. Self-attestation is not independent evidence that semantic checking happened. It can support accountability, but does not convert a model's statement into an audited fact.

**F8 — Check ownership and hard-failure semantics are unclear. Medium/high impact; code and docs inspected.**

The batch wave gate explicitly repeats only structure and rendering checks, while translator self-checks also require contract and prose checks. The docs describe two hard gates, yet the additional tools can exit nonzero and block a chapter. Broad statements that every number is merely advisory are misleading when the same tool enforces exact pinned rules.

Recommendation: one check command or coordinator-owned check profile should call the relevant existing tools and summarize verified coverage. Distinguish exact invariants, declared literary repetitions, heuristic leads, and unmeasured semantic accuracy. Equal paragraph counts do not prove correct paragraph alignment: a merge and a split can cancel, and meaning errors can pass every exact counter. Do not discard useful underlying scripts merely to make the command surface shorter. Successful checks need only return a concise summary; detailed coordinates are for repair.

The machine gate is cheap computationally, but calling it zero-token is only accurate for its internal computation. Inputs, outputs, declarations, and repair work still consume model context and effort.

**F9 — Some literary constraints exist to accommodate the parser. Medium impact; directly established.**

TR-19 at lines 293–299 forbids dialogue tags before the opening quotation mark because tooling keys on quote-opening paragraphs. That is a parser constraint embedded as a translator rule. It narrows ordinary English attribution choices to prevent metadata desynchronization.

Recommendation: separate literary fidelity from parsing needs. Eventually make the tooling recognize supported attribution forms or use stable paragraph identifiers. Preserve the current supported format while the parser depends on it; deleting the rule alone would break checking. This is a conditional implementation simplification, not an immediate instruction to use unsupported formatting.

**F10 — Voice state is valuable; exhaustive per-line English device policy is not automatically justified for every model. Medium impact; mixed evidence.**

Distinct voices, established address forms, and exact recurrent spellings have cross-chapter value a fresh worker cannot reconstruct consistently. The repo's voice failure analysis is a reason to keep concise character-specific guidance. It is not proof that every Japanese politeness marker requires a particular English tag, every available contraction must be expanded/contracted, or every unmapped character with eight lines must block an otherwise complete translation.

Recommendation: retain settled devices and exclusions in relevant voice records. Evaluate alternative natural-English realizations before changing them. Treat the eight-line threshold as a policy choice rather than a linguistic fact. Permit a concise proposal for a missing voice record without importing a new mini-rulebook. Current pinned devices remain binding until a tested replacement is adopted.

**F11 — Old measurements do not validate the current full stack on the assumed models. High impact on the decision; directly established limits.**

R1 records fewer stumbles, 13→5, and a 19–5 blind prose preference for block-note drafting across eight held-out passages. That supports retaining or compressing the procedure pending a new test. It does not show that the whole 4,327-word doctrine, all reference loading, or mandatory elaborate notes are necessary.

The claimed whole-chapter confirmation was not completed: the later T1 closure explicitly says the generation agents stopped before producing candidates. The accepted C1 proposal still describes T1 as its chapter confirmation. These records need a clear distinction between passage evidence and uncompleted chapter confirmation.

I1 states that changed attribution/register/idiom instruments made earlier figures unreproducible with current code and require a refreshed noise floor. Yet the live attribution rule still quotes the old figures. R7 found zero attachment failures and one invented agent; its wording expressly does not claim a readability improvement. R8 separately records that the examined attachment errors were not misparses, while the live rulebook still calls a dangling modifier usually evidence of misparsing.

The examined R0/R1/R2 manifests contain run IDs, configs, tiers, seed, and items, but no model/effort metadata or frozen rule hashes. Their model-specific applicability therefore cannot be established from those manifests. `RUBRIC.md` itself requires resetting the floor when the model changes. Two baseline runs provide an observed spread, not a well-estimated statistical uncertainty distribution. Three judges on one passage are also not three independent passages.

Recommendation: use the historical runs as prior evidence about failure classes. Do not claim their exact deltas apply to Opus 5.5, GPT 6.1 Sol, and Gemini 3.8 Flash. Test a compact alternative against a frozen, contemporary baseline separately on each model.

**F12 — The evaluation entry points have stale paths and mutable baselines. High impact on any follow-up test; directly established.**

The generated translator prompt in `evals/eval_run.py:206–211` points to root `TRANSLATING.md` and root `chapter_packet.py`, both absent. The digest invocation at line 430 points to root `style_digest.py`, also absent. Several config overlays target old root rule names. The proposed C1/C2/C4 changes are already present in the current live translator rules, so comparing their overlays to today's no-override baseline does not reproduce the historical treatment difference.

There is also a direct rubric/instrument conflict: the rubric explains that a low tie rate is expected and was validated by R0, while `instruments/judge.md` still labels a judge who never ties as guessing. The runbook is still marked draft and tells the reader to run the first experiments, despite closed runs in the changelog. Queue status likewise lags implemented tooling.

Recommendation: repair paths and pin complete baseline/treatment instruction snapshots before measuring simplification. Save model, effort, rule/reference hashes, tool version, input/output usage, and chapter IDs. Do not launch the old overlay test unchanged and interpret it as new evidence. No new eval was run during this audit.

**F13 — The segmentation plan does not establish that smaller workers are needed for these models. Medium/high impact; evidence limits explicit in the repo.**

The root plan targets Sonnet 5 medium and repeatedly acknowledges that one model played every role in its probes. Some probes show brief quality mattered more than cut size and that whole-chapter translation was competitive on the recorded counters. The later comparison calls a quality gain from proxies while acknowledging it cannot isolate the segmentation treatment.

The current large-chapter protocol requires every segment worker to read the entire source and all context, followed by a fresh stitcher reading everything again. For k segment workers, shared input is read approximately k+1 times, before repair. Small outputs do not imply small total cost. The proposed sliding window instead makes workers sequential within a chapter, limiting the expected parallel speedup.

Recommendation: keep one whole chapter per worker as the default. Segment when measured source/output budgets or observed quality failures justify it, preferably at scene boundaries. Do not adopt a fixed 1,500-character default or the existing 15,000-character threshold as a universal model capability limit. Actual model budgets and long-chapter results must decide that. Retain the splitter and seam checks for cases that need them.

**F14 — Ordinary link checking misses important documentation rot. Lower direct context impact; mechanically established.**

The Markdown-link scan found no missing local targets in the governance/shared-reference set under its root-or-document-relative resolution rule. Nevertheless, inline-code commands and references point to eight absent root targets: the three old rule files, four moved tools, and `IF_ROUTES_STATUS.md`. The presentation map README uses the old root tool location. The glossary's status pointer names a history file now under archive. Site README text says arc titles default to generic labels, although `lib/chapters.ts` imports title helpers from `lib/arcs.ts`.

Recommendation: check executable commands and instruction targets, not merely `[links](targets)`. Mark old historical references as historical; repair live instructions. The instrument catalog also says all tools never edit anything while documenting splitter emission and state-recording commands that write artifacts. Document those write modes explicitly.

**4. What to retain, compress, move, and test**

| Component | Disposition | Reason |
|---|---|---|
| Full assigned Japanese chapter | Retain | Central authority and local context. |
| Fidelity, natural English, source-based subject inference | Compress into a few sentences | Native competence still benefits from a clear assignment. |
| Source paragraph/divider/beat structure | Retain and machine-check | A specific project requirement, with documented failure cases. |
| Deliberate counted repetition and typography | Retain | These are literary devices, not generic fluency preferences. |
| Withheld identities, ambiguity, reveal order | Retain | Correct English can still spoil or overresolve the source. |
| House typography and honorific policy | Retain compactly | Models cannot infer one house's preferences. |
| Chapter-relevant spellings and voices | Retain selectively | Cross-worker and cross-chapter consistency. |
| Previous-arc and local continuity information | Retrieve selectively | Useful when necessary; irrelevant plot summaries are overhead. |
| General professional translation lectures | Remove from runtime; preserve handbook if useful | Many words repeat the same target. |
| Incident histories and rule-adoption arguments | Move to offline rationale/evidence | Explain the system without governing each sentence. |
| Global workflow history inside the glossary | Remove from runtime | Already contradicts active policy. |
| Full mandatory six-field block notes | Condense provisionally; test removal | Passage evidence supports a procedure, not its current verbosity for every model. |
| Exact voice-device and idiom bans | Keep scoped; test substantive changes | Useful known traps, but some rules encode judgment rather than universal facts. |
| Speaker checking sidecar | Keep if current checks depend on it | It supplies data the machine cannot infer reliably. |
| Repeated numeric self-reporting | Automate | Counters should not consume translator generation. |
| Fresh worker per chapter and centralized glossary settlement | Retain | Simple isolation and prevention of concurrent shared-state writes. |
| Fixed chapter/character thresholds and multi-role stitching | Make resource-dependent after testing | Scheduling constants are not universal translation principles. |
| Evaluation/design/review archives | Keep off the runtime path | Evidence storage is inexpensive compared with repeated loading. |

This is a simplification of the operational surface and context selection, not a proposal to erase the repo's knowledge or delete its tools. The largest safe savings come from preventing irrelevant material from entering a worker's context.

**5. Proposed ordinary translation workflow**

One worker receives the full source, a compact translator contract, a relevant style/voice packet, and a bounded continuity note where needed. The packet includes exceptional source sites that are useful for this chapter; routine inventories and machine counts need not all be narrated to the model. The worker translates, verifies against the source during drafting, and reads the resulting English for coherence. It creates the required final and checking artifacts. One check profile runs the existing applicable checks, and failures receive targeted repair. The coordinator settles new shared choices and reports completion.

The worker does not receive workflow history, unrelated character notes, generic tool catalogs, whole-arc detailed notes, or evaluation design essays. References remain searchable. A source-specific problem can justify additional context without changing the global contract for every future chapter.

A possible compact contract, **illustrative only and not applied to live rules**, is:

> Translate the assigned Japanese chapter into complete, natural literary English. The source is authoritative: preserve every meaning-bearing detail, register shift, uncertainty, and deliberate difficulty. Do not summarize, embellish, or import outside story knowledge into the prose.
>
> Read the full assigned source and the supplied relevant context. Infer omitted subjects only from the scene; preserve deliberate ambiguity and withheld identities, including inside attribution. Preserve meaningful person, tense, address-form, and self-reference shifts.
>
> Keep source paragraph boundaries, scene dividers, wordless beats, suspended utterances, and deliberate counted repetition. Repeated literary devices retain their specified wording and count; ordinary recurring vocabulary may vary when its sense or grammatical function changes. Preserve marked diction and wordplay rather than smoothing them away.
>
> Use the supplied established spellings, applicable voice choices, and house typography only where the source supports them. Translate idioms by their contextual meaning and register; retain a literal image when the author activates it. Render special brackets according to the supplied house convention. Keep specified honorifics and address forms.
>
> Compose natural English from an understanding of each block, then check it against the source. Preserve the source's information boundary while adding only the minimal grammatical or attribution support English requires. Read the finished English for coherence. Follow the current supported dialogue format while the checker depends on it.
>
> Write the final and the explicitly permitted checking sidecars. Run the assigned check profile and repair reported defects against the source. Report only completion, remaining exceptions, ambiguity decisions, and proposed shared choices. Never modify a raw. The coordinator owns shared-reference changes.

This is not a drop-in production prompt: file paths, exact typography conventions, selected entries, output permissions, and the check profile would be filled by dispatch. Its purpose is to show that the main obligations can fit into a few hundred words without turning the assignment into unrestricted paraphrase.

**6. How significantly to simplify, and what evidence is still needed**

**Immediate low-risk cleanup:** eliminate contradictory reading lists, duplicate check instructions, obsolete workflow text, stale paths, and historical explanations in required runtime files. Separate routing from translation doctrine. Correct the map/check dependency and write permissions. Supply only relevant reference records. These changes do not require believing that a newer model never makes a translation error.

**Target runtime budget:** 500–800 words of standing translation policy; roughly 2,000–4,000 words of total ordinary non-source input after relevant terminology, voice, continuity, dispatch, and exceptional sites are included. This is a working target, not a hard cap. The measured Arc 7 example is 16,335 words before own-arc notes, so this target represents approximately 76–88% less input for that example. I recommend the more conservative overall target of 70–85% across varied chapters.

**Changes requiring new evidence:** removing explicit block-note scaffolding, relaxing exact voice-device requirements, removing particular contract checks, changing attribution policy, and changing segmentation. Test these separately from the safe cleanup. Otherwise a good compact run cannot tell you whether brevity helped, retrieval improved, or a lost safeguard caused a concealed regression.

For each of Opus 5.5, GPT 6.1 Sol, and Gemini 3.8 Flash, compare a frozen full-stack baseline against the compact contract with the same source and the same relevant facts. Use fresh independent candidate contexts; record model/effort and total input/output/tool/repair usage. Include complete chapters spanning ordinary narration, multiple speakers, staged naming, marked voices, dense repetition, and a long source. Short passages can help diagnose individual mechanisms, but do not substitute for chapter-level confirmation.

Keep fidelity and literary effects as primary guardrails. Blind English preference alone can reward omissions or added certainty, as the repo's own record shows. Check structure mechanically and assess source fidelity separately. Count independent source items, not individual votes, as the primary experimental units. Refresh baseline variability rather than inheriting the old floor. Predefine what magnitude of source-error regression is unacceptable and report per-model results without averaging away one model's failures. If one model needs an extra local procedure, use that measured exception rather than imposing it on all three.

No such comparison was run here. Therefore this audit supports **substantial simplification now at the documentation/retrieval layer**, and **a compact-system experiment before removing the remaining source-sensitive procedures**. It does not establish a percentage improvement in translation quality, or guarantee that the smallest prompt will be best.

**7. File-by-file disposition of the instruction/reference surface**

Every data file is listed separately in the companion inventory. The table below accounts for the 52 governance/design documents and seven shared references; grouped rows name every covered file explicitly. Retaining a historical document does not mean including it in worker context.

| File(s) | Recommended disposition |
|---|---|
| `AGENTS.md` | Short task/role routing, immutable-source rule, locations, and reference ownership. Move detailed translation rationale out. |
| `CLAUDE.md` | A minimal pointer to the same task router; avoid a separate reading-policy definition. |
| Root `README.md` | Keep site documentation; update stale arc-title description. No default translator reading. |
| `plan.md` | Keep clearly experimental/off-path; do not silently substitute its older model/segmentation assumptions for production. |
| `docs/translation/01_translating.md` | Reduce runtime form to 500–800 words plus relevant data; preserve fuller rationale separately. |
| `docs/translation/04_instruments.md` | Keep an on-demand catalog; expose one current check profile to workers and document write modes. |
| `docs/translation/05_style_sheet.md` | Keep concise authority/ownership policy; resolve the full-sheet/digest mismatch. |
| `docs/translation/README.md` | Keep task routing; reference one current reading specification. |
| `docs/translation/02_revising.md`, `docs/translation/03_editing.md` | Keep outside ordinary translation loading. Correct misleading current-workflow claims if these role docs are maintained. No activation proposed. |
| `.claude/skills/translate-chapter/SKILL.md` | Compact execution adapter; resolve glossary-write contradiction and sidecar permissions. |
| `.claude/skills/translate-batch/SKILL.md` | Coordinator-only scheduling/settlement; derive the worker prompt from one contract. Replace full-reference dispatch. |
| `.claude/skills/fetch-raws/SKILL.md` | Keep task-specific and unloaded for existing-source translation. |
| `.claude/skills/dialogue-map/SKILL.md` | Keep task-specific, separate from translator checking-artifact instructions. |
| `.claude/skills/eval-loop/SKILL.md` | Keep offline evaluation; refresh fixed floor claims and derive commands from the current harness. |
| `.claude/skills/revise-chapters/SKILL.md` | Keep outside ordinary translation loading; synchronize role-document claims. |
| `.claude/skills-legacy/full-pass/SKILL.md` | Historical/off-path. No runtime expansion or activation proposed. |
| `GLOSSARY.md` | Separate lexical/voice records from historical workflow decisions; remove DL-0040 conflict from live reference output. |
| `REZERO_KNOWLEDGE_BASE.md` | Keep referent spellings searchable; separate spelling records from unnecessary factual summaries in worker packets. |
| `glossary/arc_6.md`, `glossary/arc_7.md`, `glossary/if_routes.md` | Preserve settled scoped entries; retrieve matching records rather than full chronological wave sections. |
| `glossary/false_friends.md`, `glossary/idiom_register.md` | Keep known traps and context-sensitive exceptions; supply only live sites. Evaluate disputed or overbroad bans separately. |
| `reading_notes/README.md` | Unify prior-arc retrieval policy; preserve useful digest cap and spoiler boundary. |
| `reading_notes/BUILD_PLAN.md` | Maintenance history, not worker reading; update moved rule references if still operational. |
| `reading_notes/OPEN_QUESTIONS.md` | Maintenance backlog, not standing translation instructions. Preserve targeted access; no story content surfaced. |
| `dialogue_speakers/README.md` | Keep purpose and validation guidance; repair moved tool commands. |
| `reviews/README.md` | Keep artifact/state semantics; do not impose its historical workflow on ordinary translation. |
| `reviews/speaker_maps/README.md` | Keep the checking-sidecar schema and distinction; repair moved rule reference and align permissions/order. |
| `evals/README.md` | Keep measurement principles; synchronize queue, current pipeline premise, and actual harness behavior. |
| `evals/RUNBOOK.md` | Update draft/initial-run framing, commands, and current baseline selection. |
| `evals/RUBRIC.md` | Keep explicit weak axes and model-change reset; refresh implemented capability/status and reconcile judge instructions. |
| `evals/CHANGELOG.md` | Preserve historical evidence; make uncompleted confirmations and changed instruments unambiguous. No worker loading. |
| `evals/EVIDENCE.md` | Preserve disagreement/provenance record; historical status and tool capability statements need dating. No worker loading. |
| `evals/configs/baseline.md`, `evals/configs/baseline-prime.md` | Preserve paired identical configs, but replace mutable live references with frozen snapshots for future runs. |
| `evals/configs/C1-block-note.md`, `evals/configs/C2-attribution.md`, `evals/configs/C4-syntax-hygiene.md` | Historical accepted treatments, already folded into the current rulebook; cannot measure the same historical delta against today's baseline. |
| `evals/configs/C3-clause-linkage.md` | Preserve rejected experiment with explicit status; never ordinary worker guidance. |
| `evals/configs/RV1-cold-read.md` | Historical experiment for a separate role; fix old path if reused. |
| `evals/configs/gen-a.md`, `evals/configs/gen-b.md`, `evals/configs/gen-c.md`, `evals/configs/solo.md` | Intentional same-treatment arms; duplication is experimental labeling, not default loading. Keep off-path and fix old references if reused. |
| `evals/instruments/gloss.md`, `evals/instruments/inventory.md` | Keep offline diagnostics with their acknowledged semantic blind spots. No per-chapter default expansion proposed. |
| `evals/instruments/reader.md` | Keep offline readability instrument; supply a genuinely relevant digest. |
| `evals/instruments/judge.md` | Keep blinded comparison; fix tie-rate contradiction with the rubric. |
| `evals/instruments/divergence.md`, `evals/instruments/arbiter.md` | Keep scoped offline instruments; do not treat model convergence as semantic ground truth. |
| `evals/design/alt_plan.md`, `evals/design/alt_plan_examples.md` | Historical design/evidence, with self-preference and contamination caveats. Store away from required runtime reading. |
| `evals/proposals/README.md` | Keep proposal-only boundary and status convention. |
| `evals/proposals/C1-block-note.md` | Preserve adoption record; correct chapter-confirmation claim to match T1 closure. |
| `evals/proposals/D1-translating-deltas.md`, `evals/proposals/D2-fidelity-contract.md` | Preserve dated medium-model proposals; distinguish shipped pieces from proposed additions and unmeasured cost/coverage claims. |
| `evals/proposals/full-pass-pipeline.md` | Historical adoption record, not current pipeline instructions; old locations/status need explicit dating. |

**8. Evidence navigation and deliverables**

Primary active sources: [repo instructions](<./AGENTS.md:34>), [translator rules](<./docs/translation/01_translating.md:333>), [style authority](<./docs/translation/05_style_sheet.md:40>), [batch dispatch](<./.claude/skills/translate-batch/SKILL.md:56>), [single-chapter dispatch](<./.claude/skills/translate-chapter/SKILL.md:11>), [glossary workflow conflict](<./GLOSSARY.md:115>), and [continuity reading policy](<./reading_notes/README.md:27>).

Implementation/evidence sources: [digest selection](<./tools/style_digest.py:25>), [evaluation dispatch](<./evals/eval_run.py:206>), [changed instrument warning](<./evals/CHANGELOG.md:470>), [model-change baseline requirement](<./evals/RUBRIC.md:152>), [incomplete chapter confirmation](<./evals/CHANGELOG.md:262>), and [segmentation probes](<./plan.md:107>).

Artifacts alongside this report: `inventory.csv`, `inventory.json`, `duplicates.json`, and `context_samples.json`. The live repo, translation rules, glossaries, sources, finals, tools, and ledger were not modified. The repo was clean before and after the audit. No production translation, model benchmark, or instrument edit was performed.
