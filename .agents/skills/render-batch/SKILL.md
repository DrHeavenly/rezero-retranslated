---
name: render-batch
description: Render many Re:Zero chapters in one prompt without exhausting the session. Use whenever the ask is for more than ~2 chapters, a chapter range, or a whole arc ("render arc 1", "do ch 20-40", "finish the IF routes").
---

# Batch rendering

**The rule that makes this work: the orchestrator never reads a raw and never reads a final.**
Reading one chapter pair costs ~15k tokens of session context; an arc would cost more than the
session has. Subagents read and write; the session only plans, dispatches, and checks. If you
find yourself about to Read a raw, you have already broken the system.

Everything else here follows from that.

## First: is one subagent enough for this file?

**One renderer per chapter is right; one renderer per *long* file is not.** A chapter raw is ~12k
Japanese characters. The IF routes run 11k–58k. A single agent holding five chapters' worth
degrades on the later ones — the same failure this skill exists to prevent, just inside one file
instead of across four.

**Rule: if a raw exceeds ~15k Japanese characters, render it in scene-aligned segments and stitch.**

1. **Write a story brief first.** One agent reads the whole raw end to end and produces a decision
   sheet: scene map, cast, voice notes, every settled term, **every wordless beat with the character
   it belongs to**, every counted run verified **by script**, and the continuity hazards — which
   names are staged and on which raw line each becomes available. This is what keeps parallel
   renderers agreeing. It is a decision sheet, **not prose to copy**; each renderer still translates
   its own scenes from the Japanese.
2. **Split on the raw's own scene dividers**, never mid-scene, into ~6–9k JP-char groups.
3. One renderer per group, in parallel. Each emits only its prose — no heading, and no `***` at its
   range edges, since the stitcher supplies the seam.
4. **A stitcher assembles and reconciles.** This step is not clerical and must not be skipped: it
   catches what no single renderer can see. On this project it found a refrain rendered three
   different ways across segments, five instances of a name a brief had got wrong, 44 spaced em
   dashes, and repeated beats that were only visible once the file was whole.
5. Then review it — segment-parallel too, per `review-batch`.

**The brief is fallible.** Briefs on this project miscounted a repeated run (11 vs a true 14),
placed a beat in the wrong segment, and invented a character spelling that contradicted
`GLOSSARY.md`. Renderers caught all three. **`GLOSSARY.md` and the KB outrank any brief** — where
they disagree, the brief has a bug. Tell renderers to verify a brief's counts against the raw
rather than trusting them.

## Loop

**1. Plan (no file reads).** Resolve the request to a list of chapters with `ls`. Skip any that
already have a final unless review rejected it **and** the retry has a stated information delta.
The batch is resumable; re-rendering with unchanged inputs is pure waste.

```bash
python3 batch_status.py 6        # -> per-chapter todo/done for an arc, plus the total
```

**2. Dispatch in waves of 4.** One subagent per chapter, `general-purpose`, all four in a single
message so they run in parallel. Four is the balance point: enough to keep the wall clock sane,
few enough that a bad instruction is caught after 4 chapters and not 40. Use the prompt below
verbatim — it is short on purpose, because the subagent reads the real rules from AGENTS.md
itself rather than having them re-explained.

**3. Check the wave** (cheap, mechanical, no context):

```bash
python3 check_render.py final_chapters/arc_6/arc06_ch0{12,13,14,15}_final.md
```

Exit 0 → wave is done, start the next. Failures → send the failing file back to **a new
subagent** with the checker output; never fix a final in the session, since that means reading it.

**4. After the last wave**, append the collected glossary proposals (step 5 of the report) to
`GLOSSARY.md` in one edit.

**5. Review the batch.** A render is not finished until it has passed the accuracy gate — switch
to the **`review-batch` skill** and run it over exactly the chapters this batch rendered
(`python3 review_status.py --paths 6` lists what is outstanding). Then report to the user:
chapters rendered, checker state, review edits applied, anything flagged. If the batch is too
large to review in the same prompt, say so and leave the ledger to resume from — never report a
batch as done while it is unreviewed.

## The subagent prompt

Fill in the two paths, change nothing else.

> Render one Re:Zero chapter, Japanese → publication-quality English.
>
> Raw: `raws_jp/arc_6/arc06_ch012_jp.md`
> Write to: `final_chapters/arc_6/arc06_ch012_final.md`
>
> Read first, in this order: `AGENTS.md` (the rules — follow all of them, especially SPEAKER
> CLARITY), `GLOSSARY.md` (settled names, voices, and DL- decisions — these are binding),
> `REZERO_KNOWLEDGE_BASE.md` (canonical spellings, wins by default), and
> `final_chapters/arc_6/arc06_ch055_final.md` (the house-style exemplar).
>
> Then read the whole raw before writing anything, translate from the Japanese, and render.
> Never consult `legacy_wct/`, `chapters/`, or `if_routes/` for phrasing.
>
> Before you finish, run `python3 check_render.py <your final>` and fix what it reports.
> Do not edit `GLOSSARY.md`, any raw, or any file other than your one final.
>
> Reply with at most 5 lines:
> 1. done | blocked (+ why)
> 2. checker: pass | the remaining failures
> 3. any name/term/voice you had to decide, as a glossary line to append (or "none")
> 4. anything the raw itself gets wrong — typo, continuity error, garbled text (or "none")
> 5. any ambiguity you resolved and how (or "none")

## Re-rendering a chapter the review rejected

A chapter can arrive here from `review-batch` rather than from `batch_status.py`: its previous
render failed the gate badly enough that editing it was the wrong move. Dispatch it with the
prompt above **plus these lines**:

> A previous render of this chapter was rejected at review. Read `reviews/notes/arc06_ch012.md` —
> its `## Re-render brief` lists what that render got wrong and what the Japanese actually says at
> each point. Treat it as binding: do not repeat those misreads. It is a list of errors to avoid,
> **not** prose to copy, and it does not replace translating the raw yourself from scratch.
>
> Retry information delta: `<state the new/revised brief, corrected interpretation, rule,
> glossary/KB decision, or tooling change that makes this attempt meaningfully different>`.

The brief is the only case where a renderer reads English about the chapter before translating
it, and it is deliberately a list of *errors*, never phrasing — a brief that supplied sentences
would anchor the new render exactly the way reading WCT would. Overwrite the old final in place
and send the result back through `review-batch` with a fresh subagent. Do not dispatch a retry
when the information-delta line is empty or merely says that the final will be rewritten.

## Why the pieces are what they are

- **One chapter per subagent, not five.** A subagent that renders five chapters holds all five
  in its own context and degrades on the later ones — the exact failure the rules exist to
  prevent. Cost is the same either way; quality is not.
- **Subagents never touch `GLOSSARY.md`.** Parallel writers would clobber each other. They
  propose lines, the session appends once.
- **Report capped at 5 lines.** 40 chapters × 5 lines is a few hundred tokens back into the
  session. Prose reports are what actually exhausts a batch run.
- **`check_render.py` replaces the mechanical half of the shipping checklist.** It is calibrated
  against the shipped finals, so a failure means something real. It cannot see speaker clarity,
  attribution balance, or craft — those stay with the renderer, which is why the subagent is
  pointed at the rules and the exemplar rather than at a summary of them.

## Scale and honesty

~4 chapters per wave, and a wave is not fast. A 20-30 chapter batch is a comfortable prompt;
a 90-chapter arc is several. **Say so up front** rather than starting a run that cannot finish —
and because the batch skips finished chapters, stopping early is safe and resuming is free.

Only chapters with a raw can be rendered (`raws_jp/`). Ch 1-54 of Arc 6 and every other arc now
have raws; the Lust IF does not and cannot be rendered (DL-0034). Never fall back to WCT English.
