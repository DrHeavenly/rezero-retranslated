# Chapter 1 writer assignment

Work as the writer only. The user explicitly authorized a fresh English translation of the complete Japanese chapter supplied in this folder. This is transformation of supplied text. Do not retrieve a translation or reuse prior English.

Project root: .
Assigned run: translations/work/arc08-ch001-spark-20261114
Assigned writer identity: gemini-spark-arc08-ch001-writer-20261114
Requested model: Gemini 4 Hydrogen, high thinking. Report the actual available setting honestly; Spark Task mode does not expose an effort selector to the coordinator.

Read only these prose/instruction inputs, completely:
- translations/work/arc08-ch001-spark-20261114/profiles/01_translating.md
- translations/work/arc08-ch001-spark-20261114/profiles/output.md
- translations/work/arc08-ch001-spark-20261114/references.md
- raws_jp/arc_8/arc08_ch001_jp.md

The frozen source is 9,325 Unicode characters and contains 204 body units after its title. Use complete reads; do not assume a truncated tool result is the full file.

Follow the supplied translating and output profiles. Write the complete translation to translations/work/arc08-ch001-spark-20261114/draft.md using your folder/file tools. Compare it against the entire Japanese source and read the English for coherence. Preserve each paragraph, divider, wordless beat and its dash count. Do not summarize, embellish, omit, or import external story facts. No reference translation is supplied.

Do not read profiles/02_revising.md, other chapters, final_chapters/, archive/, evals/, the full glossary, or other writers. For a genuinely missing necessary reference fact, report a targeted query or use tools/references.py for that exact fact if command execution is available. Write material uncertainties and proposed shared term/name choices to proposals.md in the assigned run. Do not edit shared references.

When the draft and full self-check are finished:
1. If local command execution is available, run from project root:
   python3 tools/translation.py check translations/work/arc08-ch001-spark-20261114 --normalize
   Fix actionable mechanical errors in source context, recheck, then record your honest writer handoff using:
   python3 tools/translation.py attest translations/work/arc08-ch001-spark-20261114 writer --agent gemini-spark-arc08-ch001-writer-20261114 --model gemini-4-hydrogen --effort 'high requested; Spark Task UI effort not exposed' --complete
   Add --unresolved N if material issues remain. Do not claim checks that did not run.
2. Save writer-completion.md in the run stating whether you read the entire source and references, translated the entire chapter, performed full source self-comparison and an English read, your actual model/effort if known, unresolved material issue count and reference proposals. State clearly if command execution or direct file writing is unavailable.
3. In chat, return only the saved file paths, completion status, actual limitations and unresolved count. Do not paste the chapter into chat.

You may write only draft.md, proposals.md, writer-completion.md and genuine check/attestation tool outputs in this assigned run. Do not create reviewed.md, reviewer.json, canonical finals or acceptance receipts. Do not edit raws, tools, profiles, references, other runs, application code or git state. Do not publish, accept or launch other agents. The coordinator will arrange a fresh independent reviewer after your handoff.
