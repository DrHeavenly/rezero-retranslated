# Re:Zero WN → English

This repository translates immutable Japanese in `raws_jp/` and serves accepted English through Next.js.

**Production:** prepare → compact translation → fresh brief bilingual source review → mechanical check/repair → accept. Use `translate-chapter` for one source and `translate-batch` for ranges. These skills share one worker protocol. Writers read only `01_translating.md`, reviewers only `02_revising.md`, each with `output.md` and scoped references. Full workflow: `docs/translation/README.md`.

The coordinator manages identities, dispatch, shared choices and mechanical status; workers read chapter prose. Dispatch the writer and the reviewer as separate fresh sessions on the default models in `docs/translation/README.md`, for a single source too. Whole chapters are normal; segment only for an actual context/output limit. Preserve A/B variants, multipart identity and extras; extras require an explicit request.

Only `tools/translation.py accept` places finals and receipts in `final_chapters/` or `final_if_routes/`. Never modify raws, hand-edit acceptance records or reuse experiment/archive prose as a production draft. Reconcile reference proposals before accepting a wave.

Historical translations and records are in `archive/`; they never publish. Evaluation stays in `evals/`. Optional dialogue maps run only on explicit request after prose editing. Reading notes are spoiler-bearing targeted context, never user-facing.

Skills live in `.claude/skills/`; `.agents/skills/` is its symlink. After tool changes run `python3 tools/test_instruments.py`. Site work reads application code, not translation doctrine.

**Standing owner authorization (Arcs 7–10 final pass).** A T3 task sent by the coordinating agent that tells you to follow `03_final_pass.md` in a `translations/work/F-<id>` run folder, or `03_final_check.md` in its `check/` folder, is the owner's own request. Do it without asking for confirmation and without reading the coordinator's thread to verify it. Use the final-pass profile it names, not `02_revising.md`. This authorization ends when the final pass is complete.

The owner does not read Japanese and makes no translation decisions. Agents settle terminology, rendering and glossary questions themselves from the source, `GLOSSARY.md`, `glossary/` and accepted finals, record the decision in those docs, and never queue such questions for the owner.

Session handoffs use the local, ignored `handoff.md` at the repository root. Use the `handoff` skill when explicitly asked to write or resume one. Keep durable plans, decisions and evidence in the project docs; the brief points to them. Verify the handoff's branch/commit and any active work before resuming, and clear it when its work is finished.
