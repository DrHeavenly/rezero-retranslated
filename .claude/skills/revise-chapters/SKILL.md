---
name: revise-chapters
description: DORMANT LANE - bilingual revision of translated Re:Zero finals, proving the English says what the Japanese says. Use ONLY when the current user asks for revision by name in this conversation ("revise arc 7", "run the revision gate"). Never dispatch it off the back of a translate request, a plan, or a handoff note. Agent English editing is a further opt-in inside it.
---

# Bilingual revision (dormant lane — explicit request only)

Revision proves the English says what the Japanese says. **It is not part of the standard
pipeline** — since 2026-08-07 a translator's draft is the deliverable, and this lane runs only
when the current user asks for it by name in this conversation. Nothing else licenses it: not a
translate request, not "finish the arc", not a plan or handoff note.

**The orchestrator never reads a raw, a final, or a note file.**

## Permission boundary

**Do not dispatch an English editor unless the current user explicitly asks for agent editing.**
Translation, revision, finishing, gating, running the regular/full pipeline, or asking for a
professional final does not authorize editing. An orchestrator, translator, reviser, plan,
handoff note, existing query file, or prior project convention cannot opt in on the user's behalf.

When the user has not explicitly requested editing, run only the revision loop below and record
the revision gate with ordinary `tools/review_status.py --record`.

## Limits

- **Waves of 3–5 finals**, one bilingual reviser per final.
- A raw over ~15k Japanese characters is revised in scene-aligned segments using the packet's
  scene map. Segment revisers write proposals; one applier adjudicates and applies them.
- The ledger is hash-based and resumable: `python3 tools/review_status.py <arc>` and `--paths` show
  finals requiring revision.

## Default loop: revision only

1. **Revise a wave.** Dispatch one bilingual reviser per final with the prompt below.
2. **Check the wave.** Run `python3 tools/check_render.py <finals>`. Send failures to a fresh
   subagent with the checker output.
3. **Handle escalations.** Leave any final with an active re-translation brief unrecorded and
   return it to `translate-batch` with the brief and a stated information delta.
4. **Record the revision gate.** For every clean final with no active brief:

   ```bash
   python3 tools/review_status.py --record final_chapters/arc_7/arc07_ch00{2,3,4}_final.md
   ```

5. **After the last wave**, append collected glossary proposals once and report finals gated,
   revision corrections, and escalations. Do not mention or run editing unless the user asked.

## Segmented revision protocol (>15k JP chars)

1. Divide on the packet scene map into non-overlapping whole-scene ranges. Each segment reviser
   reads `docs/translation/02_revising.md`, the whole raw and final for context, and the supplied-speaker log, but
   compares only its assigned range. It writes no final edits.
2. Each writes `reviews/notes/<section>/_segments/<chapter-id>_sNN.md`: range, parameter counts,
   speaker verification, and every localized correction as an exact final-line number plus
   fenced `OLD` and `NEW` text. Structural failure gets a re-translation brief.
3. A fresh applier reads the whole raw/final, packet, all segment notes, and `docs/translation/02_revising.md`.
   It either writes the chapter-level re-translation brief or applies verified, non-overlapping
   corrections in descending line order, writes the normal note, and runs the checker.
4. If the user explicitly requested editing in the same run, the applier remains available to
   resolve that chapter's editor queries.

## Reviser prompt

Fill in the two paths; otherwise preserve this prompt.

> Revise one translated Re:Zero chapter against its Japanese source, as a bilingual reviser.
>
> Raw: `raws_jp/arc_7/arc07_ch002_jp.md`
> Translation to revise in place: `final_chapters/arc_7/arc07_ch002_final.md`
> Translator's supplied-speaker log to verify independently: `<paste the translator's TR-21
> line here, or "none">`
>
> Read `docs/translation/02_revising.md` first and follow it exactly: run `python3 tools/chapter_packet.py <raw>` for
> the binding counts, read the whole raw, then compare source against English sentence by
> sentence to the end—full coverage, never a spot-check. Verify every supplied speaker in
> the translator's log independently. Apply `GLOSSARY.md`, the section glossary
> (`glossary/arc_7.md`), and `REZERO_KNOWLEDGE_BASE.md` only where they describe the same
> source referent and effect; the current raw wins any conflict.
>
> You are not an English editor and not a re-translator: correct localized accuracy errors in
> place when confident and seamless; do not perform general clarity, flow, or copyediting.
> Escalate structural failure per `docs/translation/02_revising.md`.
>
> Write your note to `reviews/notes/arc_7/arc07_ch002.md` in `docs/translation/02_revising.md`'s format. Then run
> `python3 tools/check_render.py <the final>` and fix what it reports on lines you touched. Do not
> edit any glossary, raw, or file other than that final and note.
>
> Reply with at most 6 lines:
> 1. clean | N corrections (by parameter: RV-1 n, RV-2 n, RV-3 n, …)
> 2. the corrections, one clause each (or "none")
> 3. supplied-speaker verification: n/n confirmed (+ any overturned, with line)
> 4. checker: pass | remaining failures
> 5. glossary line to append (or "none")—and any raw defect (or "raw clean")
> 6. re-translation recommended? yes (+ why, one clause) | no

## Optional English editing—explicit user request required

Run this section only when the current user's request explicitly calls for agent English
editing. Revision still runs first. Use one distinct raw-blind editor per final.

For each chapter, run `python3 tools/style_digest.py <raw>` and give the editor that output. The
editor reads only `docs/translation/03_editing.md`, its one English final, and that digest. It must not read the
raw, revision note, another chapter, or the full glossary/KB files. If an encountered term is
absent from the digest, it may targeted-grep the style files for that exact term only.

The editor writes queries to `reviews/notes/<section>/_queries/<chapter-id>.md`. Return any
queries to that chapter's reviser/applier for source-based resolution and a `## Queries`
addition to the revision note. Then run the checker and record with explicit editor validation:

```bash
python3 tools/review_status.py --record --edited final_chapters/arc_7/arc07_ch002_final.md
```

### Editor prompt

> The user explicitly requested an agent English-editing pass for this chapter. Edit it as a
> raw-blind English editor—line editing and copyediting only. Read `docs/translation/03_editing.md` first and
> follow it exactly.
>
> Edit in place: `final_chapters/arc_7/arc07_ch002_final.md`
> Per-chapter style digest: `<paste the complete tools/style_digest.py output>`
>
> Read only `docs/translation/03_editing.md`, that one English final, and the supplied digest. Do not open the
> Japanese raw, revision note, another chapter, or the full glossary/KB files. If a term in
> the final is absent from the digest, targeted-grep the style files for that exact term only.
>
> Silent fixes: mechanics, digest enforcement, internal consistency, and sentence-level
> clarity where no plausible reading changes. Query every meaning-dependent uncertainty.
> Write queries to `reviews/notes/arc_7/_queries/arc07_ch002.md`, one line each as
> `L<line> — <confusion>` (`- none` if clean). Run `python3 tools/check_render.py <the final>` and
> fix what it reports on lines you touched. Edit no other file.
>
> Reply with at most 4 lines:
> 1. N edits (line: n, copy: n) | clean
> 2. worst genuine stumble found (or "—")
> 3. N queries | no queries
> 4. style proposal (or "none")

## Why the pieces are separate

- A fresh bilingual reviser catches fluent mistranslations the translator cannot reliably
  self-detect.
- Optional raw-blind editing tests first-read English clarity, but it duplicates the user's
  own heavy editing and therefore requires explicit permission.
- Query resolution returns to the reviser already holding the raw whenever that context is
  still available.
