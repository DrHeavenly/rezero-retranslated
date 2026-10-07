# CLAUDE.md

This file is loaded automatically at the start of every session. The documents that govern
work here are **not** — read them before doing anything.

## Read first

1. **[AGENTS.md](AGENTS.md)** — what this repo is (a professional J→E translation of the
   Re:Zero web novel, plus the site that serves it), the one-stage pipeline and the dormant
   lanes, how work is dispatched, where everything lives.

That is the only always-required document. Everything else is read when the job needs it:

2. **[docs/translation/01_translating.md](docs/translation/01_translating.md)** — the
   translator's rulebook. A translating agent reads this; the orchestrator does not.
3. **[docs/translation/04_instruments.md](docs/translation/04_instruments.md)** — what each
   tool in `tools/` does and when it runs.
4. **[docs/translation/05_style_sheet.md](docs/translation/05_style_sheet.md)** — what
   `GLOSSARY.md` binds, and who may write it.

## The skills do the work

Don't reconstruct a procedure from the docs — the skill for the job already holds it:
`translate-chapter`, `translate-batch`, `fetch-raws`, `dialogue-map`, `eval-loop`, and the
dormant `revise-chapters`. Each names its own required reading.

## Two rules that survive every session

- **The orchestrating session never reads a raw and never reads a final.** Subagents read and
  write; the session plans, dispatches, gates, and settles the glossary.
- **`reading_notes/` is spoiler-bearing by design.** Agents use it as their stand-in for having
  read the whole novel; **never surface its content to the user in conversation.**

## Keeping this file honest

This is a pointer, not a copy. Never move a rule into it; add a pointer only when a document
becomes required reading.
