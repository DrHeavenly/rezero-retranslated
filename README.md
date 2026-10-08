# Re:Zero Re:Translated

An independent Japanese → English translation project and Next.js reader. Production now uses a compact translation instruction, relevant reference records, one fresh bilingual source review, and a mechanical acceptance check. Start with [AGENTS.md](AGENTS.md) and the [workflow](docs/translation/README.md). The [reset record](docs/reset-2026-10-06.md) summarizes the implemented changes and verification.

The library opens with Arc 7, Chapter 1 — Baptism, newly translated and independently reviewed. Arcs 7–10 have dedicated headers; Arcs 8–10 currently have no translated chapters. IF routes and Comparisons remain empty after the October 2026 reset. Previous chapters, IF stories, comparisons, review records and experiments are preserved in the [organized archive](archive/README.md); they are never discovered by the reader or used for new phrasing.

## Run the website

```sh
npm ci
npm run dev
```

Open http://localhost:3000/ for the library or http://localhost:3000/arc/07/ch001 for the first chapter. For production: `npm run build`, then `npm run start`. The app uses Next.js 16, React 19, TypeScript and Tailwind 4. Fonts are bundled with their license. No environment variables are required to read local content.

The reader currently serves numbered chapters from `temp chapters/`. Arc 7, Chapter 1 uses the internet-writer skill’s Discord/chat register: lowercase text, loose punctuation and offhand phrasing. These temporary files do not need production acceptance receipts. The accepted originals and receipts in `final_chapters/` remain preserved. To return to accepted chapters, restore `getAllChapters()` in `lib/chapters.ts` to scan `final_chapters/` and filter through `isGatedFinal`, then rebuild and redeploy. IF stories still use `final_if_routes/` and their normal publication gate.

## Produce a translation

Use the `translate-chapter` or `translate-batch` skill in `.claude/skills/` (shared through `.agents/skills/`). The [worker protocol](docs/translation/workflow.md) defines source preparation, separate writer/reviewer handoffs and acceptance. `python3 tools/translation.py --help` lists the commands; `python3 tools/batch_status.py` shows remaining numbered chapters and IF parts without reading chapter prose.

Candidates stay in `translations/work/<run>/`. Only `accept` places the canonical final and its adjacent receipt in `final_chapters/` or `final_if_routes/`. Publication requires matching source/output hashes and a current production receipt; copying Markdown into a folder does not publish it. Rebuild the site after accepting new content. Each A/B variant, extra and IF part retains its own identity.

Experiments stay in `evals/runs/` and cannot become production finals. Names and terms remain in `GLOSSARY.md`, `REZERO_KNOWLEDGE_BASE.md` and `glossary/`; whole-work reading notes are optional, private context. The tools select relevant complete reference records rather than loading the entire reference library.

## Verify changes

```sh
python3 tools/test_instruments.py
npm run lint
npm run build
```

The instrument suite checks run isolation, supported formatting, provenance, stale handoffs, replacements and matching Python/TypeScript publication decisions. It does not measure semantic translation quality. The [decision study](archive/2026-10-06-reset/evaluations/runs/S20261006-finalists/REPORT.md) records the small GPT-6.1-Sol comparison that motivated this workflow; it does not establish universal model optimality.
