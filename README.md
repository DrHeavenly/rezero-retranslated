# Re:Zero Re:Translated

An independent Japanese → English translation project and Next.js reader. Production now uses a compact translation instruction, relevant reference records, one fresh bilingual source review, and a mechanical acceptance check. Start with [AGENTS.md](AGENTS.md) and the [workflow](docs/translation/README.md). The [reset record](docs/reset-2026-10-06.md) summarizes the implemented changes and verification.

The library publishes all 116 Arc 7 files: chapters 1–110 and the six B variants (54B–59B). The [completed quality rollout](docs/translation/reports/2026-11-10-arc07-rollout/REPORT.md) records six fresh production translations and 110 saved repairs that retain their owner-approved publication exceptions. Arc 8 now has [accepted Chapters 1–7](docs/translation/reports/2026-11-14-arc08-hydrogen/REPORT.md), each with a fresh bilingual review and production receipt; work stopped at Chapter 7 by owner instruction. Arcs 7–10 have dedicated headers; Arcs 9–10 have no translated chapters. IF routes and Comparisons remain empty after the October 2026 reset. Historical material remains in the [organized archive](archive/README.md).

## Run the website

```sh
npm ci
npm run dev
```

Open http://localhost:3000/ for the library or http://localhost:3000/arc/07/ch001 for the first chapter. For production: `npm run build`, then `npm run start`. The app uses Next.js 16, React 19, TypeScript and Tailwind 4. Fonts are bundled with their license. No environment variables are required to read local content.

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
