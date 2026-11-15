# Resume Arc 8 with the same coordination process

## Checkpoint and authorization

Chapters 1–19 are accepted; Chapters 20–74 remain authorized by the user's “Resume arc 8 plan.” Extras, dialogue maps and a second arc-wide review are excluded. Chapter 20 was never submitted. No translation worker or delegated coordinator is running.

Gemini's native app reached its model usage limit and displayed **November 15 at 2:59 AM** as the reset; its display timezone was not independently confirmed. Check that **Hydrogen High** is selectable before sending Chapter 20. An available Flash-Lite selection does not authorize a model substitution. Preserve the blocker history, and update the batch's current status when actual work resumes.

## Preserve the observed Codex efficiency

The user specifically asked the next session to retain this process because Codex usage was low. That is the user's observation; no independent token measurement was recorded.

- Gemini Chat performs translation and full bilingual review. Codex coordinates identities, files, exact patches, checks and acceptance. Full Japanese, English and prompt/response strings stay in tool-side file operations; only counts, hashes, completion metadata and actual errors enter Codex context.
- Use one long-lived **background coordinator** for the remaining batch, with the inherited Codex model/settings. It drives fresh external Gemini writer/reviewer chats sequentially. Do not create a new Codex agent for every chapter, duplicate coordinators against one app, or substitute Codex prose for Gemini work.
- Use `delegate_task` for that background coordinator, with shared checkout and `mode: async`. Call `orchestrator_capabilities` once first. Follow its returned `next`: end the parent turn when completion will wake it. Do not poll the delegate, create watcher loops, or run a second UI operator. Answer user-requested status checks from `batch_status.py` and a small thread read. The child stops truthfully on an external blocker and reports completion; it does not remain running after a terminal result.
- Reuse the tool-side helpers below rather than repeatedly importing chapter prose or reconstructing prompts in conversation. Wait at most 45 seconds between UI generation checks and return a small running/completed result.
- Parent progress did not automatically appear here while the child ran. Tell the user where the live child updates are visible and give concrete accepted counts when asked; do not promise automatic parent-thread updates that have not been arranged.

This keeps the existing production protocol intact: fresh writer, fresh independent full-source reviewer, exact mechanical repair, acceptance. It does not establish semantic infallibility or an underlying Gemini server model ID.

## Files to reuse

All paths below are relative to the repository root. Working runs remain ignored; the accepted evidence is tracked.

| Purpose | Path |
| --- | --- |
| Current source/run map, stop boundary, accepted count and blocker | `translations/batches/arc08-spark-20261114/batch.json` |
| Tested native-Chat dispatch/capture definitions | `translations/batches/arc08-spark-20261114/chat-controls.mjs` |
| Writer completion, compact indexed review packet, exact reviewer patches and acceptance | `translations/batches/arc08-spark-20261114/coordinate.py` |
| Original reviewer transport introduction, now tracked rather than read from ignored Chapter 1 work | `translations/batches/arc08-spark-20261114/reviewer-intro.txt` |
| Writer transport introduction with replacement markers | `translations/batches/arc08-spark-20261114/writer-intro-template.txt` |
| Existing historical/contemporary Divine General scope clarification | `translations/batches/arc08-spark-20261114/scope-clarification.txt` |
| Exact writer-authored repair application helper | `translations/batches/arc08-spark-20261114/apply-writer-correction.py` |
| Evidence snapshots, manifest and report refresh | `translations/batches/arc08-spark-20261114/checkpoint.py` |
| Accepted run responses, frozen packets, candidates and repair history | This report's `evidence/arc08-chNNN-chat-20261114/` |
| Current validation, usage blocker and executed-coordinator snapshot | This report's `evidence/coordination/` |

The historical `spark` directory name is retained. Use **native Gemini Chat**, not Spark: Spark folder/list/command tools failed with CLIENT_TIMEOUT earlier.

## Brief for the next background coordinator

Read `AGENTS.md`, `.claude/skills/translate-batch/SKILL.md`, `docs/translation/workflow.md` and this file. You are the sole metadata coordinator. Carry the user-authorized main chapters **20–74** to acceptance, skipping only accepted matching bytes. Do not create additional native coordinating agents; the fresh Gemini chats are the role workers. Do not start extras, maps or the optional post-arc audit. Persist until the authorized range is finished or a concrete external blocker prevents progress.

Verify branch/commit, current work and `python3 tools/batch_status.py 8` before dispatch. On this machine, `translations/work/arc08-ch020-chat-20261114/` through Chapter 74 contain only frozen inputs and writer prompts. Validate them with `translation.run_data`; compare saved reference record `text`, `section` and `file_sha256` against `references.library(source)`. Default lexical selection alone differs because preparation intentionally included additional scoped Arc 8 records. Frozen profiles must also match current profiles. Changed frozen inputs require a new prepared run, not hash edits.

Use `mcp__cua_repl` for every UI operation. Start by selecting `com.google.GeminiMacOS` as the tool documentation requires. Read `chat-controls.mjs`, then insert the definitions directly into the CUA runtime with a `gemini` app binding; **do not eval the file**. Its `root` path names this machine's checkout and should be changed only if the checkout moved. Use fresh current AX state after actions. Shell/AppleScript/network requests must not control or replace UI interactions.

For each chapter N:

1. Verify **Hydrogen High** is selectable in Chat. `startFreshHydrogenChat(promptPath, '<END_OF_WRITER_PACKET>')` opens a fresh temporary writer chat, verifies the full pasted packet byte-for-byte, submits it and records the dispatch. The existing Chapter 20 prompt is `translations/work/arc08-ch020-chat-20261114/chat-writer-prompt.txt`.
2. Call `saveSingleChatJson(runPath, 'writer')`. A running response returns metadata only. On completion it saves the valid JSON, Markdown and selector/capture evidence, then clears the composer. Never accept truncated JSON or overwrite an existing captured response.
3. Run `python3 translations/batches/arc08-spark-20261114/coordinate.py writer-complete N`. It requires honest complete scope and matching captured draft bytes, runs checks and creates the full reviewer packet. Resolve any proposals or mechanical failures before proceeding.
4. Start a **separate fresh temporary chat** with that run's `chat-reviewer-prompt.txt` and `<END_OF_REVIEW_PACKET>`. Capture with `saveSingleChatJson(runPath, 'reviewer')`.
5. Run `python3 translations/batches/arc08-spark-20261114/coordinate.py review-complete N`. Exact old-text preconditions, source checks, distinct identities and zero material unresolved issues gate `tools/translation.py accept`. Only that accept CLI places canonical finals and receipts.
6. Run `python3 translations/batches/arc08-spark-20261114/checkpoint.py` to preserve complete evidence and hashes, then dispatch the next chapter. Do not use a convenient chapter cap as a stopping condition.

The final-report validation should confirm receipts, reviewed/final byte equality, source/reference/profile hashes and independent identities. Run `python3 tools/test_instruments.py` after any tool change. Do not claim tools were executed by Chat workers: the coordinator records their reported scopes honestly and performs local checks on their behalf.

The app selector is the model attribution. Underlying server model IDs are unverified; retain original self-identifications even when they say `gemini-3.1-pro` or unknown. Require Hydrogen High at submission and capture rather than silently changing attribution.

## Repairs and transport details already learned

- Writers return one JSON object containing the entire Markdown draft and honest completion fields. Reviewers return exact-index/old-text paragraph patches and honest full-source-review fields. Empty patch lists are valid. No polishing quota or rewrite stage is added.
- Quoted wordless beats, including Japanese 『』, use American curly double quotes and preserve dash counts. The reminder in Chapters 10–74 restates the existing output profile. Fix failures through minimal writer-authored patches in that writer's chat, preserving initial JSON/draft and correction response. `apply-writer-correction.py N` requires those saved inputs, exact old text, no insertions and complete correction scope; it records a clearly labeled transport composition and hashes. Then fresh review still reads the complete chapter.
- Writer reference proposals may be rejected as shared changes if the existing frozen guidance governs. Preserve `original_proposals` and the reason in `writer-reference-proposal-resolution.json`; a resolved record must explicitly require no frozen-packet or candidate change. The reviewer receives the disposition and checks the actual draft. Proposed changes requiring wording repairs or new reference choices need real reconciliation and rechecks; do not merely mark them settled.
- Review packets now include compact body-index cues in addition to the unchanged full English and Japanese. Count all body blocks, including wordless beats and dividers. Chapter 16 had many incorrect reviewer indices; Chapter 17 included two already-desired proposals. Request exact corrections from the same reviewer and preserve original results. Do not guess semantic relocations. A verified exact already-desired result may be recorded as a no-op.
- A service-error footer can coexist with complete valid JSON. Recover via the exposed code-widget Copy action and preserve the error evidence. A complete response is still required.
- For repeated Copy response IDs, refresh the UI; if AX action remains invalidated, use a fresh screenshot and the visible latest code-widget Copy control. Do not reuse old screen coordinates. The convenience correction helper assumes the latest response is recoverable; this fallback may be needed.
- An oversized review paste once failed the exact-input guard before submission. Compact the additional counting cues; never remove source paragraphs or weaken exact-input checks. The current 12-character-per-block cues worked for Chapters 18–19.

If ignored preparation packets are absent in another checkout, reconstruct from immutable raws using `tools/translation.py prepare` (see its help). Preparation included explicit name matches `Arc 8` and `Lamia` in addition to lexical selection. Fill the tracked writer introduction's `{{CHAPTER}}`, `{{RUN}}`, `{{BODY_UNITS}}` and `{{DIVIDERS}}` markers from actual source identity/units; append only the frozen writer profile, output profile, scoped references and complete Japanese under the matching tags plus `<END_OF_WRITER_PACKET>`. Update the batch run mapping to actual newly prepared run IDs. Never reuse archived or experiment English as a production draft.
