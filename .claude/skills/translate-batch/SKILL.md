---
name: translate-batch
description: Translate many Re:Zero chapters in one prompt without exhausting the session. Use whenever the ask is for more than ~2 chapters, a chapter range, or a whole arc ("translate arc 7", "do ch 20-40", "do the IF routes").
---

# Batch translating (the standard pipeline — drafts are the deliverable)

**The rule that makes this work: the orchestrator never reads a raw and never reads a final.**
Reading one chapter pair costs ~15k tokens of session context; an arc costs more than the
session has. Subagents read and write; the session plans, dispatches, and checks mechanically.

## Limits

- **Waves of 3–5 chapters, never more.** One translator subagent per chapter.
- **Per prompt: at most ~25 chapters, or 2 IF routes.** Say so up front if the request is
  bigger; stopping early is safe and resuming is free (`python3 tools/batch_status.py <arc>`).
- A raw over ~15k Japanese characters is translated in scene-aligned segments (split on
  `tools/chapter_packet.py`'s scene map, ~6–9k JP chars per segment, one translator each, then a
  stitcher assembles and reconciles refrains/names/typography across the seams — the stitch
  step is not clerical and must not be skipped).

## Loop

1. **Plan (no file reads).** Resolve the request to a chapter list with `tools/batch_status.py`.
   Skip chapters that already have a final unless a user-requested audit rejected it **and**
   the retry has a stated information delta (DL-0042).
2. **Dispatch a wave** — all subagents in one message, prompt below verbatim. Resolve each
   chapter's own-arc context from `reading_notes/SPANS.json`: give the translator only the
   relevant detailed-note sections that end before its raw, never notes for the target chapter
   or later chapters.
3. **Gate the wave:** `python3 tools/structure_gate.py <raw> <final>` per chapter (with `--decl`
   if run declarations were returned) plus `python3 tools/check_render.py <the wave's finals>`.
   Exit 0 both → next step. Failures → one targeted mechanical-repair dispatch to a **new**
   subagent with the gate output; never fix a final in the session.
4. **Append glossary proposals after every wave** — section-scoped lines to the section
   glossary, global ones to `GLOSSARY.md`, in one edit. **Reconcile conflicts now:** when two
   parallel translators coined the same new name or term differently, adjudicate it from the
   Japanese meaning, function, and context. The KB governs an established referent's canonical
   spelling; the wiki is a romanization tie-break only. Agent majority is never evidence.
   Append the source-grounded ruling, then have a small subagent enforce it across the affected
   finals, verifying every occurrence against the raw, before the next wave dispatches.
5. **Only then the next wave.** A gated wave with its glossary lines appended is finished —
   the draft is the deliverable. Do not dispatch any further stage (bilingual revision,
   English editing, full-pass machinery) unless the current user explicitly asked for it by
   name in this conversation.

## The translator prompt

Fill in the two paths and both reading-notes placeholders, change nothing else.

> Translate one Re:Zero chapter, Japanese → English, to professional standard.
>
> Raw: `raws_jp/arc_7/arc07_ch002_jp.md`
> Write to: `final_chapters/arc_7/arc07_ch002_final.md`
>
> Read first, in this order: `docs/translation/01_translating.md` (your rules — follow all of them; THE
> PROFESSIONAL CORE is the headline), `GLOSSARY.md` plus the section glossary for this chapter
> (`glossary/arc_7.md` — settled names, voices, and standing decisions, all binding),
> `REZERO_KNOWLEDGE_BASE.md` (canonical spellings for established referents; the raw wins any
> conflict in meaning, withholding, person, tense, register, or deliberate variation), then the digest of the
> immediately preceding arc only: `<digest path>` (earlier arcs and the KB by targeted
> lookup, never end-to-end — token economy is part of the job). Finally read only this targeted
> own-arc context: `<explicit segment path plus the chapter sections ending immediately before
> this raw>`. Do not read the target chapter's notes or any later notes. Reading notes are your
> stand-in for having read the whole novel; they are spoiler-bearing, so never quote them
> anywhere.
>
> Run `python3 tools/chapter_packet.py <the raw>` before writing anything — its counts (dividers,
> wordless beats, repeated runs) are binding; verify its classifications against the raw.
> Then read the whole raw and translate. Never consult `archive/` for phrasing — the retired
> WCT renders there are a record, not a source.
>
> Before you finish, run `docs/translation/01_translating.md`'s "Before handoff" self-check, then
> `python3 tools/prose_gate.py <your final> --raw <the raw>` and
> `python3 tools/check_render.py <your final>`, and fix what they report. Every number is a
> coordinate, not a verdict; REG output over-fires by design.
> Do not edit any glossary, any raw, or any file other than your one final.
>
> Reply with at most 6 lines:
> 1. done | blocked (+ why)
> 2. attest with numbers from the packet: breaks n/n, wordless beat lines n/n preserved,
>    staged names (final first-use line vs raw reveal line, or "none staged"), counted runs
>    n/n, ratio. Numbers only — never quote your prose.
> 3. checker: pass | the remaining failures
> 4. supplied speakers: the attributions you added that the raw carries only implicitly, as
>    `L<line>: <name>` with the raw evidence (or "none")
> 5. any name/term/voice you had to decide, as a glossary line to append (or "none") — and
>    anything the raw itself gets wrong (or "raw clean")
> 6. any ambiguity you resolved and how (or "none")

## Segmented translation protocol (>15k JP chars)

1. Use the packet scene map to assign non-overlapping whole-scene raw line ranges of ~6–9k JP
   chars. Every body paragraph and divider belongs to exactly one range.
2. Each segment translator receives the normal prompt plus its exact raw line range. It still
   reads the whole raw and all required context first, but writes only its assigned range to
   `reviews/work/translation_segments/<section>/<chapter-id>/sNN.md` (body only, no H1). Its
   report uses the normal six lines, scoped to the range.
3. A fresh stitcher reads `docs/translation/01_translating.md`, the style sheet, reading-note context, the whole
   raw, the packet, every segment, and every segment report. It writes the one final with the
   translated H1; reconciles names, voice, refrains, supplied speakers, paragraph boundaries,
   and divider ownership across seams; then performs the complete "Before handoff" self-check
   and runs `tools/check_render.py`. Stitching is a translation judgment pass, never concatenation.
4. The stitcher's capped report is the chapter-level translator report; it must consolidate
   every segment's supplied-speaker log and glossary proposals.

## Re-translating a rejected chapter (only exists when the user requested an audit)

A chapter arriving from a user-requested `revise-chapters` run with a `## Re-translation brief`
is dispatched
with the prompt above **plus**:

> A previous translation of this chapter was rejected at revision. Read
> `reviews/notes/arc_7/arc07_ch002.md` — its `## Re-translation brief` lists what that
> translation got wrong and what the Japanese actually says at each point. Treat it as
> binding: a list of errors to avoid, **not** prose to copy; it does not replace translating
> the raw yourself from scratch.
>
> Retry information delta: `<the new brief, corrected interpretation, rule, glossary/KB
> decision, or tooling change that makes this attempt meaningfully different>`.

Never dispatch a retry with an empty delta line (DL-0042). The new translation goes to a
**fresh** reviser — never the one that wrote the brief.

## Why the pieces are what they are

- **One chapter per subagent:** an agent holding five chapters degrades on the later ones.
  Cost is the same; quality is not.
- **Waves of 3–5:** a bad instruction is caught after a handful of chapters, not forty.
- **Glossary appended every wave:** parallel translators coin names independently; the wave
  boundary is where divergence is caught before it spreads.
- **Subagents never touch the glossaries:** parallel writers clobber each other. They propose;
  the session appends once.
- **The attestation is the audit:** a translator who must report "beats 12/12, breaks 3/3,
  staged names checked at line X vs Y" has to have done the counting.
