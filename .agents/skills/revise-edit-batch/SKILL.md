---
name: revise-edit-batch
description: Run stages two and three of the translation stack over translated Re:Zero finals — bilingual revision against the raws, then raw-blind English editing. Use for any gate run of more than ~2 finals, and at the end of every translate-batch.
---

# Batch revising and editing (stages two and three of translate → revise → edit)

Revision proves the English says what the Japanese says; editing makes the English correct and
clear for the reader. A final ships only after both. **Same rule as `translate-batch`: the
orchestrator never reads a raw, a final, or a note file.**

Normally invoked **per wave** from inside a full-stack prompt (translate a wave → gate that
wave here → next wave), and equally usable standalone over any outstanding set — the ledger
(`review_status.py`) makes any subset resumable.

## Limits

- **Waves of 3–5 finals**, one subagent per final per stage.
- A raw over ~15k Japanese characters is revised in scene-aligned segments (packet scene map);
  segment revisers are read-only, writing OLD/NEW blocks to
  `reviews/notes/<section>/_segments/`, and an applier applies in descending line order.
  The applier is the chapter's adjudicating reviser for any later editor queries. Editing
  still runs whole-file (the editor reads like a reader).
- Resumable at every step: `python3 review_status.py <arc>` (`--paths` to dispatch). The gate
  is hash-based — a re-translated final goes stale automatically.

## Loop

**1. Revise a wave.** One bilingual reviser per final, all in one message, prompt below.

**2. Check the wave:** `python3 check_render.py <the wave's finals>`; failures go back to a
new subagent with the checker output.

**3. Handle escalations.** A final flagged `re-translation recommended` is left out of
`--record`, and goes back to `translate-batch` with its brief (fresh translator, stated
information delta). Everything else proceeds.

**4. Edit the wave.** One raw-blind editor per final, all in one message, prompt below. The
editor edits English in place and writes queries to `reviews/notes/<section>/_queries/`.

**5. Resolve queries.** For any final with queries, send a follow-up task to that final's own
reviser (it already holds raw + final in context; a fresh adjudicator costs ~10× more). For a
segmented revision, send it to the applier. The reviser answers each from the Japanese, applies
what qualifies, appends `## Queries` to its note, re-runs the checker, and replies in ≤3 lines.

**6. Record the wave** — only after the checker is clean and queries are resolved. The command
refuses to record unless the revision note is complete, the editor query file exists, any
non-empty query set has a `## Queries` resolution in the revision note, and the re-translation
brief says it is not needed:

```bash
python3 review_status.py --record final_chapters/arc_7/arc07_ch00{2,3,4}_final.md
```

Record *after* all edits — recording a pre-edit hash leaves the file permanently stale.

**7. After the last wave**, append collected glossary proposals in one edit and report:
finals gated, corrections by stage, queries resolved, anything escalated.

## Segmented revision protocol (>15k JP chars)

1. Divide on the packet's scene map into non-overlapping whole-scene ranges. Each segment
   reviser reads `REVISING.md`, the whole raw and final for context, and the complete supplied-
   speaker log, but compares only its assigned range. It does not edit the final.
2. Each writes `reviews/notes/<section>/_segments/<chapter-id>_sNN.md`: its range, parameter
   counts, speaker verification, and each proposed localized correction as an exact final-line
   number plus fenced `OLD` and `NEW` text. Structural failure gets a re-translation brief,
   not correction blocks.
3. A fresh applier reads the whole raw/final, packet, all segment notes, and `REVISING.md`.
   If any segment found structural failure, it writes the chapter-level re-translation brief
   and leaves the final unchanged. Otherwise it applies non-overlapping corrections in
   descending final-line order, verifies exact OLD text before every replacement, writes the
   normal chapter-level revision note, and runs the checker.
4. The applier remains the chapter's reviser for stage-three query resolution.

## The reviser prompt (stage two)

Fill in the two paths, change nothing else.

> Revise one translated Re:Zero chapter against its Japanese source, as a bilingual reviser.
>
> Raw: `raws_jp/arc_7/arc07_ch002_jp.md`
> Translation to revise in place: `final_chapters/arc_7/arc07_ch002_final.md`
> Translator's supplied-speaker log to verify independently: `<paste the translator's TR-21
> line here, or "none">`
>
> Read `REVISING.md` first and follow it exactly: run `python3 chapter_packet.py <raw>` for
> the binding counts, read the whole raw, then compare source against English sentence by
> sentence to the end — full coverage, never a spot-check. Verify every supplied speaker in
> the translator's log independently. Apply `GLOSSARY.md`, the section glossary
> (`glossary/arc_7.md`), and `REZERO_KNOWLEDGE_BASE.md` only where they describe the same
> source referent and effect; the current raw wins any conflict.
>
> You are not an editor and not a re-translator: correct localized errors in place when
> confident and seamless; no clarity or style edits; escalate structural failure per
> `REVISING.md` (revert your edits, write the `## Re-translation brief`).
>
> Write your note to `reviews/notes/arc_7/arc07_ch002.md` in `REVISING.md`'s format. Then run
> `python3 check_render.py <the final>` and fix what it reports on lines you touched.
> Afterward you may receive one follow-up message carrying the English editor's queries:
> resolve each against the raw (apply meaning-neutral fixes; decline where the confusion is
> the raw's own), append `## Queries` to your note, re-run the checker, reply in ≤3 lines.
> Do not edit any glossary, any raw, or any file other than that one final and your note.
>
> Reply with at most 6 lines:
> 1. clean | N corrections (by parameter: RV-1 n, RV-2 n, RV-3 n, …)
> 2. the corrections, one clause each (or "none")
> 3. supplied-speaker verification: n/n confirmed (+ any overturned, with line)
> 4. checker: pass | remaining failures
> 5. glossary line to append (or "none") — and anything the raw itself gets wrong (or "raw clean")
> 6. re-translation recommended? yes (+ why, one clause) | no

## The editor prompt (stage three)

Fill in the two paths, change nothing else. **Never give this agent the raw, the revision
note, or any Japanese.**

> Edit one chapter of a translated novel as its English editor — line editing and copyediting
> only. Read `EDITING.md` first and follow it exactly.
>
> Edit in place: `final_chapters/arc_7/arc07_ch002_final.md`
> Style sheet (binding): `GLOSSARY.md`, `glossary/arc_7.md`, `REZERO_KNOWLEDGE_BASE.md`.
> Do not open the Japanese raw, any revision note, or any other chapter — you read the way
> the audience reads, and that is the value of the role.
>
> Silent fixes: mechanics, style-sheet enforcement, internal consistency, and sentence-level
> clarity where no plausible reading changes. Everything meaning-dependent — unclear speakers,
> ambiguous referents, possibly-deliberate oddities — is a query, never a fix. Write queries
> to `reviews/notes/arc_7/_queries/arc07_ch002.md`, one line each: `L<line> — <confusion>`
> (`- none` if clean). Then run `python3 check_render.py <the file>` and fix what it reports
> on lines you touched. Edit no other file.
>
> Reply with at most 4 lines:
> 1. N edits (line: n, copy: n) | clean
> 2. worst genuine stumble you found (or "—")
> 3. N queries | no queries
> 4. glossary/style-sheet proposal (or "none")

## Why the pieces are what they are

- **Revision before editing:** accuracy must be settled before the prose is smoothed, or the
  editor polishes errors into permanence. This is the ISO 17100 ordering.
- **The reviser never polishes; the editor never guesses.** Each role's blindness is its
  value: the reviser reads with the Japanese in mind and so cannot judge first-read clarity;
  the editor reads without it and so cannot judge meaning.
- **Queries return to the chapter's own reviser** — the one agent already holding raw and
  final; a continuation costs a fraction of a fresh dispatch and cannot contradict its own
  revision by accident.
- **Hash ledger, not a done-flag:** re-translation automatically un-gates a file, so
  "translated but never checked" cannot happen silently.
- **Notes on disk, not in replies:** capped reports keep a large batch to a few thousand
  session tokens; full reasoning lives in `reviews/notes/`.
