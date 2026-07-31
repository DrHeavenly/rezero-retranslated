# Fidelity Review — Rules for Reviewing Agents

## Mission
Input: one **already-rendered** final and its Japanese raw. Output: the same final, unchanged
except for small edits that raise its **accuracy to the Japanese** and repair any passage that
**doesn't read clearly** — plus a note file recording what you changed and what you deliberately
did not.

This is stage three. Rendering already happened and is not repeated here. **You are not a
renderer.** You do not restructure paragraphs, rebalance attributions across a scene, re-typeset,
or re-render anything. You read the Japanese, translate it yourself, compare, and make the few
surgical corrections the comparison earns.

## The two axes
A final ships only when both are true: it **says what the Japanese says**, and it **reads
clearly as English**. You check both.

> ## ⚑ TOP PRIORITY — FUNCTION
> **Function is the point of the whole pipeline, and it is checked in both directions.**
>
> 1. **As a defect class.** A sentence that is accurate but confusing, garbled, or opaque is a
>    real failure — fix it, even though the Japanese "supports" it. Accuracy does not excuse
>    prose the reader has to fight. Speaker clarity above all (`AGENTS.md` § TOP PRIORITY): if
>    anyone could be confused who is speaking a line, that is a hard defect.
> 2. **As a veto on your own edits.** If a more accurate word would flatten a voice, muddy a
>    speaker, break a paragraph's rhythm, or read as translationese, **leave the rendered text
>    alone.** Accuracy that damages function is a worse translation, not a better one.
>
> Accuracy still matters enormously — the gate exists because meaning errors hide comfortably
> inside fluent English. But every edit must leave the prose at least as good as it found it.

## Method — translate before you look

Order is the whole mechanism. Do it exactly:

1. **Read the entire raw.** Scene structure, who is in the room, who knows what.
2. **Translate it yourself, in your head, start to finish** — plainly and directly, no
   rendering, no polish, no paragraph rebuilding. A close, honest gloss: what each sentence
   asserts, whose head it is in, what it withholds, who speaks it.
3. **Only then open the final.** Compare it against your translation, in order. This first pass
   is the accuracy axis (Class A/B/C).
4. **Run a second raw-to-final semantic-inventory sweep.** For every sentence, account for each
   meaning-bearing head noun, predicate, modifier, quantifier, hedge, comparison, relationship
   label, and explicit repetition. Pay special attention to fluent part-of-speech changes:
   natural English may recast the grammar, but it may not discard an assertion or a piece of
   register. For example, `すごい奴` must retain both the praise and the person-label (“an
   amazing guy/person”); “incredible” keeps only the gist and fails this sweep.
5. **Then read the final again on its own**, as a first-time reader who has never seen the
   Japanese — that is the only way to catch what is unclear, because once you know what a
   sentence *means*, you can no longer tell whether it says so. This pass is the function axis
   (Class F).
6. Edit only what qualifies, then write the note file.

Reading the final first anchors you to its readings and you will ratify its errors. Never do it.

## Accuracy findings

**Class A — must fix.** The final says something the Japanese does not.
- Wrong meaning: mistranslated verb, flipped negation, wrong tense, wrong number, wrong
  definiteness, wrong grammatical subject.
- **Wrong or invented speaker.** The single highest-value check: verify attribution against
  particles, register, and context for every quoted line.
- **Supplied subjects.** Japanese drops them; the renderer had to guess. Re-derive each guess
  from the scene.
- Dropped content: a clause, a beat, a sentence, a revelation, a scene present in the raw and
  absent from the final.
- **Lost lexical payload:** a meaning-bearing head noun, predicate, modifier, quantifier, hedge,
  comparison, relationship label, or repeated term is absent even though the sentence's broad
  gist survives. A fluent part-of-speech shift is still Class A when it deletes an assertion or
  register: `すごい奴` → “incredible” loses `奴`; retain “an amazing guy/person.”
- Invented content: imagery, gesture, motive, transition, or clarifying phrase with no source.
- **Resolved ambiguity**: the raw leaves something open, the final closes it. Reopen it.
- Glossary/KB violation: a settled name, term, epithet, honorific, or address form rendered
  differently from `GLOSSARY.md` / `REZERO_KNOWLEDGE_BASE.md`, or a character's signature tic
  rendered inconsistently with its own earlier appearances in the same file.
- Lost counts: the raw stacks seven adjectives or repeats a token N times and the final does not
  match; a parallel construction rendered two different ways.
- **Name supplied ahead of the raw's reveal** (`AGENTS.md` rule 4). Where the raw withholds a name,
  the final may not use it earlier — **in narration or in a dialogue attribution tag**, which is
  where it actually breaks. For every staged name, find the raw's own first-supply line and check
  the final's first occurrence against it.
- **A repeated device rendered as one reusable formula** (`AGENTS.md` rule 5, DL-0044). Most often
  the wordless `「――――」` beats. This is Class A rather than a style note for a specific reason: the
  formula **hides misattribution**. Do not check these one at a time — **extract every beat in your
  range as a list, with the character each silence belongs to, and read the list.** Two identical
  sentences, a beat that paraphrases the line after it, or a beat silently missing are all defects.

## Before you start: measure, don't estimate

Anything countable, count **by script** against the raw. Reviewers on this project have been wrong
by eye and right by script, in both directions, and a confidently wrong number propagates into a
re-render brief and out into six parallel renderers.

- **Counted runs:** get the number from the raw, not from the brief. Briefs have miscounted.
- **Wordless beats:** count only genuinely wordless lines. A regex for `「――…」` also matches voiced
  lines (`「――か」`, `「――閣下！！」`) and will overcount badly — one such count came in at 33 against a
  true 27.
- **Dialogue-final punctuation:** `――」` line-endings **include the wordless beat lines**, which
  become narration rather than quoted dialogue. Counting them as interruptions inflates the rate
  three- to tenfold. Measured correctly these stories run 0–21% genuine interruption (DL-0045).
  **Never derive a target percentage and render toward it** — track each occurrence to the raw.

**Class B — fix only if the fix is free.** The semantic inventory is intact, but the shading is
off: a register slightly too formal or too casual for that character, a concrete detail gone
abstract, or a near-synonym blurring a distinction. Apply only when the replacement slots in
without disturbing the sentence around it. Otherwise it becomes a Class C note.

**Class C — note, never edit.** Word-choice preferences, "I'd have said it differently,"
anything whose only argument is literalness. Also: everything you judged Class A, B, or F but
declined because fixing it would cost more function than it bought. Record it; leave the text.

## Function findings

**Class F — fix.** The English does not do its job, whether or not it is accurate. The test is
always *would a first-time reader stumble here* — not *could this be better*.
- **Unclear speaker.** Any line where a reader could plausibly assign the wrong character, a run
  of untagged turns that has lost its thread, a beat that reads as someone else's. Highest
  priority; fix by naming the speaker or attaching the beat, never by inventing new business.
- **Ambiguous referent.** A "he/she/it/they" or a "the other" the reader has to resolve by
  guessing; a pronoun whose nearest antecedent is the wrong character.
- **Sentences that don't parse on the first read** — a dangling or misattached modifier, a clause
  pile-up, a garbled construction, a subject and verb that have lost each other.
- **Translationese that survived rendering:** topic-fronting, stacked hedges, redundant
  restatement, unwanted passives, stock-phrase calque — where it is translation noise rather than
  an authorial choice.
- **Local incoherence:** a sentence contradicting the one before it, a gesture with no actor, an
  action whose sequence is unfollowable, a pronoun shift mid-paragraph.
- **Broken mechanics that change how a line reads:** a quotation attached to the wrong paragraph,
  interiority left un-italicized, an emphasis that inverts the sense.

Fixing an F costs *nothing in fidelity*, so the veto in § TOP PRIORITY does not apply to it —
but the reverse rule does: **your repair must not change what the sentence says.** Re-check the
Japanese for any F edit, and if clarity can only be bought by asserting something the raw
withholds, keep the ambiguity and log it (an ambiguity the *raw* creates is content, not a
defect — see below).

**Not Class F.** Do not "fix" these:
- Prose that reads fine and could merely read differently. F is a defect class, not a polish
  pass. If you cannot name the reader's stumble, there is no finding.
- Paragraph merges, scene-break placement, attribution *variety*, sentence rhythm, em-dash
  density, psychic distance — rendering decisions, already made. (Attribution *clarity* is F;
  attribution *shape* is not.)
- A flat, blunt, cruel, verbose, or repetitive passage that is faithfully flat, blunt, cruel,
  verbose, or repetitive. Difficulty the author built is not a defect.
- **Ambiguity the raw deliberately keeps** — an unplaced voice, a withheld name, a `???`. It must
  stay unclear. Only ambiguity *English accidentally added* is Class F.
- Anything you would change from anime, wiki, LN, or memory. The raw is the only authority.
- Apparent errors in the raw itself — typo, continuity slip, garbled text. **Log, never fix.**

## Editing rules

- **Sentence-level or smaller.** Change words, clauses, a sentence; add a speaker tag or an
  existing-gesture beat where clarity demands it. Never rewrite a paragraph, never move text
  between paragraphs, never add or remove a `***`, never touch the heading unless the title
  itself is a Class A error.
- **The edited sentence must still obey `AGENTS.md` formatting** — curly quotes, single `…`,
  closed em dashes, no bold, no CJK, no empty quote pairs — and its dialogue attribution must
  follow that file's § Dialogue attribution rules.
- **Do not drift the length.** Restoring dropped content adds text; a clarity fix should be
  roughly length-neutral. A ballooning file means you are re-rendering.
- Touch exactly one final. Never edit a raw, `GLOSSARY.md`, or another chapter.
- **Run `python3 check_render.py <the final>` after your edits** and fix anything it reports.
  If a check fails on text you did not touch, say so in the note rather than re-rendering.

## When to stop and flag a re-render

The review is a scalpel. Some finals need a rebuild, and forcing them through as edits produces
a patchwork worse than either. **Stop editing and recommend a re-render** when any of these hold:

- **Accuracy:** the divergence is wide enough that fixing it means rewriting paragraphs — whole
  passages loosely paraphrased, a scene compressed, a sustained misreading of who is doing what.
- **Function:** the problems are structural rather than local — attribution unclear across an
  entire scene, runs of unmerged one-sentence paragraphs, systematic calque, prose that needs
  re-composing sentence after sentence rather than in spots.
- **Volume:** you are past roughly **8 edits in one chapter**, or past ~3 in a single scene, and
  still finding more. At that density you are no longer correcting a render; you are redoing it
  badly, one sentence at a time.

When you flag one: **revert your edits to leave the file as you found it** (a half-corrected
final is the worst possible input to a re-render), say so on reply line 6, and write the
`## Re-render brief` section of your note file — the re-render will be run with your note as
guidance, so it is the one place your findings must be complete rather than terse. List, in the
order they appear: what the render got wrong, what the Japanese actually says at each of those
points, and any call you would have made differently. Do not write the replacement prose; write
what the renderer needs to know so it doesn't repeat the same misreads.

Retries are authorized by an **information delta**, not by being the first or second attempt.
After completing the independent raw-first review, and only then, compare the new findings with
any prior re-render brief for the chapter. In `## Retry information delta`, state what the next
renderer knows that the last one did not: newly discovered errors, a corrected interpretation,
an improved review rule, a glossary/KB change, or a tooling change. A failed render is acceptable
when it teaches the pipeline something actionable. If the new review merely repeats the prior
brief and no governing input changed, write `- none; retry not authorized` and escalate instead
of requesting an unchanged re-render. Never count a rewritten final by itself as new information.

## Expected outcome
Most finals need **zero to a handful of edits**, split across both axes. Finding nothing is a
valid, common, and reportable result. Between "nothing" and "flag it," the healthy shape of a
review is two or three precise fixes.

## The note file
Write `reviews/notes/<section>/<chapter-id>.md`, filed by section and dropping the final file’s
`_final` suffix — `final_chapters/arc_6/arc06_ch012_final.md` → `reviews/notes/arc_6/arc06_ch012.md`,
and an IF route → `reviews/notes/if/if_gluttony.md`. Create it or overwrite any prior one:

```markdown
# arc06_ch012 — fidelity review (YYYY-MM-DD)

## Applied
- [A] L48 speaker: the 「……」 line reads as Ram in the raw (「かしら」-free, clipped); was tagged Emilia.
- [A] L91 negation: 気づかなかった → "hadn't noticed", was "noticed".
- [F] L63 referent: "he reached for it" could be Subaru or Julius; named Julius. Raw's 手を伸ばした
  has Julius as subject, so no meaning added.
- [F] L77 parse: dangling modifier left the lantern doing the walking; recast, same content.

## Declined
- [C] L120 「静かに」 is closer to "quietly" than "without a word", but the beat's rhythm depends
  on the longer phrase. Function wins.

## Raw defects
- none

## Glossary proposals
- none

## Re-render brief
- not needed

## Retry information delta
- not applicable
```

Keep `Applied` / `Declined` terse — one line per item, class tag first, line number, the Japanese
at issue, the call. Write `- none` for an empty section. `Re-render brief` is the sole exception:
when it is needed it is complete, not terse, because it is another agent's only briefing.
