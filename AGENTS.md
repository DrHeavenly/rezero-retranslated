# Re:Zero WN → English — Rules for Agents

## Mission
Input: a Re:Zero WN chapter or IF story **in Japanese**, from `raws_jp/`. Output: the author's
work in English — a **professional-standard translation**: everything the Japanese says, means,
implies, withholds, and does, expressed in clear English. Finals go to `final_chapters/` and
`final_if_routes/`.

The goal is not a novelization and not a localization. It is the author's work, directly in
English, produced the way professional translation is produced.

## The stack — translate, revise, edit

Every chapter passes through three stages, each with its own agent and its own rule file. This
mirrors the professional pipeline (translator → bilingual reviser → English editor; the
revision stage is the ISO 17100 requirement, the editing stage is the publishing house's):

1. **Translate** — a professional J→E translation, finished on the first pass: meaning and
   effect, never form; nothing added, nothing dropped; deliberate ambiguity preserved; source
   structure (paragraphing, typographic beats) preserved. Rules: **`TRANSLATING.md`**.
2. **Revise** — a *different* bilingual agent compares the English against the Japanese,
   sentence by sentence: accuracy, completeness, supplied speakers, withheld names, counts,
   style-sheet compliance. Fixes localized errors in place; escalates structural failure to
   re-translation with a brief. Rules: **`REVISING.md`**.
3. **Edit** — a *different* raw-blind agent edits the English as English: line editing for
   clarity, copyediting for correctness and style-sheet consistency. Anything that depends on
   what the Japanese said becomes a **query** back to the reviser, never a guess. Rules:
   **`EDITING.md`**.

Each agent reads **only its own rule file** (plus the style sheet — in full for translator
and reviser; the editor gets the per-chapter `style_digest.py` output instead). Nothing ships until all
three stages are complete; the gate ledger (`reviews/ledger.tsv`, via `review_status.py`)
records a final's hash only after revision *and* editing are done, so a re-translated file
automatically re-opens the gate.

## Reading the whole work

Professional rule one is reading the entire work before translating any of it. No single
context can hold the whole WN, so the project keeps **`reading_notes/`** — per-arc notes built
by reader agents covering plot, cast, staged reveals, running devices, and continuity. A
translator reads the notes for their arc (and the arcs before it) as their stand-in for having
read the whole novel, plus their entire raw before translating. Notes contain spoilers by
design: **never surface their content to the user in conversation.**

## Shared state — the style sheet

`GLOSSARY.md` (global names, voice notes, standing DL decisions) + the section glossary
(`glossary/arc_6.md`, `glossary/arc_7.md`, `glossary/if_routes.md`) +
`REZERO_KNOWLEDGE_BASE.md` (canonical spellings) form the shared style sheet. They bind an
established referent's spelling and a previously settled source-equivalent choice; they never
override the current raw's meaning, withholding, person, tense, register, or deliberate
variation. A conflict is logged and the raw wins. Where the KB and glossaries are silent, the
Re:Zero wiki may be consulted as a **romanization tie-break only**, and the result is logged as
a KB proposal. Subagents never edit these; they propose lines, the orchestrating session
appends — **after every wave**, so parallel agents inherit settled terms, and conflicting
coinages between parallel agents are reconciled from the Japanese before the next wave.

## Files & workflow

- **Raws (never modify):** Arcs 1–10 complete, plus IF routes.
  - Chapters: `raws_jp/arc_N/arcNN_chNNN_jp.md`. Parallel-perspective A/B variants are their
    own chapters (Arc 4 ch 123a/123b, 124b–127b; Arc 7 ch 54b–59b) — never collapsed (DL-0035).
  - IF routes: `raws_jp/if/if_<story>_jp.md`. Sloth = Rem IF; Lust has no raw and cannot be
    translated (DL-0034). `mimagau` is a two-parter.
  - Extras (幕間/断章/蛇足/終幕, Arc 1 プロローグ): `raws_jp/arc_N/extras/`, **not numbered
    chapters** (DL-0036); translate only if asked.
  - `raws_jp/READING_ORDER.md` is the generated episode → file map; consult it when order
    matters. A chapter with no raw cannot be translated — say so.
- **Fetching:** `python3 scrape_syosetu_raws.py` (see `--list`). `scrape_wct_chapters.py`
  feeds the `/compare` page only — WCT material is never a translation reference.
- **Finals:** `final_chapters/arc_N/arcNN_chNNN_final.md`, `final_if_routes/if_<story>_final.md`.
- **Legacy:** `legacy_wct/`, `chapters/`, `if_routes/` are retired WCT material — reference
  only, never served, never a phrasing source. `lib/chapters.ts` / `lib/ifStories.ts` walk the
  repo by filename; new folders holding `*_final.md` that must not publish go in `IGNORE_DIRS`.
  **Arc 6 ch 1–54 finals and the shipped IF routes predate this system** (translated under the
  old render/review pipeline); they stand as legacy until re-translated.
- **Notes & gate:** stage-two notes in `reviews/notes/<section>/<chapter-id>.md`; stage-three
  queries in `reviews/notes/<section>/_queries/`; `reviews/ledger.tsv` is the gate record —
  all written by tooling and subagents, never hand-edited.
- **Tools:**
  - `python3 batch_status.py [arc|if]` — what still needs translating (**keys on a final
    existing** — it cannot see an unfinished or unrevised file; trust the ledger).
  - `python3 review_status.py [arc|if]` — gate state (`--paths` to dispatch, `--record` after
    editing and query resolution complete; recording refuses missing/incomplete stage notes).
  - `python3 chapter_packet.py <raw|final>` — deterministic pre-read: JP char counts, dividers,
    wordless-beat list (classified voiced/wordless), repeated-run counts, live glossary terms,
    scene map. All three roles run it first; its numbers outrank any eyeball count.
  - `python3 style_digest.py <raw>` — the style-sheet lines live in one chapter; generated
    by the orchestrator at dispatch and handed to the editor in place of the full sheet.
  - `python3 check_render.py [paths]` — mechanical checks (typography, structure mapping,
    spelling drift, ratio). Run at the end of every stage; exit 0 required.

## Batches and orchestration

More than ~2 chapters → the **`translate-batch`** skill, then **`revise-edit-batch`** over the
same set. The one hard rule: **the orchestrating session never reads a raw or a final** —
subagents read and write; the session plans, dispatches, checks mechanically, appends glossary
lines, reconciles conflicts, and routes editor queries.

**Division of labor — why it is this way and not another.** All three stages run in
subagents, one chapter per agent per stage: translation is too expensive per chapter for one
context to hold many without degrading, and revision and editing draw their value from clean
eyes — a reviser who didn't write the translation cannot ratify its errors, and an editor who
never saw the Japanese reads the way the audience reads. The orchestrating session does the
work no blank slate can: settling the style sheet after every wave, reconciling divergent
coinages before they spread, adjudicating editor queries, and holding the arc-level picture.
The orchestrator translating chapters itself is the anti-pattern (it burns the session's
context on work a fresh agent does better, and destroys its ability to orchestrate); a single
one-off chapter outside a batch is the one exception where inline translation is fine.

- **One prompt runs the full stack, gated per wave.** For each wave of 3–5: translate → check →
  settle glossary → revise → edit → resolve queries → record, *then* the next wave. Never
  translate a whole batch before revising any of it — a systematic defect must be caught
  after one wave, not twenty-five chapters. Waves may pipeline (wave N+1 translating while
  wave N is in revision) only after wave N's glossary lines are appended.
- Per prompt: at most ~25 chapters translate-only, **~12–18 under the full stack**, or 2 IF
  routes. Say up front when a request is bigger; the ledger makes stopping and resuming free,
  and a later prompt can run any stage separately over what's outstanding.
- A raw over ~15k JP chars is segmented on the packet's scene map.
- Reports are capped and numeric (each skill gives the format). An attestation an agent cannot
  produce is an audit it has not run.
