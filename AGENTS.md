# Re:Zero WN → English

This repository translates immutable Japanese in `raws_jp/` and serves accepted English through Next.js.

**Production:** prepare → compact translation → fresh brief bilingual source review → mechanical check/repair → accept. Use `translate-chapter` for one source and `translate-batch` for ranges. These skills share one worker protocol. Writers read only `01_translating.md`, reviewers only `02_revising.md`, each with `output.md` and scoped references. Full workflow: `docs/translation/README.md`.

The coordinator manages identities, dispatch, shared choices and mechanical status; workers read chapter prose. Dispatch the writer and the reviewer as separate fresh sessions on the default models in `docs/translation/README.md`, for a single source too. Whole chapters are normal; segment only for an actual context/output limit. Preserve A/B variants, multipart identity and extras; extras require an explicit request.

Only `tools/translation.py` `accept` (or `repair`, for requested wording fixes to published finals) places finals and receipts in `final_chapters/` or `final_if_routes/`. Never modify raws, hand-edit acceptance records or reuse experiment/archive prose as a production draft. Reconcile reference proposals before accepting a wave.

Historical translations and records are in `archive/`; they never publish. Evaluation stays in `evals/`. Optional dialogue maps run only on explicit request after prose editing. Reading notes are spoiler-bearing targeted context, never user-facing.

Skills live in `.claude/skills/`; `.agents/skills/` is its symlink. After tool changes run `python3 tools/test_instruments.py`. Site work reads application code, not translation doctrine.

The owner does not read Japanese and makes no translation decisions. Agents settle terminology, rendering and glossary questions themselves from the source, `GLOSSARY.md`, `glossary/` and accepted finals, record the decision in those docs, and never queue such questions for the owner.

Session handoffs use the local, ignored `handoff.md` at the repository root. Use the `handoff` skill when explicitly asked to write or resume one. Keep durable plans, decisions and evidence in the project docs; the brief points to them. Verify the handoff's branch/commit and any active work before resuming, and clear it when its work is finished.

## Working for the owner

- Report short, plain results. No subagents unless asked, apart from the translation workflow's own writers and reviewers. Prefer Opus 5.6 low to Opus medium for agent work.
- Say what a large pass will cost before starting it. In long or multi-agent work, watch usage with `claude -p "/usage" </dev/null` and stop at about 85% of the five-hour Claude session, or 75% of the Codex one. Don't restart after a reset unless the owner has asked for it.
- Never delete anything in `translations/work/`: it is git-ignored, and holds the only copy of the translation runs and the speaker-label working files.

## Upkeep

Arcs 7–10 and the IF routes are translated, published and labelled. Do these only when asked:

- **New Arc 10 chapters** (the arc is still being serialized): `fetch-raws`, then `translate-batch` with the default models, then two final passes by Opus 5.6 low (`docs/translation/04_instruments.md`). When the Japanese arc ends, remove 10 from `ONGOING_ARCS` in `lib/arcs.ts`.
- **Speaker labels for new chapters:** `tools/label_speakers.py <chapter>`, then `--recheck` twice, then `audit.py` and `crowd.py` in `evals/studies/2026-12-26-speaker-labels/` (method: its `REPORT.md`; rules: the `dialogue-map` skill). Publish with `tools/dialogue_speaker_map.py write` and `validate`. To correct a label, change it in `translations/work/speaker-labels/run/` and `write` that chapter again. Run `validate` after any wording repair.
- **Reader reports:** `node tools/reports.mjs` lists them; fix with the `revise-chapters` skill or `tools/translation.py repair`.
- **Don't propose or start a full reread of Arcs 7–10.** It is only an idea, recorded in `evals/studies/2026-12-26-quality-sample/REPORT.md`.
- Left out on purpose: the Lust IF (deleted by its author) and Aganau (only in a closed mobile game). Old spellings in `reading_notes/_segments` and `reading_notes/glossary_reports` are historical records.

## Site

- **The owner is happy with the current look.** Fix faults; don't restyle.
- Technical, matter-of-fact tone, for visitors who already know the web novel. Keep only the content, controls and details that readers need or that define the site's look.
- **No unnecessary text:** no eyebrow labels, ledes, explanations or repeated lines. A cover, a name and one line of facts is the pattern; details go on the page itself. Use dashes, not middle dots, tab titles included.
- **Say it is an AI translation, in one place.** The About page stays brief and links to `/about/translation`, the owner's chosen account of the models, passes, tests and remaining errors (2026-12-27). Keep that detail there, not elsewhere on the site, and describe instructions without publishing the prompts. Write it with confidence: results first, stated plainly, each limit in one short line, no claim beyond the evidence. Its figures come from the receipts and `evals/`; when new chapters or tests change them, update `app/about/translation/page.tsx`.
- **Rejected, don't re-propose:** explaining why the library starts at Arc 7; for the homepage's IF routes, one shared mountain line, eight small covers, book spines, or a heading beside the row.
- An IF route's description stays shut under a warning that names only the arc it spoils, never the event (`STORY_BLURBS` and `SPOILS_THROUGH` in `lib/ifStories.ts`; a route needs both). IF EPUBs carry no description, since e-readers would show it openly.
- After changing a name on a cover, run `node tools/build_fonts.mjs`.
- Site work can go straight to `main`. **Every push to `main` deploys production** on Vercel (project rezero-retranslated, free plan); check it with `gh api "repos/{owner}/{repo}/commits/$(git rev-parse HEAD)/status"`. Try a risky change, such as a Next.js upgrade, on a branch first: Vercel builds a preview without touching the live site.
- Raws aren't in git. Vercel copies them at build time from the private repository in its `RAWS_REPO` setting (`tools/fetch_build_raws.sh`). After fetching new raws, run `RAWS_REPO=<owner/name> sh tools/push_build_raws.sh` before pushing the finals that use them, or the build fails.
- Don't run `tsc` during `npm run build`. Anything the build writes to `public/` must be there before `next build`, because Vercel copies the folder as that step ends; that is why `tools/build_search.mjs` runs first.
- Reader reports are stored in the private Vercel Blob store `rezero-reports`, which pauses rather than charges past about 2,000 uploads or listings a month.
