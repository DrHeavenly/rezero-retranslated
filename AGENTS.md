# Re:Zero WN → English — Rules for Agents

## Mission
Input: a Re:Zero WN chapter or IF story **in Japanese**, from `raws_jp/`. Output: the author's
work in English — a **professional-standard translation**: everything the Japanese says, means,
implies, withholds, and does, expressed in clear English. Finals go to `final_chapters/` and
`final_if_routes/`.

The goal is not a novelization and not a localization. It is the author's work, directly in
English, produced the way professional translation is produced.

## The pipeline — translate, revise; edit only by explicit user request

Every chapter passes through two mandatory stages, each with its own agent and rule file. A
third, raw-blind agent editing stage exists but is optional:

1. **Translate** — a professional J→E translation, finished on the first pass: meaning and
   effect, never form; nothing added, nothing dropped; deliberate ambiguity preserved; source
   structure (paragraphing, typographic beats) preserved. Rules: **`TRANSLATING.md`**.
2. **Revise** — a *different* bilingual agent compares the English against the Japanese,
   sentence by sentence: accuracy, completeness, supplied speakers, withheld names, counts,
   style-sheet compliance. Fixes localized errors in place; escalates structural failure to
   re-translation with a brief. Rules: **`REVISING.md`**.
3. **Edit (optional)** — a *different* raw-blind agent edits the English as English: line editing for
   clarity, copyediting for correctness and style-sheet consistency. Anything that depends on
   what the Japanese said becomes a **query** back to the reviser, never a guess. Rules:
   **`EDITING.md`**.

**Permission boundary:** dispatch an agent editor only when the current user explicitly asks
for agent English editing. No agent may opt in for the user. Do not infer permission from a
request to translate, revise, finish, gate, run the regular/full pipeline, or produce a
professional final; nor from a plan, handoff note, existing query file, or prior convention.
Without that explicit request, the normal pipeline is **translate → revise → record**.

Each agent reads **only its own rule file**. Translators and revisers read the full applicable
style sheet. When explicitly requested, the editor receives only the per-chapter
`style_digest.py` output; it does not read the full glossary or knowledge base, except for a
targeted exact-term lookup when the digest has no entry. The gate ledger
(`reviews/ledger.tsv`, via `review_status.py`) records a final after mandatory revision. Any
later file change automatically re-opens the gate.

**Dialogue Assist is not a pipeline stage.** Speaker maps (`dialogue_speakers/`, built by
`dialogue_speaker_map.py`) are presentation metadata added *after* the user has finished
editing a final, on explicit request — never by a translator, reviser, or editor, and never as
part of producing or gating a final. Each map is pinned to its final's SHA-256, so any later
change to the prose makes it stale by design; the map is rebuilt after the edit, not defended
during it. No agent may alter a final to make it easier to map: withheld and deliberately
unplaced speakers stay withheld in the text (TR-19, TR-20, ED-5), because the labels live
outside the prose precisely so the prose does not have to carry them.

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
- **Notes & gate:** revision notes in `reviews/notes/<section>/<chapter-id>.md`; optional-editor
  queries in `reviews/notes/<section>/_queries/`; `reviews/ledger.tsv` is the gate record —
  all written by tooling and subagents, never hand-edited.
- **Tools:**
  - `python3 batch_status.py [arc|if]` — what still needs translating (**keys on a final
    existing** — it cannot see an unfinished or unrevised file; trust the ledger).
  - `python3 review_status.py [arc|if]` — revision-gate state (`--paths` to dispatch,
    `--record` after revision; add `--edited` only when user-requested editing ran and its
    query file must be validated).
  - `python3 chapter_packet.py <raw|final>` — deterministic pre-read: JP char counts, dividers,
    wordless-beat list (classified voiced/wordless), repeated-run counts, live glossary terms,
    scene map. Translators and revisers run it first; its numbers outrank any eyeball count.
  - `python3 style_digest.py <raw>` — the style-sheet lines live in one chapter; generated
    by the orchestrator at dispatch and handed to the editor in place of the full sheet.
  - `python3 check_render.py [paths]` — mechanical checks (typography, structure mapping,
    spelling drift, ratio). Run at the end of every stage; exit 0 required.

## Batches and orchestration

More than ~2 chapters → the **`translate-batch`** skill, then **`revise-batch`** over the
same set. The one hard rule: **the orchestrating session never reads a raw or a final** —
subagents read and write; the session plans, dispatches, checks mechanically, appends glossary
lines, and reconciles conflicts. It routes editor queries only when the user explicitly
requested agent editing.

**Division of labor.** The mandatory translation and revision stages run in subagents, one
chapter per agent per stage: translation is too expensive per chapter for one context to hold
many without degrading, and a reviser who did not write the translation is less likely to
ratify its errors. When explicitly requested, a distinct raw-blind editor reads the way the
audience reads. The orchestrating session settles the style sheet after every wave, reconciles
divergent coinages before they spread, routes authorized editor queries, and holds the
arc-level picture.
The orchestrator translating chapters itself is the anti-pattern (it burns the session's
context on work a fresh agent does better, and destroys its ability to orchestrate); a single
one-off chapter outside a batch is the one exception where inline translation is fine.

- **One prompt runs the regular pipeline, gated per wave.** For each wave of 3–5: translate →
  check → settle glossary → revise → record, *then* the next wave. Never
  translate a whole batch before revising any of it — a systematic defect must be caught
  after one wave, not twenty-five chapters. Waves may pipeline (wave N+1 translating while
  wave N is in revision) only after wave N's glossary lines are appended. If and only if the
  user explicitly requested agent editing, insert edit → resolve queries before record.
- Per prompt: at most ~25 chapters translate-only, **~12–18 under translate + revise**, or 2 IF
  routes. Say up front when a request is bigger; the ledger makes stopping and resuming free,
  and a later prompt can run any stage separately over what's outstanding.
- A raw over ~15k JP chars is segmented on the packet's scene map.
- Reports are capped and numeric (each skill gives the format). An attestation an agent cannot
  produce is an audit it has not run.
