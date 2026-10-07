# Shared execution protocol

1. Resolve the exact source through filenames/READING_ORDER; never infer episode offsets. Missing Japanese blocks translation. Preserve A/B suffixes. IF continuation files are separate source/final units; translate every requested part. Extras are opt-in.
2. Run `python3 tools/translation.py prepare <source>`. Give the writer the source path, assigned run, frozen writer/output profiles and references.md. No historical English, whole-reference dump, block notes or semantic inventory. Missing facts use targeted lookup; reference proposals stay in the run.
3. Writer creates draft.md, completes source self-comparison and an English read, checks/normalizes, then runs `attest <run> writer --agent <actual-id> --model <actual-model> --effort <actual-setting> --complete [--unresolved N]`. A handoff is an honest scope attestation, not proof of accuracy.
4. Dispatch a fresh reviewer with the same source/references, reviewer/output profiles and draft. The reviewer copies draft.md to reviewed.md, reads English first, compares the entire source, makes minimal necessary corrections, checks/normalizes and records the reviewer handoff with a different actual agent ID. No stylistic quota or extra polishing stage.
5. Settle shared proposals before acceptance. If a binding choice affects wording, the reviewer reconciles the candidate and rechecks/re-attests. Changing the frozen reference packet requires a fresh run; never falsify its hash. Material unresolved issues block acceptance. Authorial ambiguity preserved in the prose is not an unresolved defect.
6. Run `check <run>`, then `accept <run>`. Only the latter writes a canonical final and adjacent receipt. Existing prose can be replaced only when requested, using --replace with an automatic backup. Later edits make acceptance stale; re-review changed work and reaccept. No ledger or receipt hand edits.

Use whole chapters unless an actual model budget prevents completion. For necessary segmentation, use scene boundaries, retain complete source coverage and finish with one whole-chapter source review. Never hide unread sections behind a completion declaration.

Report accepted/pending identities and actual unresolved issues; counts/status come from tools. The coordinator stays on metadata for batches. Final prose and reading-note spoilers are not returned in handoff reports.
