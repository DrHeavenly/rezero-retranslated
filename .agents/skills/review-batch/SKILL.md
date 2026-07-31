---
name: review-batch
description: Fidelity-review rendered Re:Zero finals against their Japanese raws — the accuracy gate that follows rendering. Use for any review of more than ~2 finals ("review arc 6", "check ch 20-40 against the raws", "review what I just rendered"), and at the end of every batch render.
---

# Batch reviewing

The gate at the end of the pipeline. Rendering makes the English read like the light novel;
**reviewing proves it still says what the Japanese says — and that it actually reads clearly.**
A final is not shipped until both boxes are checked.

Two axes, both checked on every file: **accuracy** (Class A/B — the final says something the raw
does not) and **function** (Class F — a passage a first-time reader stumbles over, whether or not
it is accurate). An accurate sentence that confuses the reader is a real defect and gets fixed.

**Same rule as `render-batch`: the orchestrator never reads a raw, a final, or a note file.**
Subagents read and edit; the session plans, dispatches, and records. If you are about to Read a
final, you have broken the system.

A review is *much* cheaper than a render — no English-literary stage, no house-style exemplar,
no craft pass, and most finals come back with zero or one edit. Waves are 6, not 4.

## What this is not
Not a re-render. The reviewer makes **small, sentence-level corrections** and nothing else — no
paragraph restructuring, no scene-level attribution rebalancing, no polish pass on prose that
already works. Function is both a defect class and a veto: an accurate word that damages the
prose is not applied. The full rules the subagent follows are in `REVIEW.md`.

## First: is one subagent enough for this file?

**One reviewer per final is right for a chapter and wrong for a long one.** A chapter raw is
~12k Japanese characters. The IF routes run 11k–58k — up to five chapter-equivalents — and
`REVIEW.md`'s mechanism (translate the whole raw yourself, then a semantic-inventory sweep, then a
clean-eyes function read) degrades badly at that length. The later scenes get a skim, and the later
scenes are where the defects hide.

**Rule: if a raw exceeds ~15k Japanese characters, review it in segments, not in one pass.**

```bash
python3 -c "import re,sys;from pathlib import Path;
print(len(re.findall(r'[぀-ヿ㐀-䶿一-鿿]', Path(sys.argv[1]).read_text(encoding='utf-8'))))" raws_jp/if/if_wrath_jp.md
```

**Segment-parallel review**, which found what a whole-file pass missed on six of seven IF routes:

1. Split the story on **its own scene dividers** into chapter-sized slices (~6–9k JP chars). Raws
   use different divider glyphs — `※` rows, `△▼△▼△▼△`, `× × ×`, and some raws use **two kinds** —
   so define a divider the way `check_render.py` does, by what it *lacks*, not by a glyph list.
2. One reviewer per slice, all in parallel, each given its raw range **and** its final range.
3. Reviewers are **read-only**: they write `OLD`/`NEW` edit blocks to
   `reviews/notes/<section>/_segments/<story>_sN.md`. Parallel agents editing one file clobber each
   other. (Say this explicitly and still expect a few to edit anyway — verify before applying.)
4. An **applier** then applies every proposed edit in **descending line order**, merges the segment
   notes into the one story note, and runs `check_render.py`.

The orchestrator still reads nothing: the segmenter emits line ranges only.

**Why this finds more.** Each reviewer works at the length the method was designed for, and
because several independent reviewers cover one story, a defect that recurs shows up as the *same
finding from different agents* — which is how you tell a systematic failure from a scatter of nits.
Six of seven IF routes failed on aggregate while most individual segments reported "no re-render
needed"; that signal only exists when the story is reviewed in parallel pieces.

**The story-level call is yours, not the segments'.** A reviewer sees its own slice and will judge
locally. Sum the edits across segments, divide by chapter-equivalents, and read the systematic
findings together. Past ~8 edits per chapter-equivalent, or **any** defect that recurs across
segments and cannot be fixed by a sentence-level edit, is a re-render regardless of what the
individual segments recommended.

## Loop

**1. Plan (no file reads).**

```bash
python3 review_status.py 6                  # todo / stale / reviewed for an arc
python3 review_status.py --paths 6          # just the paths, one per line
```

The gate is hash-based: a final that changed since its review shows as **stale** and comes back
round. Reviewed-and-unchanged finals are skipped, so a batch is always resumable and re-running
costs nothing.

**2. Dispatch in waves of 6.** One subagent per final, `general-purpose`, all six in a single
message so they run in parallel. Prompt below, verbatim — it is short because the subagent reads
the real rules from `REVIEW.md` itself.

**3. Check the wave** (cheap, mechanical, no context) — the reviewer edited the file, so the
mechanical checks have to hold again:

```bash
python3 check_render.py final_chapters/arc_6/arc06_ch0{12,13,14,15,16,17}_final.md
```

Failures → send that file back to **a new subagent** with the checker output. Never fix a final
in the session; that means reading it.

**4. Record the wave.** Only after the checker is clean:

```bash
python3 review_status.py --record final_chapters/arc_6/arc06_ch0{12,13,14,15,16,17}_final.md
```

This stamps each final's current hash into `reviews/ledger.tsv`. Record *after* edits, never
before — recording a pre-edit hash would leave the file permanently stale.

**5. After the last wave**, append the collected glossary proposals to `GLOSSARY.md` in one
edit, and report: finals reviewed, total edits applied, anything flagged as a raw defect or a
re-render candidate.

## The subagent prompt

Fill in the two paths, change nothing else.

> Fidelity-review one rendered Re:Zero final against its Japanese raw.
>
> Raw: `raws_jp/arc_6/arc06_ch012_jp.md`
> Final to review and edit in place: `final_chapters/arc_6/arc06_ch012_final.md`
>
> Read `REVIEW.md` first and follow it exactly, including the order of operations: read the
> whole raw and translate it yourself **before** you open the final. Opening the final first
> anchors you to its readings and invalidates the review. Check both axes — accuracy against
> your own translation, then perform `REVIEW.md`'s raw-to-final semantic-inventory sweep so
> fluent paraphrase has not dropped a head noun, predicate, modifier, quantifier, hedge,
> comparison, relationship label, or repetition. Only then read the final alone, as a
> first-time reader, for anything unclear.
>
> Also binding: `GLOSSARY.md` (settled names, voices, DL- decisions) and
> `REZERO_KNOWLEDGE_BASE.md` (canonical spellings). From `AGENTS.md` you need only § Formatting
> and § Dialogue attribution. You are **not** re-rendering: no paragraph restructuring, no
> scene-level attribution rebalancing, no style edits on prose that already works. Small and
> surgical. Skip any fidelity fix that would cost more function than it buys, and log it as
> declined.
>
> Write your note file to `reviews/notes/arc_6/arc06_ch012.md` in the format `REVIEW.md` gives.
> Then run `python3 check_render.py <the final>` and fix what it reports.
> Do not edit `GLOSSARY.md`, any raw, or any file other than that one final and your note.
>
> If the file hits any of `REVIEW.md`'s re-render triggers, revert your edits, leave the final
> exactly as you found it, and write a complete `## Re-render brief` in the note instead.
>
> Reply with at most 7 lines:
> 1. clean | N edits applied (A/B: n, F: n)
> 2. the Class A findings, one clause each (or "none")
> 3. the Class F findings, one clause each (or "none")
> 4. checker: pass | the remaining failures
> 5. any glossary line to append (or "none")
> 6. anything the raw itself gets wrong (or "none")
> 7. re-render recommended? yes (+ why, one clause) | no

## Line 7 exists for the one case this system cannot fix

A scalpel cannot rebuild a house. When a final is wrong at paragraph scale — widely paraphrased,
unclear across a whole scene, systematically calqued, or simply past ~8 edits and still going —
the reviewer must **stop editing, revert, and say so** rather than quietly re-rendering inside a
review. A reviewer that returns twenty edits on one chapter is reporting a bad render, not doing
a good review, and a half-corrected final is the worst possible input to the re-render.

**Handling a flagged file** (orchestrator, still reading nothing):

1. Leave it out of `--record`. It stays unreviewed, which is correct — it has not passed.
2. Re-render it with the `render-batch` subagent prompt **plus one added line**, which is the
   whole point of the brief:

   > A previous render of this chapter was rejected at review. Read
   > `reviews/notes/arc_6/arc06_ch012.md` — its `## Re-render brief` lists what that render got wrong
   > and what the Japanese actually says at each point. Treat it as binding: do not repeat those
   > misreads. It is a list of errors to avoid, **not** prose to copy, and it does not replace
   > translating the raw yourself from scratch.

3. Review the new render, in a later wave, with a **fresh subagent** — never the one that wrote
   the brief, and never the one that rendered it.
4. After the independent review is complete, compare the new brief with the prior brief. Retry
   only when there is a concrete information delta: newly found errors, a corrected raw
   interpretation, a changed rule, a glossary/KB decision, or a tooling improvement. Include
   that delta in the next renderer’s prompt. If the review adds no actionable information and
   the governing inputs are unchanged, stop and surface it to the user.

## Why the pieces are what they are

- **Translate-before-reading is the entire quality mechanism.** A reviewer who reads the English
  first will confirm it. Everything else in the skill is bookkeeping around that one rule.
- **The function axis is a second read, deliberately.** Once you know what a sentence means, you
  cannot tell whether it says so. Clarity has to be judged on a pass where the Japanese is out of
  mind, which is why `REVIEW.md` orders it after the comparison rather than folded into it.
- **The re-render path is bounded by information change, not attempt count.** Failed renders are
  useful when they improve review or teach the next renderer something concrete. Repeating the
  same raw, rules, glossary, tooling, and brief is prohibited; a rewritten final alone is not a
  delta.
- **Hash ledger, not a done-flag.** The gate has to survive re-renders. A file that changes after
  review is automatically un-reviewed, so "rendered but never accuracy-checked" cannot happen
  silently.
- **One final per subagent.** Same reason as rendering: a subagent holding six chapters degrades
  on the later ones, and the later ones are exactly where a missed meaning error hides.
- **Notes on disk, not in the reply.** The 6-line cap keeps a 90-file batch to a few thousand
  tokens of session context; the full reasoning stays in `reviews/notes/` where it can be read
  later without costing anything now.
- **Subagents never touch `GLOSSARY.md`.** Parallel writers clobber each other. They propose, the
  session appends once.

## Scale and honesty

~6 finals per wave, and a wave is faster than a render wave but not instant. A 30-40 file review
is a comfortable prompt; a 90-file arc is two or three. **Say so up front.** Stopping early is
safe — the ledger makes resuming free.

Only finals with a raw can be reviewed. A final with no raw (`check_render.py` warns) cannot be
accuracy-checked and stays unreviewed rather than being waved through.
