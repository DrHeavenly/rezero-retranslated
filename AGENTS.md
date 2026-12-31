# Working in this repository

Guidance for AI agents and contributors. The README covers what the project is and how to run it.

## Translation

The Japanese raws live in `raws_jp/`, which is not in git (fetch them with the `fetch-raws` skill). Never modify a raw.

Production runs **prepare → translate → independent source review → mechanical check → accept**. Use the `translate-chapter` skill for one source and `translate-batch` for a range; both follow [the shared protocol](docs/translation/workflow.md). The writer reads only `docs/translation/01_translating.md` and the reviewer only `02_revising.md`, each with `output.md` and the references prepared for that source. Dispatch the writer and the reviewer as separate fresh sessions on the [default models](docs/translation/README.md). Translate whole chapters, and segment only when a model's limits force it. Keep A/B variants, multipart IF routes and extras as their own sources; extras are translated only on request.

Only `tools/translation.py accept` (or `repair`, for requested wording fixes) writes finals and receipts into `final_chapters/` and `final_if_routes/`. Never hand-edit a receipt, and never reuse experiment prose as a production draft. Settle shared reference proposals before accepting a wave.

Agents settle terminology and rendering questions themselves from the source, `GLOSSARY.md`, `REZERO_KNOWLEDGE_BASE.md`, `glossary/` and the accepted finals, and record each decision in those files.

`translations/work/` (git-ignored) holds the translation runs and speaker-label working files. Don't delete anything there. `tools/translation.py` writes backups of replaced finals to `archive/superseded/`, which is also git-ignored.

After changing tools, run `python3 tools/test_instruments.py`.

## Upkeep

Arcs 7–10 and the IF routes are translated, published and labelled.

- **New Arc 10 chapters** (the Japanese is still being serialized): `fetch-raws`, then `node tools/build_sources_index.mjs`, then `translate-batch`, then the final pass in `docs/translation/04_instruments.md`. Commit `data/sources.json` with the new finals. When the Japanese arc ends, remove 10 from `ONGOING_ARCS` in `lib/arcs.ts`.
- **Speaker labels for new chapters:** `tools/label_speakers.py <chapter>`, then `--recheck` twice, then `audit.py` and `crowd.py` in `evals/studies/2026-12-26-speaker-labels/` (method in its `REPORT.md`, rules in the `dialogue-map` skill). Publish with `tools/dialogue_speaker_map.py write` and `validate`. Run `validate` after any wording repair.
- **Reader reports:** `node tools/reports.mjs` lists them; fix with the `revise-chapters` skill or `tools/translation.py repair`.
- Left out on purpose: the Lust IF (deleted by its author) and Aganau (only in a closed mobile game).

## Site

- Keep the current look; fix faults rather than restyling.
- Write in a plain, matter-of-fact tone for readers who already know the web novel. Keep only what readers need: no eyebrow labels, ledes or repeated lines. Use dashes, not middle dots, including in tab titles.
- Say that it is an AI translation in one place: the About page stays brief and links to `/about/translation`, which gives the models, passes, tests and remaining errors. Its figures come from the receipts and `evals/`; update `app/about/translation/page.tsx` when they change.
- An IF route's description stays hidden behind a warning that names only the arc it spoils (`STORY_BLURBS` and `SPOILS_THROUGH` in `lib/ifStories.ts`). IF EPUBs carry no description.
- After changing a name on a cover, run `node tools/build_fonts.mjs`.
- Every push to `main` deploys production on Vercel. Try risky changes, such as a Next.js upgrade, on a branch first, which builds a preview.
- The site builds from `data/sources.json` instead of the raws. `npm run build` stops if the index is out of date with a local `raws_jp/`.
- Don't run `tsc` during `npm run build`. Anything the build writes to `public/` must exist before `next build` starts, which is why `tools/build_search.mjs` runs first.
- Reader reports go to a private Vercel Blob store (`BLOB_READ_WRITE_TOKEN`).
