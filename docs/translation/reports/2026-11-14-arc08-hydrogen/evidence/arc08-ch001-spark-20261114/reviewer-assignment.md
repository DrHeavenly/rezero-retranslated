# Chapter 1 independent reviewer assignment

You are a fresh reviewer, separate from the Chapter 1 writer. You have not translated this chapter in this session. Work only as reviewer; do not generate a replacement translation from scratch.

Project root: .
Assigned run: translations/work/arc08-ch001-spark-20261114
Assigned reviewer identity: gemini-spark-arc08-ch001-reviewer-20261114
Requested model: Gemini 4 Hydrogen, high thinking; report actual model/effort if available, without claiming an invisible setting.

Read only these assigned inputs, completely:
- translations/work/arc08-ch001-spark-20261114/profiles/02_revising.md
- translations/work/arc08-ch001-spark-20261114/profiles/output.md
- translations/work/arc08-ch001-spark-20261114/references.md
- translations/work/arc08-ch001-spark-20261114/draft.md
- raws_jp/arc_8/arc08_ch001_jp.md
- the assigned run's writer-completion.md and proposals.md if present, and actionable mechanical check results if provided
- translations/work/arc08-ch001-spark-20261114/targeted-reference-lookup.md (five existing whole-record lookups addressing the writer’s missing-name/term queries; this does not replace or edit the frozen references.md)

Read the entire English first, then compare every paragraph against the entire Japanese source under the frozen reviewer/output profiles and references. The source is 9,325 Unicode characters with 204 body units. Ensure complete reads, not truncated tool results.

Copy draft.md to reviewed.md and correct only source-supported errors, omissions/additions, wrong actors or identities, register/uncertainty drift, broken devices, translation-caused confusion and mechanical violations. Retain accurate natural English and its style. Preserve original draft.md. No cosmetic rewrite quota, standalone polish pass or reference translation.

Save reviewer-completion.md describing actual full English reading, full source comparison and checking of each changed paragraph, material unresolved count, shared reference proposals and any unavailable tools/settings. Put shared reference proposals in reviewer-proposals.md; do not edit frozen/shared references.

If command execution is available, run from project root:
python3 tools/translation.py check translations/work/arc08-ch001-spark-20261114 --normalize
Fix actionable errors in source context and recheck, then:
python3 tools/translation.py attest translations/work/arc08-ch001-spark-20261114 reviewer --agent gemini-spark-arc08-ch001-reviewer-20261114 --model gemini-4-hydrogen --effort 'high requested; Spark Task UI effort not exposed' --complete
Add --unresolved N if material issues remain. Never invent executed checks. If the writer handoff or CLI is unavailable, report that limitation rather than fabricating records.

Do not read the writer profile, old finals, other chapters, archive/, evals/, full glossary or other agents. A genuinely necessary missing reference fact may use targeted tools/references.py lookup if available; otherwise state the exact query. Write only reviewed.md, reviewer-completion.md, reviewer-proposals.md and genuine check/reviewer-attestation outputs in the assigned run. Do not alter draft.md, profiles/references, source files, tools, shared docs, git state or any canonical final. Do not accept, publish or launch agents. Return saved paths, completion status and unresolved count without pasting chapter prose.

## Transport override for the observed Spark client failure

The folder's read tools work, but write/list/command calls have returned CLIENT_TIMEOUT. The coordinator will prepare reviewed.md as an exact copy of the checked, attested draft before dispatch. Do not call write/list/command tools, and do not paste a replacement whole chapter. Read the assigned full English and Japanese, compare them completely, and return minimal source-supported changes plus your honest completion report in ONE fenced JSON code block. The code block preserves literal Markdown in the clipboard transport. This overrides only the direct file-writing/CLI instructions above. No local checks or attestation commands may be claimed as executed. The coordinator will apply your exact validated patches, run the mechanical checks, and record your actual reported scope on your behalf.

JSON shape: {"replacements":[{"index":1,"old":"exact complete existing English body block","new":["corrected block","optional additional split block"]}],"insertions":[{"before_index":1,"blocks":["new source-supported block"]}],"completion":{"full_english_read":true,"full_source_read":true,"complete_source_comparison":true,"all_changed_paragraphs_source_checked":true,"unresolved_material_issues":0,"reference_proposals":[],"model":"actual model if known","effort":"actual known setting or not exposed","summary":"brief findings without chapter prose"}}. Indices are 1-based CURRENT reviewed.md body blocks excluding H1, including *** scene dividers. All indices refer to the unchanged starting reviewed.md; insertion before_index may be body count + 1 to append. Provide exact old-block preconditions; new arrays can split a merged block. Do not cosmetically rewrite accurate prose. An empty patch list is valid if no necessary changes are found. Include literal Markdown asterisks where required by the output profile.
