# Arc 7 notes-only audit

The user says the existing translation is solid and requests medium-effort subagents to review ALL existing Arc 7 English chapters for mechanical issues, consistency issues and similar actual defects. Reviewers must make NOTES, never corrections; the coordinator makes final judgments. This focused user request overrides production instructions to copy/edit reviewed.md or perform complete paragraph-by-paragraph bilingual review. Do not rewrite, polish for preference, translate afresh, attest, accept, change finals/raws/references or create dialogue maps.

Your assignment JSON lists six or fewer whole chapters with exact saved-byte hashes, immutable Japanese paths, prepared run/reference paths, and automated mechanical findings. Read docs/translation/02_revising.md and docs/translation/output.md, then the relevant prepared references.md for EACH chapter (deduplicate repeated records if useful). Read EVERY English paragraph of every assigned chapter from run_path/draft.md; use line numbers for locations. Review chapter by chapter so tool output never truncates a chapter. For a large chapter use several consecutive nonoverlapping line ranges and verify you reached EOF. You may use tools to locate anomalies, but searches do not replace full English reading. Japanese checks should resolve specific suspected problems and distinguish actual missing content from paragraph merging. Do not claim complete bilingual review.

Look for clear typos, grammar causing confusion, accidental repetitions, name/title/term drift, unexplained pronoun/actor inconsistencies, omitted/truncated material, scene-boundary/paragraph loss, leftover Japanese or markup, typography and malformed headings. Preserve intentional voices, contractions, stammers, child speech, wordplay, alternate identities and A/B variants. No edit quota. A smooth acceptable paraphrase is not an issue. Treat mechanical flags as signals, not established semantic defects: misaligned paragraphs create cascades of wordless-beat flags. B variants have independent identity; inspect filename and source title before judging the checker's heading-number flags.

References: use the provided references.md packet; tools/references.py supports targeted whole-record lookups. Never use archive/eval translations as wording sources. No blanket reading-note/story synopsis lookup. You may read neighboring current finals only for a specific consistency doubt, identifying additional scope explicitly.

Write ONLY your assigned report file: docs/translation/reports/2026-10-15-arc07-review/batches/batch-NN-notes.json. Keep it valid JSON, shape:
{
  "batch_id": "batch-NN",
  "reviewer": {"agent": "your actual ID/name", "effort": "medium"},
  "scope": "complete English reading; focused mechanical/consistency audit; targeted Japanese checks",
  "chapters": [{"chapter": "arc07_ch001", "final_sha256": "assignment hash", "complete_english_read": true, "source_scope": "specific checks performed or none", "findings": [{"id": "...", "category": "mechanics|consistency|grammar|omission|identity|source-meaning", "severity": "high|medium|low", "confidence": "high|medium|low", "line": 12, "quote": "short exact English excerpt", "problem": "why this is an actual problem", "evidence": "source excerpt/reference/other occurrence, with locations when relevant", "suggestion": "minimal suggested remedy for coordinator judgment; no edits"}], "mechanical_assessment": "assess relevant checker flags, including false positives/cascades", "notes": "brief, may be empty"}],
  "cross_chapter_findings": [],
  "completed": true
}

For clean chapters use an empty findings list, not invented concerns. Separate uncertain suggestions from high-confidence defects. Include at least a specific assessment of each structurally failing chapter, locating an example of merge/missing beat and checking whether the large count difference plausibly reflects omissions. If a concern requires deeper comparison, say precisely what remains uncertain.

Tell the coordinator when the report is saved, with chapter coverage and concise counts. Do not spawn more agents. Do not modify the assigned snapshots. All final decisions belong to the coordinator.
