# Resume the Arc 7 quality rollout

Read **state.json first** for actual worker phases and paths, then inspect the active-agent inventory and completion files. The user authorized ongoing main-arc repair/retranslation on November 10, 2026 and requested easy resumption. Monetary figures are intentionally excluded. The user manages allowance and will warn when their session limit approaches; no reliable account-limit meter is exposed to the coordinator. Do not automatically redeem resets.

## Current checkpoint

Seventeen unique chapters are applied: **056, 057B, 058, 058B, 059, 059B, 060, 061, 062, 063, 064, 065 and 066** as saved repairs with separate complete bilingual reviews; **042, 056B, 057 and 086** as fresh production translations with separate complete bilingual reviews and acceptance receipts. All originals have backups. The current 056B receipt points to Q20261110-arc07_ch056b-name-revision, which corrects the missed canonical Serina spelling while retaining actual original writer provenance. The earlier 042 repair attempt was rejected as pervasive reconstruction; its report is diagnostic only and must never be accepted.

**Resumed at user request November 11, 2026. 058/058B and 059/059B/060 are repaired, separately reviewed and applied; 061/062/063 are repaired, separately reviewed and applied; 064/065/066 are repaired, separately reviewed and applied; next wave 067/068/069. Consult state.json and live worker inventory before dispatch.** Exact runs, hashes, receipts, repairs and backups are in state.json. Next wave is **067/068/069**. User has resumed work. All 116 main identities are indexed in chapter-inventory.json; seventeen are improved and 99 remain. Extras are excluded. No unexamined chapter is certified sound. checkpoint-validation.json records the completed final checks, publication/acceptance status, backups and unchanged hashes of all 116 Japanese sources.

## Operating decisions

Use **gpt-6.1-sol, high** for workers and independent reviewers. Writers and repairers read only their assigned role/output profiles, scoped references and chapter prose; coordinator stays on metadata. Missing facts receive targeted canonical lookup, including glossary/if_routes.md for shared imperial names. Never supply benchmark/archive/evaluation prose to production workers.

Repair is viable when sound prose can be retained through local source-supported corrections. Chapter 056 established one successful case. Chapter 042 established a distributed-error case requiring a new isolated writer. These are practical routing evidence, not controlled cost/quality equivalence. No additional method trials or diagnosis-only multi-chapter audit are planned. An authorized repair worker should produce useful repair or promptly recommend fresh translation when rebuilding is necessary.

Reserve a fresh complete-source reviewer for every candidate. Resolve material issues and shared reference proposals before acceptance. Keep source uncertainty, withheld identity, voice and literary devices; do not impose stylistic quotas. Record actual telemetry where available; null means unavailable, never zero usage.

## Exact acceptance routes

Fresh translation: writer writes draft.md, completes entire source self-comparison and English read, normalizes/checks and records actual writer attestation. A different fresh reviewer reads English then compares all Japanese, writes reviewed.md, checks and attests. Coordinator reconciles proposals, checks exact hashes and runs `python3 tools/translation.py accept <run> --replace`. Only accept places a final and receipt.

Saved repair: draft.md preserves exact original final. Repairer writes repair-stage1.md and honest repairer-completion.json. Separate fresh reviewer reads that candidate and complete Japanese, writes reviewed.md and repair-review-completion.json. Do not fabricate writer.json/reviewer.json. Coordinator records actual scope, finding IDs, authorization, hashes and unresolved count in repair.json, then checks and runs `python3 tools/translation.py accept <run> --replace --saved-repair`. This preserves saved-repair provenance, original backup and existing publication exception; it creates no production receipt.

Never modify raws, frozen packets/profiles or acceptance records. Shared new choices belong in glossary/arc_7.md when useful; candidate-affecting decisions require reconciliation and fresh attestation of changed bytes. Changing a frozen reference packet requires a fresh run. Optional dialogue maps remain excluded.

## Interrupted work

A draft alone is not a completed writer handoff. Verify completion JSON, actual writer/reviewer records where applicable, hashes and active workers. If a writer disappeared before completion, preserve partial artifacts and prepare a fresh run for a new source-only writer. If a reviewer disappeared, preserve partial artifacts and dispatch a new reviewer from the completed writer draft for complete-source coverage. Never invent missing attestations or promote evaluation prose.

On a session-limit warning, stop new dispatches, let authorized active phases save honest progress when possible, and update state.json, chapter-inventory.json and this checkpoint. Resume from durable files rather than repeating completed work.

Committed evidence: evidence/ archives the actual run metadata, completion reports, attestations, check results and reference/repair decisions. Original translations/work/ directories contain generated prose and remain local/ignored. Accepted finals, receipts and original backups are committed. If generated work is absent on another checkout, consult archived evidence and existing receipts; never fabricate original drafts or handoffs.
