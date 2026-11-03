# Re:Zero Re:Translated

An independent Japanese → English translation project and Next.js reader. Production now uses a compact translation instruction, relevant reference records, one fresh bilingual source review, and a mechanical acceptance check. Start with [AGENTS.md](AGENTS.md) and the [workflow](docs/translation/README.md). The [reset record](docs/reset-2026-10-06.md) summarizes the implemented changes and verification.

The library currently publishes all 116 Arc 7 files: chapters 1–110 and the six B variants (54B–59B), through an explicit owner-approved publication exception. The [October 15 review and repairs](docs/translation/reports/2026-10-15-arc07-repairs/REPORT.md) preserve the existing translation style. These files have no production acceptance receipts. Arcs 7–10 have dedicated headers; Arcs 8–10 currently have no translated chapters. IF routes and Comparisons remain empty after the October 2026 reset. Previous chapters, IF stories, comparisons, review records and experiments are preserved in the [organized archive](archive/README.md); they are never discovered by the reader or used for new phrasing.

## Run the website

```sh
npm ci
npm run dev
```

Open http://localhost:3000/ for the library or http://localhost:3000/arc/07/ch001 for the first chapter. For production: `npm run build`, then `npm run start`. The app uses Next.js 16, React 19, TypeScript and Tailwind 4. Fonts are bundled with their license. No environment variables are required to read local content.

The library has compact arc summaries, grouped chapter lists, exact chapter jumps, Japanese-title search, and optional title hiding. The reader saves paragraph-level progress locally and marks completion only when requested. Old visit-based progress migrates as opened chapters. Reading history can be exported and imported between devices.

Arc pages offer versioned EPUB downloads and explicit offline saving. Offline copies include only chapters already published by the existing gate; refreshing a saved arc preserves the old copy until the replacement is complete. Passage reports copy text to the clipboard and do not send messages or link to the private repository. Public canonical links default to `https://rezero-retranslated.vercel.app`; set `NEXT_PUBLIC_SITE_URL` to use a different public host.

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
npm run test:reader
```

For the browser regression suite, build first, install Chromium with `npx playwright install chromium`, then run `npm run test:reader:browser`. On a machine with Google Chrome installed, use `PLAYWRIGHT_CHANNEL=chrome npm run test:reader:browser` instead. Tests start a local production server on port 3100 and use isolated browser profiles. They cover mobile entry, catalog order, search, bookmarks, completion, preferences, copy-only reports, EPUB validity, canonical URLs, and offline recovery.

The instrument suite checks run isolation, supported formatting, provenance, stale handoffs, replacements, matching Python/TypeScript receipt decisions and site exception boundaries. It does not measure semantic translation quality. The [decision study](archive/2026-10-06-reset/evaluations/runs/S20261006-finalists/REPORT.md) records the small GPT-6.1-Sol comparison that motivated this workflow; it does not establish universal model optimality.
