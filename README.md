# Re:Zero Re:Translated

An independent Japanese → English translation project and Next.js reader. Production now uses a compact translation instruction, relevant reference records, one fresh bilingual source review, and a mechanical acceptance check. Start with [AGENTS.md](AGENTS.md) and the [workflow](docs/translation/README.md). The [reset record](docs/reset-2026-10-06.md) summarizes the implemented changes and verification.

The library covers Arcs 7–10: every main chapter on disk in `raws_jp/` for those arcs has an accepted final, including the A/B variants (Arc 7 Chapters 54B–59B). Arc 10 is still being serialized in Japanese. The site derives its arc and chapter counts and its homepage status line from the published finals, so they need no hand edits. The [Arc 7 quality rollout](docs/translation/reports/2026-11-10-arc07-rollout/REPORT.md) and the [Arc 8 report](docs/translation/reports/2026-11-14-arc08-hydrogen/REPORT.md) record earlier production waves. The eight IF routes in `raws_jp/if/` (Mimagau has two parts) are also accepted and published, in `final_if_routes/`. Historical material remains in the [organized archive](archive/README.md).

## Run the website

```sh
npm ci
npm run dev
```

Open http://localhost:3000/ for the library or http://localhost:3000/arc/07/ch001 for the first chapter. For production: `npm run build`, then `npm run start`. The app uses Next.js 16, React 19, TypeScript and plain CSS (`app/globals.css`). The fonts are committed in `app/fonts/`, cut down to the characters the site uses; after adding an arc title, run `node tools/build_fonts.mjs` to recut them. `npm run build` first writes the Pagefind full-text search index to `public/pagefind/` (ignored by git) from the published finals, with `tools/build_search.mjs`. Each chapter’s link to its Japanese original comes from the episode numbers in `raws_jp/READING_ORDER.md`. It also makes one EPUB per arc and per IF route (`lib/epub.ts`, served at `/download/rezero-arc-07.epub`) from the published finals. No environment variables are required to read local content.

Readers' passage reports (`app/api/report/route.ts`) go to a private Vercel Blob store and need `BLOB_READ_WRITE_TOKEN`, which Vercel sets and `vercel env pull .env.local` fetches. `node tools/reports.mjs` lists the open ones with their file and line; `node tools/reports.mjs archive <id>` files a handled one. A Vercel firewall rule limits each address to 10 requests in 10 minutes.

## Produce a translation

Use the `translate-chapter` or `translate-batch` skill in `.claude/skills/` (shared through `.agents/skills/`). The [worker protocol](docs/translation/workflow.md) defines source preparation, separate writer/reviewer handoffs and acceptance. `python3 tools/translation.py --help` lists the commands; `python3 tools/batch_status.py` shows remaining numbered chapters and IF parts without reading chapter prose.

Candidates stay in `translations/work/<run>/`. Only `accept` places the canonical final and its adjacent receipt in `final_chapters/` or `final_if_routes/`. By default, publication requires matching source/output hashes and a current production receipt; copying Markdown into a folder does not publish it. Rebuild the site after accepting new content. Each A/B variant, extra and IF part retains its own identity.

The owner authorized publishing the exact saved versions of Arc 7 chapters 1–47 on October 14, 2026, then requested all reviewed Arc 7 chapters on the website on October 15. [The site exception manifest](docs/publication-exceptions.json) now pins all 116 canonical paths and Japanese/English SHA-256 hashes from the reviewed versions in `4927bbe`. Any source or prose edit invalidates the exception until an authorized repair updates its pinned hash; an existing receipt takes precedence, including revocation. This site-only exception does not mark these chapters accepted in the translation tools or invent review provenance.

Experiments stay in `evals/runs/` and cannot become production finals. Names and terms remain in `GLOSSARY.md`, `REZERO_KNOWLEDGE_BASE.md` and `glossary/`; whole-work reading notes are optional, private context. The tools select relevant complete reference records rather than loading the entire reference library.

## Verify changes

```sh
python3 tools/test_instruments.py
npm run lint
npm run build
```

The instrument suite checks run isolation, supported formatting, provenance, stale handoffs, replacements, matching Python/TypeScript receipt decisions and site exception boundaries. It does not measure semantic translation quality. The [decision study](archive/2026-10-06-reset/evaluations/runs/S20261006-finalists/REPORT.md) records the small GPT-6.1-Sol comparison that motivated this workflow; it does not establish universal model optimality.
