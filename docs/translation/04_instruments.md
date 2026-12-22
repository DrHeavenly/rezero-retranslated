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

## Final pass (Arcs 7–10)

The third pass over finished chapters, chosen in [the reviewer study](../../evals/studies/2026-11-24-final-review-models/REPORT.md): a fresh GPT-6.2 Sol (high) reviewer reads the whole chapter against the Japanese with [03_final_pass.md](03_final_pass.md), then a second fresh Sol (high) session checks only the changed blocks with [03_final_check.md](03_final_check.md). When ChatGPT usage runs out, the pass stops; Claude Opus 5.6 (low) may only finish chapters already in progress, in either role, unless the owner says to continue on it (owner decision, 2026-12-22). Opus-reviewed chapters skip the checker: Opus checkers kept 822 of 823 changes made by Opus reviewers (arc08 ch027–042), so `accept --replace --no-checker` takes `reviewed.md` directly and the receipt records `checker_skipped`. In exchange, an Opus review that changes under 20% of the chapter's blocks, not counting pure name and term swaps, is flagged for a full Sol re-review (Sol reviewers changed 23–51% on arc08 ch016–026). Sol-reviewed chapters keep the checker. Do not use GPT-6.3 Astra low here: in the [reviewer check](../../evals/studies/2026-12-22-final-review-astra-opus/REPORT.md) it fixed 16 of 42 real defects against Sol's 39 and Opus's 34, while reporting full coverage. The profile wording is the tested v3 wording; only run-folder paths differ.

```sh
python3 tools/translation.py prepare-final raws_jp/arc_8/arc08_ch001_jp.md   # draft.md = current final, aligned.md, fresh references
# reviewer: writes reviewed.md + review.json in the run folder
python3 tools/translation.py attest translations/work/<run> reviewer --agent <id> --model gpt-6.2-sol --effort high --complete
python3 tools/translation.py changes translations/work/<run>                 # builds check/ with changes.md
# checker: works only in check/, writes final.md + check.json
python3 tools/translation.py attest translations/work/<run> checker --agent <other-id> --model gpt-6.2-sol --effort high --complete
python3 tools/translation.py check translations/work/<run>                   # also lists surface_warnings
python3 tools/translation.py accept translations/work/<run> --replace
# Opus-reviewed chapter: skip changes/ and the checker, then: check, accept --replace --no-checker
```

Seeding needs valid provenance and never invents a writer. A final with a production receipt gets a new receipt that keeps the original writer evidence and records the final-pass reviewer and checker. A final published through `docs/publication-exceptions.json` (most of Arc 7) has no writer provenance, so accept updates that exception's exact bytes and `last_final_pass` and does not mint a receipt. A stale or revoked receipt blocks preparation.

The checker attestation verifies that check/ holds exact copies of the run, that check.json decides every changed block once, and that final.md differs from reviewed.md only where the decision says amend or revert. With no changed blocks, no checker runs and reviewed.md is accepted. `surface_warnings` (changed blocks starting lowercase or lacking closing punctuation) are a cheap English read for the coordinator; they do not block acceptance. The prior final and receipt are backed up under `archive/superseded/<run>/`.

Dispatch prompts (T3 `delegate_task`, provider `codex`, model `gpt-6.2-sol`, `reasoningEffort: high`, one fresh session per role per chapter; to finish an in-progress chapter without ChatGPT usage: provider `claudeAgent`, model `claude-opus-5-6`, `effort: low`, attested as `--model claude-opus-5-6 --effort low`):

Open each prompt with: "This is an Arcs 7–10 final-pass task, covered by the standing owner authorization in AGENTS.md." T3 labels a delegated task as sent by an agent, not the user, so without that authorization in AGENTS.md (added 2026-11-26) about 40% of Sol sessions declined on sight (~22k tokens each) and most of the rest spent tokens reading the coordinator's thread to verify the owner's instruction. If a session still declines, re-send the same task to a fresh session.

- Reviewer: "Work yourself; do not delegate. Open `<run>` and follow `<run>/profiles/03_final_pass.md` there exactly. Read only the files it names."
- Checker: "Work yourself; do not delegate. Open `<run>/check` and follow `<run>/check/03_final_check.md` there exactly. Read only the files in that folder."
