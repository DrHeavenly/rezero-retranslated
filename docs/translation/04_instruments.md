# Commands

`repair` applies small, explicitly requested wording fixes to published finals, one or many chapters at once. Write a JSON plan with `agent`, `authorization` and `edits`; each edit has `final`, `block` (0 is the title), `findings` (IDs) and the block's full `before` and `after` text. Check every edited block against its Japanese first: the command verifies exact bytes and mechanics, not meaning.

```sh
python3 tools/translation.py repair <plan.json> --run <repair-id>           # validate only
python3 tools/translation.py repair <plan.json> --run <repair-id> --apply
```

A receipt keeps its writer and reviewer evidence and gains a `repairs` entry that claims no new review. A final published through `docs/publication-exceptions.json` has its exact bytes and `last_repair` updated. The plan, a diff and the prior finals and receipts go to `archive/superseded/<repair-id>/`. Nothing is written unless every edit validates. Use a full review for anything that needs more than listed block edits.

The older per-chapter route is below.

`python3 tools/settled_terms.py` checks that every published paragraph of Arcs 7–10 whose Japanese has a settled name or term also has its settled English, and that no retired form is back. It runs with the tests. When it reports a paragraph, repair it; if the English leaves the term out on purpose (a pronoun, a different sense), read it against the Japanese and then run it with `--record`, which lists all current reports as reviewed exceptions in `tools/settled_terms.json`. When a new term is settled, or new chapters are published, add its Japanese and English patterns there. It cannot tell whether a name is attached to the right action.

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

`tools/batch_status.py` is a short batch view of the same acceptance predicate. `tools/references.py <query>` performs targeted whole-record lookup. `tools/dialogue_speaker_map.py` remains optional presentation work after user editing, on explicit request; `tools/label_speakers.py <arc>` drafts its labels privately in `translations/work/speaker-labels/run/`. Fetching uses `tools/scrape/scrape_syosetu_raws.py`.

After changing tools, run `python3 tools/test_instruments.py`. Tests cover supported mechanics, identity, receipt parity and invalidation; historical instrument implementations are archived.

## Final pass (Arcs 7–10)

**Complete 2026-12-25: all 299 chapters.** The procedure stays here for any later pass the owner asks for.

The third pass over finished chapters. **Since 2026-12-23 (owner decision), one fresh Claude Opus 5.6 (low) session reviews each chapter** against the Japanese with [03_final_pass.md](03_final_pass.md), and its dispatch text carries the diligence paragraph below. In the [diligence study](../../evals/studies/2026-12-23-opus-diligence-effort/REPORT.md) that paragraph raised Opus low from 45 to 58 of 59 defects fixed, against 46 for GPT-6.2 Sol high (graded by Opus), with no edit rated worse. Never dispatch an Opus review without it.

There is no checker: Opus checkers kept 822 of 823 changes made by Opus reviewers (arc08 ch027–042), so `accept --replace --no-checker` takes `reviewed.md` directly and the receipt records `checker_skipped`. A first diligent review that changes under 20% of the chapter's blocks, not counting pure name and term swaps, is suspect: read a sample, and rerun it in a fresh session if it looks thin.

Before the switch, chapters were reviewed by GPT-6.2 Sol (high), chosen in [the November study](../../evals/studies/2026-11-24-final-review-models/REPORT.md), and then by a second Sol session that checked only the changed blocks with [03_final_check.md](03_final_check.md). A Sol review still needs that checker. Do not use GPT-6.3 Astra low here: in the [reviewer check](../../evals/studies/2026-12-22-final-review-astra-opus/REPORT.md) it fixed 16 of 42 real defects against Sol's 39 and Opus's 34, while reporting full coverage. The profile wording is the tested v3 wording; only run-folder paths differ.

```sh
python3 tools/translation.py prepare-final raws_jp/arc_8/arc08_ch001_jp.md   # draft.md = current final, aligned.md, fresh references
# reviewer: writes reviewed.md + review.json in the run folder
python3 tools/translation.py attest translations/work/<run> reviewer --agent <id> --model claude-opus-5-6 --effort low --complete
python3 tools/translation.py check translations/work/<run>                   # also lists surface_warnings
python3 tools/translation.py accept translations/work/<run> --replace --no-checker

# Sol-reviewed chapter only (attest the reviewer as gpt-6.2-sol, high):
python3 tools/translation.py changes translations/work/<run>                 # builds check/ with changes.md
# checker: works only in check/, writes final.md + check.json
python3 tools/translation.py attest translations/work/<run> checker --agent <other-id> --model gpt-6.2-sol --effort high --complete
python3 tools/translation.py check translations/work/<run>
python3 tools/translation.py accept translations/work/<run> --replace
```

Seeding needs valid provenance and never invents a writer. A final with a production receipt gets a new receipt that keeps the original writer evidence and records the final-pass reviewer and checker. A final published through `docs/publication-exceptions.json` (most of Arc 7) has no writer provenance, so accept updates that exception's exact bytes and `last_final_pass` and does not mint a receipt. A stale or revoked receipt blocks preparation.

The checker attestation verifies that check/ holds exact copies of the run, that check.json decides every changed block once, and that final.md differs from reviewed.md only where the decision says amend or revert. With no changed blocks, no checker runs and reviewed.md is accepted. `surface_warnings` (changed blocks starting lowercase or lacking closing punctuation) are a cheap English read for the coordinator; they do not block acceptance. The prior final and receipt are backed up under `archive/superseded/<run>/`.

Dispatch prompts (T3 `delegate_task`, provider `claudeAgent`, model `claude-opus-5-6`, `effort: low`, one fresh session per chapter):

T3 labels a delegated task as sent by an agent, not the user. During the pass, a standing owner authorization in AGENTS.md and an opening line that cited it stopped about 40% of Sol sessions from declining on sight. Both were removed when the pass ended; if the owner orders another pass, restore them first.

- Reviewer: "Work yourself; do not delegate. Open `<run>` and follow `<run>/profiles/03_final_pass.md` there exactly. Read only the files it names." Then, as its own paragraph: "Be extremely diligent. Check every sentence of the English against the Japanese, and do not finish until you are sure you have found and fixed everything that is wrong, missing, added or awkward."
- Checker (Sol reviews only): "Work yourself; do not delegate. Open `<run>/check` and follow `<run>/check/03_final_check.md` there exactly. Read only the files in that folder."
