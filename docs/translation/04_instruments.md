# Commands

For explicitly requested repairs to saved finals lacking original writer provenance,
prepare a new run and preserve the exact saved bytes in draft.md. The coordinator
records the actual repair scope, authorization, finding IDs, source/reference
hashes, baseline/output hashes and unresolved count in repair.json. After checking
reviewed.md, use accept with --replace --saved-repair. This backs up the original
and records an honest saved-repair result without creating a production acceptance
receipt or claiming a full bilingual review. Only a matching existing publication
exception follows the repaired bytes; this mode never adds an exception or
overrides any existing production receipt.

Use one interface; run `python3 tools/translation.py --help` for arguments.

```sh
python3 tools/translation.py prepare raws_jp/arc_7/arc07_ch020_jp.md
python3 tools/translation.py check translations/work/<run> --normalize
python3 tools/translation.py attest translations/work/<run> writer --agent <writer-id> --model <actual-model> --complete
python3 tools/translation.py attest translations/work/<run> reviewer --agent <fresh-reviewer-id> --model <actual-model> --complete
python3 tools/translation.py check translations/work/<run>
python3 tools/translation.py accept translations/work/<run>
python3 tools/translation.py status 7
```

Prepare creates immutable source/profile/reference provenance and a reference packet, without writing English. Writer and reviewer create their assigned files and attest their actually completed scope. Normalize before a handoff; later byte changes invalidate it. `--unresolved N` records material issues and blocks acceptance when nonzero. Only use `--replace` for a requested replacement; the previous final/receipt are backed up first.

Check verifies heading identity, paragraph/divider sequence, wordless beats, supported typography/Markdown and optional exact repetition pins. Checks do not verify semantic accuracy. `pins.json`, when needed, is a list of source_token, english, count and 1-based source_units, including dividers in coordinates.

`revoke <final> --reason <reason>` records explicit invalidation. Existing finals never gain acceptance just by existing. Publication checks run when content is built/loaded; rebuild after accepting new chapters.

`tools/batch_status.py` is a short batch view of the same acceptance predicate. `tools/references.py <query>` performs targeted whole-record lookup. `tools/dialogue_speaker_map.py` remains optional presentation work after user editing, on explicit request. Fetching uses `tools/scrape/scrape_syosetu_raws.py`.

After changing tools, run `python3 tools/test_instruments.py`. Tests cover supported mechanics, identity, receipt parity and invalidation; historical instrument implementations are archived.
