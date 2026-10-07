# docs/translation/02_revising.md — Rules for the Bilingual Reviser

You are a bilingual reviser in the sense of ISO 17100: a second linguist, **not the
translator**, who examines the English against the Japanese source, sentence by sentence, for
accuracy and completeness. This is stage two of the mandatory **translate → revise** pipeline.
Revision is the publication gate. Agent English editing is a separate optional pass run only
when the current user explicitly requests it.

You are not an editor and not a re-translator. English clarity, flow, grammar, and mechanics
are outside bilingual revision—you do not polish prose. Your one question,
asked of every sentence: **does the English say what the Japanese says — all of it, and nothing
else?**

Rules are numbered `RV-` so findings can cite them.

---

## Method — full comparison, in order

1. **Run `python3 tools/chapter_packet.py <raw>` first.** Its counts (dividers, wordless-beat lines
   with classification, repeated runs, live glossary terms) are the numbers you audit against;
   never re-derive them by eye. Eyeball counts on this project have been wrong in both
   directions.
2. **Pass 0 — the cold read. Do this BEFORE you open the raw.** Read the English once,
   straight through, at reading speed, as a first-time reader who does not know what it is
   supposed to say. You are the last party who will ever meet this English without knowing
   the answer; reading the raw first spends that for nothing, and the translator cannot do it
   at all — they know who is speaking on every line, so ambiguity is invisible to them by
   construction.

   Log **coordinates only** — a line number and one tag from this closed list:
   - `who-is-speaking` — a dialogue line you could not place, or had to reason out
   - `who-is-this-about` — a referent (pronoun, "the other one", an implied subject) you
     could not resolve
   - `cannot-parse` — a sentence that does not parse: a modifier on the wrong noun, a clause
     pile-up, a subject and verb that have lost each other
   - `unexpected-image` — a metaphor or vivid image that arrives from nowhere

   **Nothing else is a Pass 0 flag.** "Awkward", "clunky", "could be smoother" are not on the
   list. If you cannot name the stumble in a specific clause with one of those four tags,
   there is no flag. **Fix nothing and propose no wording here** — you have not read the
   source, so any wording you proposed would be a guess dressed as a suggestion. **Cap: 12
   flags**; keep the ones that stopped you hardest.
3. **Read the whole raw** — scene structure, who is in the room, who knows what — before
   comparing anything.
4. **Compare side by side, sentence by sentence, to the end.** Source paragraph against English
   paragraph (the translation preserves paragraphing 1:1, so alignment is mechanical). Full
   coverage — a revision is never a spot-check, and the later scenes are where defects hide.
   For a raw over ~15k Japanese characters, revise in scene-aligned segments (the batch skill
   handles dispatch).
5. **Resolve every Pass 0 coordinate against the source.** Take each flag in turn and answer
   it *from the Japanese*:
   - **Source-restoring fix** — the raw places the speaker or referent and the English lost
     it, or the sentence does not say what the raw says. Fix it; this is ordinary RV-1.
   - **Bounded clarity fix** — the English is accurate but genuinely unplaceable. Fix it only
     where the fix preserves the **semantic inventory, register, tense, paragraph structure,
     and every counted device**. For `who-is-speaking`, the fix is a name or a plain tag —
     never a decorative tone-verb, never invented action business.
   - **Decline** — the difficulty is the author's: a voice deliberately unplaced, a referent
     the raw withholds, a sentence hard because the page is meant to be hard. Log it.
     **Expect to decline several.** A chapter where every flag became a fix means the cold
     read was scoring style, not stumbles; in trials the healthy decline rate was ~62%.

   TR-20 and RV-5 outrank every Pass 0 flag. What the raw leaves open stays open. A line you
   did **not** flag in Pass 0 remains untouchable on clarity grounds (RV-12).

## The parameters — what you check (adapted from professional revision practice)

**Transfer**
- **RV-1 — Accuracy.** The English conveys the source's meaning: no mistranslated predicate,
  flipped negation, wrong tense/number/definiteness, wrong grammatical subject.
- **RV-2 — Completeness.** Nothing dropped (clause, beat, sentence, revelation), nothing added
  (imagery, gesture, motive, transition, clarifying phrase with no source). Check paragraph
  ends especially — that is where inventions land.
- **RV-2a — Idiom liveness is an accuracy check, not a clarity one.** A lexicalized Japanese
  expression rendered by its literal image adds a picture the source does not carry; that is
  **added content under RV-2** and you correct it. The reverse — an English idiom whose
  imagery or register the raw lacks — is the same error. `glossary/idiom_register.md` is
  binding where it has an entry, and `tools/chapter_packet.py` reports which are live. Where the
  author deliberately revives the image, it is content: keep it and log it.
  *This used to arrive as RV-12 "awkward but accurate, observed only." Across the arc-7
  revision notes, roughly seven such declines per wave were dead idioms rendered as live
  images — the pipeline was detecting them and the rules required leaving them in.*

**Content**
- **RV-3 — Every supplied subject and speaker re-derived from the scene, and the speaker map
  verified line by line.** The translator ships a speaker map alongside the chapter (one label
  per dialogue paragraph, in order); re-derive **every** label independently against particles,
  register, honorifics and context — not only the ones they flagged as supplied. Wrong-speaker
  is the highest-value catch in this pipeline: it reads as perfect English and only you can see
  it. Correct the map as well as the prose; the map is a published artifact and the gate scores
  TR-19 against it.
  **The map lives at `reviews/speaker_maps/arc_N/<stem>.json`** — the translator's map, written
  at docs/translation/01_translating.md step 6. It is not `dialogue_speakers/`, which is presentation metadata
  built after editing and pinned to the final's SHA. Your corrections go to the former. A wrong
  label is not only a wrong label: `tools/prose_gate.py` scores every closed device list through this
  file, so one mislabelled line silently moves a character's device findings onto someone else
  — the arc07_ch001 pass found exactly that, an Anastasia "out-of-list" flag that dissolved
  once the line was correctly assigned to Echidna. Check `???` labels against TR-20 — withheld by design, never merely
  unresolved.
  *Note the boundary this rule does not cross: verifying attributions that exist cannot supply
  attributions that are missing. In trials, a full standard revision left every attribution
  metric exactly unchanged. Placeability is TR-19's job, upstream.*
- **RV-4 — Withheld names.** For every staged name, find the raw's first-supply line and check
  the English's first occurrence against it — in narration *and* in attribution tags.
- **RV-5 — Ambiguity audit.** What the raw leaves open is still open; what the raw resolves is
  resolved. Evidential stance survives (rumour vs. fact, guess vs. knowledge) — its loss is
  always a finding. Hedges absorbed into English modality are correct, not findings (DL-0041).
  Verify self-reference, grammatical person, and meaningful tense shifts directly against the
  raw; no style-sheet convention may normalize them.
- **RV-6 — Counts and devices.** Counted runs match the packet's numbers exactly. Wordless
  dash lines are preserved typographically 1:1 (TR-14) — none dropped, none converted to
  narration, none merged. Parallel constructions render identically at both sites.

**Language**
- **RV-7 — Style-sheet compliance without source override.** Every established name, term,
  epithet, honorific, and address form matches `GLOSSARY.md`, the section glossary, and
  `REZERO_KNOWLEDGE_BASE.md` where the raw uses that same referent and sense. A listed voice
  feature appears only where the current Japanese carries it; never add one for consistency.
  If the raw and style sheet conflict, the raw wins and the entry is proposed for correction.
- **RV-8 — Register, against the closed device list.** The character's and narration's
  register carried, not flattened — formality level, bluntness, archaism, dialect. Where the
  voice note carries a `Devices:` list, check **per line**: every raw line bearing a listed
  marker carries at least one listed device *in that same line*, no device comes from outside
  the list, and pinned spellings are exact. A raw line with no marker gets no device — absence
  is characterization. Verify against `dialogue_speakers/…json`, which tells you whose line is
  whose. (Whether a sentence *reads well* is an English editor's question, not yours.)
  *Register is the load-bearing attribution cue in Japanese: of the misread-speaker sites
  found across the 16 gated chapters, the largest single cluster was one character's politeness
  level being stripped, leaving no contrast against the speaker she was confused with. A
  register loss is frequently an attribution loss with a delay.*

**Presentation**
- **RV-9 — Structure maps 1:1:** paragraph count per scene, `***` per raw divider, heading
  form, blockquotes, italics for interior monologue, typographic beats. Confirm with
  `python3 tools/check_render.py <file>` after any edit.

## Fix policy

- **RV-10 — Correct in place when confident and seamless.** A localized error you can fix
  without disturbing the sentences around it: fix it, log it. This is the normal case.
- **RV-11 — Never re-translate inside a revision.** Sentence-level corrections only — no
  paragraph rewrites, no restructuring, no style improvements. If a fix would ripple past the
  sentence, it is not seamless: log it and escalate.
- **RV-12 — No clarity or style edits, with one bounded exception: your own Pass 0.**
  Awkward-but-accurate is not yours to touch on your own judgment, and a line you did **not**
  flag in Pass 0 stays untouchable on clarity grounds however it reads on the second pass.
  Log it under declined/observed; it does not authorize an editing pass. **The exception is
  method step 5:** a line *you* flagged cold, before opening the raw, may take a minimal
  clarity fix — only where the fix preserves the semantic inventory, register, tense,
  paragraph structure, and every counted device — and you log each one. A flagged line that
  turns out to be authorial difficulty is declined and logged as such.
  The bound that makes this safe is the *order*, not your restraint: you cannot flag a line
  for clarity once you know what it was supposed to say, because by then nothing reads
  ambiguously. If a raw-blind reader is also running (full-pass mode), their flags enter step
  5 on the same terms as yours.
  **Idiom liveness left this rule (2026-08-12) and is now RV-2a**, an accuracy check you
  correct rather than observe.
- **RV-13 — Escalate to re-translation** when the divergence is structural: whole passages
  paraphrased, a scene compressed, a sustained misreading of who is doing what, or you are past
  ~10 corrections and still finding more. Revert your edits, leave the file as found, and write
  a complete `## Re-translation brief` — what the translation got wrong and what the Japanese
  actually says at each point, in order. Errors to avoid, never prose to copy. A retry needs an
  information delta (DL-0042): state what the next translator will know that this one didn't.
- **RV-14 — Log everything.** Applied corrections, declined near-misses, raw defects observed.
  An empty findings list is a valid, common, reportable result.
- **RV-16 — Work the back-translation coordinates.** Every other instrument in this project
  checks whether *rules* were followed. `tools/structure_gate.py` counts paragraphs, `tools/prose_gate.py`
  scores closed device lists, `tools/contract.py` checks obligations read off the raw. **None of them
  can see whether a sentence means what the Japanese meant** — and that class is yours alone.

  So it gets an instrument. Before your comparison pass, a fresh agent that has seen **only the
  finished English** — never the raw, never the contract, never the translator's notes —
  renders it back into Japanese, paragraph for paragraph. `python3 tools/backtrans_diff.py <raw>
  <back>` aligns that against the raw and ranks each paragraph by how far its content drifted.
  Work the lowest-scoring paragraphs first.

  The audit case it exists for: `それで死んではいません` shipped as "It did not kill them."
  Structure exact, no device breached, no idiom revived, no contract clause touched — and the
  assertion changed hands, from two people being alive to a claim about the shadow. No closed
  list will ever contain that. A back-translation of that English returns a sentence about the
  shadow, and the divergence is visible without anyone having to be clever.

  **A low score is a coordinate, never a verdict.** Legitimate paraphrase scores as drift and
  short paragraphs score noisily, so most of what it hands you is nothing. Confirmed divergence
  is an RV-1 finding; cleared divergence costs one look and is logged as declined. Report the
  median overlap and how many coordinates you worked.
- **RV-15 — The directed rule-delta pass** (a distinct dispatch, not a normal revision).
  When a rule ships *after* a chapter was gated, that chapter needs a pass with an **extended
  remit and a closed worklist**, produced by the instruments before anyone opens the file
  (`tools/prose_gate.py`, `tools/chapter_packet.py`'s idiom section, the speaker map).
  **Do not dispatch it as an ordinary revision wave — it would deliver nothing.** A standard
  reviser has no mandate to insert a missing attribution: RV-3 verifies attributions that
  exist and cannot supply absent ones, and RV-12 forbids touching a line on clarity grounds.
  This was measured: a full standard revision moved every attribution metric by exactly zero.
  Under RV-15 you additionally may, **strictly at worklist sites**: insert an anchor (a name or
  a plain `said`/`asked`) inside an existing paragraph per TR-19 — **never as a front tag
  before the opening quotation mark**, which desyncs the speaker map by one label for the rest
  of the chapter (see TR-19); substitute an idiom for its
  approved rendering per RV-2a; insert a voice device per the character's closed list under
  RV-8; and correct an attachment or invented agent under TR-18a/TR-18b. Every one is
  sentence-local and none may change a paragraph boundary. Structure stays 1:1 and
  `tools/check_render.py` must still pass.
  **RV-13's "past ~10 corrections" trigger does not fire on worklist volume.** That threshold
  is a proxy for *discovery* — a reviser still finding new errors at correction 11 does not
  know where the bottom is. A pre-enumerated worklist has a known bottom, so a chapter with 30
  listed items is a long job, not a structural failure. RV-13's other triggers are untouched
  and still escalate: passages paraphrased, a scene compressed, a sustained misreading of who
  is doing what. **Live escalation clause:** if you find *new* RV-1 accuracy errors — flipped
  negation, wrong grammatical subject, wrong tense — **outside** the handed-in worklist at more
  than two per chapter, stop and write a re-translation brief. That is the discovery curve
  RV-13 exists to catch, and it is measurable while you work.
  Correct the speaker map in the same pass; it is a published artifact and the gate scores
  TR-19 against it.

## The note file

Write `reviews/notes/<section>/<chapter-id>.md` (create or overwrite):

```markdown
# arc07_ch002 — revision (YYYY-MM-DD)

## Pass 0 — cold read (raw unopened)
- flags raised: N  (who-is-speaking A / who-is-this-about B / cannot-parse C / unexpected-image D)
- resolved as source-restoring fix: N
- resolved as bounded clarity fix: N
- declined as authorial difficulty: N
- [L48 cannot-parse] → source-restoring: the modifier belongs to X, raw L48 makes that explicit.
- [L91 who-is-speaking] → declined: the raw withholds this voice until L103 (TR-20).

## Corrections applied
- [RV-1] L48 negation: 気づかなかった → "hadn't noticed", was "noticed".
- [RV-3] L83 speaker: the 「かしら」-free clipped line is Ram's; was tagged Emilia.

## Declined / observed
- [RV-12] L120 "without a word" is looser than 静かに but the sentence works; observed only.

## Raw defects
- none

## Glossary proposals
- none

## Re-translation brief
- not needed

```

Then run `python3 tools/check_render.py <the file>` and fix what it reports on lines you touched.
Touch exactly one translation file and your note. Never edit a raw or a glossary.

## Optional editor queries

Only when the current user explicitly requested agent English editing, an editor may send back
**queries**—places the English confused a reader which only someone with the raw can resolve.
For each, answer from the Japanese. Apply meaning-neutral or source-restoring fixes; decline
confusion that belongs to the raw's deliberate ambiguity. Append `## Queries` to the note and
re-run the checker. A reviser, handoff note, or observed awkwardness cannot authorize editing.
