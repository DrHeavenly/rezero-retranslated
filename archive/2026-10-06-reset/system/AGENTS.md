# AGENTS.md — Re:Zero WN → English

## What this repo is

Input: a Re:Zero WN chapter or IF story **in Japanese**, from `raws_jp/`. Output: the author's
work in English — a **professional-standard translation**: everything the Japanese says, means,
implies, withholds, and does, expressed in clear English. Finals go to `final_chapters/` and
`final_if_routes/`, and a Next.js app in `app/` serves them.

Not a novelization and not a localization. The author's work, directly in English, produced
the way professional translation is produced.

**The pipeline is one stage: translate.** Adopted 2026-08-07 after the gated-tournament
experiments, for token economy — quality per token, not quality at any price. A professional
J→E translation, finished on the first pass, drafted by the block-note procedure and verified
by the zero-token machine gate. **A translator's draft is the deliverable.**

**Dormant stages — never run, mention, or plan for these unless the current user explicitly
asks for them by name in this conversation:** bilingual revision
(`docs/translation/02_revising.md`), raw-blind English editing
(`docs/translation/03_editing.md`), and the gated-tournament `full-pass` skill. No agent may
opt in for the user; do not infer permission from a request to translate, finish, gate, batch,
or produce a professional final, nor from a plan, handoff note, or prior convention.
`docs/translation/01_translating.md` deliberately does not mention them.

**Dialogue Assist is not a pipeline stage.** Speaker maps (`dialogue_speakers/`) are
presentation metadata added *after* the user has finished editing a final, on explicit request
— never by a translator, and never as part of producing or gating a final. Each map is pinned
to its final's SHA-256, so any later change to the prose makes it stale by design. No agent may
alter a final to make it easier to map: withheld and deliberately unplaced speakers stay
withheld in the text (TR-19, TR-20, ED-5), because the labels live outside the prose precisely
so the prose does not have to carry them.

## Required reading (in this order)

1. **[docs/translation/01_translating.md](docs/translation/01_translating.md)** — the
   translator's rules. The whole rulebook for the standard pipeline.
2. **[docs/translation/04_instruments.md](docs/translation/04_instruments.md)** — every tool,
   what it is for, when it runs.
3. **[docs/translation/05_style_sheet.md](docs/translation/05_style_sheet.md)** — what
   `GLOSSARY.md` and the section glossaries bind, and who may write them.
4. **[docs/translation/README.md](docs/translation/README.md)** — the rest, including the two
   dormant lanes.

Each agent reads **only its own rule file**, plus the applicable style sheet.

## How the work runs

**More than ~2 chapters → the `translate-batch` skill.** One translator subagent per chapter,
waves of 3–5, machine gate per wave. This is the standard path for everything. A single
one-off chapter is the `translate-chapter` skill, and is the one case where inline translation
is fine.

**The one hard rule: the orchestrating session never reads a raw and never reads a final.**
Reading one chapter pair costs ~15k tokens of session context; an arc costs more than the
session has. Subagents read and write; the session plans, dispatches, checks mechanically,
appends glossary lines, and reconciles conflicts. The orchestrator translating chapters itself
is the anti-pattern — it burns the session's context on work a fresh agent does better, and
destroys its ability to orchestrate.

- **Gate every wave before dispatching the next.** A systematic defect must be caught after one
  wave, not twenty-five chapters. A gate failure gets one targeted mechanical repair dispatch,
  not a regeneration.
- **Per prompt: at most ~25 chapters, or 2 IF routes.** Say so up front when a request is
  bigger; `tools/batch_status.py` makes stopping and resuming free.
- A raw over ~15k JP chars is segmented on the packet's scene map.
- Reports are capped and numeric (each skill gives the format). **An attestation an agent
  cannot produce is an audit it has not run.**

## Where things live

- **Raws (never modify):** Arcs 1–10 complete, plus IF routes.
  - Chapters: `raws_jp/arc_N/arcNN_chNNN_jp.md`. Parallel-perspective A/B variants are their
    own chapters (Arc 4 ch 123a/123b, 124b–127b; Arc 7 ch 54b–59b) — never collapsed (DL-0035).
  - IF routes: `raws_jp/if/if_<story>_jp.md`. Sloth = Rem IF; Lust has no raw and cannot be
    translated (DL-0034). `mimagau` is a two-parter.
  - Extras (幕間/断章/蛇足/終幕, Arc 1 プロローグ): `raws_jp/arc_N/extras/`, **not numbered
    chapters** (DL-0036); translate only if asked.
  - `raws_jp/READING_ORDER.md` is the generated episode → file map. A chapter with no raw
    cannot be translated — say so.
- **Finals:** `final_chapters/arc_N/arcNN_chNNN_final.md`, `final_if_routes/if_<story>_final.md`.
  `lib/chapters.ts` / `lib/ifStories.ts` walk the repo by filename; new folders holding
  `*_final.md` that must not publish go in their `IGNORE_DIRS`.
  **Arc 6 ch 1–54 finals and the shipped IF routes predate this system** — they stand as legacy
  until re-translated.
- **Doctrine:** `docs/translation/`. **Shared state:** `GLOSSARY.md`,
  `REZERO_KNOWLEDGE_BASE.md`, `glossary/`. **Whole-work context:** `reading_notes/`
  (spoiler-bearing — never surfaced to the user).
- **Tools:** `tools/` (instruments), `tools/scrape/` (fetching), `tools/site/` (web app art).
- **Notes & gate:** revision notes in `reviews/notes/<section>/<chapter-id>.md`; queries in
  `reviews/notes/<section>/_queries/`; `reviews/ledger.tsv` is the gate record — all written by
  tooling and subagents, **never hand-edited**. Default drafts are recorded by existing as
  gated finals.
- **Rule-improvement loop:** `evals/`. Propose-only, and sealed off from production — eval
  candidates never touch `final_chapters/`, `reviews/`, the ledger, or any glossary. A
  candidate is not a final and never becomes one.
- **Archive (gitignored, on disk only):** `archive/` holds the retired WCT renders
  (`archive/chapters/`, `archive/if_routes/`) and superseded arc plans and status files.
  **A record, not rules; never a phrasing source.** Revert point for this reorganisation:
  git tag `pre-reorg`.
- **`test_renders/` is not archive** — it is live site data behind the `/test-renders` route
  (`lib/testRenders.ts`). Candidate translations kept for comparison; nothing there is a final
  and nothing there publishes.

## Working here

- Skills are in `.claude/skills/`; `.agents/skills/` mirrors them for Codex. The retired
  tournament lane is `.claude/skills-legacy/full-pass/`.
- Never modify a raw. Never hand-edit the ledger. Never consult `archive/` for phrasing.
- After touching any instrument, run `python3 tools/test_instruments.py` — they all fail
  silently, reporting clean.
