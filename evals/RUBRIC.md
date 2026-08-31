# RUBRIC.md — how each axis is scored

Read with `README.md`. This file exists so a score is reproducible by someone who was not in
the conversation that produced it. Every axis below is either a count or a forced choice.
**Nothing is scored on a 1–5 impression scale**, because impression scales drift between
judges, between sessions, and between the same judge on a Tuesday.

---

## S — Structure (machine, exact)

Computed by `python3 evals/eval_run.py structure <run>`. Per candidate:

| Check | Source of truth | Failure |
| --- | --- | --- |
| paragraph count | non-blank, non-divider raw lines in scope | any delta |
| divider count | raw divider rows | any delta |
| wordless-beat count | packet's WORDLESS classification | any delta |
| beat dash counts | per-beat dash count, `――` = two em dashes | any per-beat delta |

**Score: exact / not exact.** No partial credit — a paragraph delta of 1 and a delta of 40
are both a structural failure, and the reviews' own measurement (100 of 106 shipped finals
fail, *all* in the merge direction) is what makes a hard bar the right call here.

`ratio` (English non-space chars ÷ JP chars) is reported but **is not a check**. The band in
`tools/check_render.py` was calibrated on legacy output that merges paragraphs and compresses;
faithful work presses its upper edge. A high ratio is context, not a defect.

**Known hole, stated rather than hidden.** The repetition contract is not implemented. The
packet's `repeated_runs()` matches only adjacent repetition on a single line, which misses
every example the plan cites. Until queue item 2 lands, counted runs are checked by the
translator's own declaration in its report and by the accuracy instrument — not by machine.

---

## A — Accuracy (blind gloss → inventory diff)

Two dispatches, and the separation between them is the entire method.

1. **Gloss.** An agent that has never seen any candidate produces a word-for-word crib of the
   passage from the raw alone (`instruments/gloss.md`).
2. **Diff.** A second agent, holding the gloss and one candidate but *not* the raw and *not*
   the config labels, reports what appears in the candidate with no counterpart in the gloss,
   and what appears in the gloss with no counterpart in the candidate
   (`instruments/inventory.md`).

The comparison carries information because the two roles fail in **opposite** directions:
glossing fails toward over-literalness, translating fails toward fluency. Agreement between
them is weak evidence; **disagreement is the signal**.

Counts reported per candidate:

- **`unlicensed`** — content in the English with no counterpart in the gloss. Similes and
  metaphors, sensory adjectives, manner adverbs, tone and emotion descriptors, and
  paragraph-final clauses are the enumerated high-yield classes; these are where invention
  lands.
- **`dropped`** — meaning-bearing content in the gloss absent from the English.
- **`inverted`** — content present in both but pointing the opposite way (dim→bright,
  draped→flashed). Rarer and subtler than either of the above, because the sentence still
  means roughly the right thing.

**Lower is better on all three. Zero is normal and expected.**

**What this does not measure, ever:** register, politeness level, evidential stance, psychic
distance, tense alternation, deliberate ambiguity. A gloss flattens all of them by
construction, so their absence from a diff is not evidence they survived. Any claim about
them from this instrument is invalid.

---

## R — Readability (raw-blind reader)

One agent per candidate, holding the candidate and the style digest, never the raw and never
the config label (`instruments/reader.md`). It reports every place a first-time reader
stumbles, with a line number and the exact confusion, and **proposes no wording** — it does
not know what the Japanese said.

Counts reported:

- **`stumbles`** — sentences that do not parse on first read, clause pile-ups, misattached
  modifiers, local incoherence.
- **`unplaced_speakers`** — dialogue lines where the reader could not tell who spoke.
- **`two_way_parses`** — sentences that parse two ways with different events.

**Lower is better.** The rate matters more than the raw number: a 22-paragraph passage and a
whole chapter are not comparable, so chapter-scale confirm runs are compared only against
other chapter-scale runs.

**The critical caveat, and it cuts both ways.** A stumble is not automatically a defect. Some
of what the reader flags is authorial difficulty the author built, and smoothing it is a lie
about what the page does. The reader cannot tell the difference — only someone holding the
raw can. So a *drop* in stumble count is a genuine win **only if axis A did not move**: if
stumbles fall while `dropped` rises, the config bought readability by deleting content, which
is exactly what the default-translation version does.

---

## P — Prose (blind pairwise)

Three judges per item (`instruments/judge.md`). Each receives the two candidates for one item
**relabelled `A` and `B`, with the order independently shuffled per judge**, no config names,
no hypothesis, no raw. Each returns one forced choice — `A`, `B`, or `tie` — plus one
sentence naming the deciding difference.

- Ties are recorded, never broken. **(Corrected by R0, 2026-08-07:** the earlier guidance
  here — "expect ≈half ties, low tie rate means guessing" — was falsified. Identical configs
  produce prose of genuinely differing quality; observed tie rate 4%, with judges converging
  on the same failure classes within items. A low tie rate is the healthy result.)
- Score is **wins summed across judges and items**, config-blind until aggregation.
- **A per-item sweep — even a unanimous 3–0 — is noise.** R0 measured 6 unanimous sweeps in
  8 items with zero rule difference, split 3 items to each arm. The unit of evidence is the
  aggregate over the whole held-out tier; R0's aggregate spread was 1 win of 24 (12:11:1).

**Why pairwise and not a scale.** A judge asked to score prose 1–5 anchors on nothing and
drifts. A judge asked which of two passages reads better answers a question with a defined
comparison, and the answers aggregate.

**The confound this cannot remove.** Judges are the same family of model as the generators
and may share their priors. Blinding removes *self-preference for a known label*; it does not
remove a shared aesthetic. This is why prose is the axis where the confirm step and the
user's own reading matter most, and why a prose-only win with no movement on R is weak
evidence.

---

## C — Consistency (machine, partial)

`python3 evals/eval_run.py render <run>` — check_render (including `SPELLING_DRIFT`) over each
candidate via a temp copy with a synthetic heading, so body-only candidates score instead of
hard-failing (fixed 2026-08-07; wave 1 could not run this axis at all). Covers settled
spellings and address forms. **Does not cover** a character sounding like two different
people in chapters 40 and 70 — the failure mode most specific to per-chapter subagents and
the one long-work readers notice most. Named here so it is not mistaken for covered.

## G — Gates (machine, production-shaped; reported, not an accept axis)

`python3 evals/eval_run.py gates <run> --decl <declarations.json>`:

- **Withheld-name first-use** — for each katakana name whose raw first-supply is inside the
  passage, the English's first use of the glossary-bound spelling must not precede the
  mapped paragraph (TR-6, mechanised).
- **Repetition contract** — translators declare `{token, n, line_lo, line_hi, english}` per
  counted run; the checker verifies n against the raw slice and against the English.
  **Wave-2 lesson:** `english` must be the exact literal repeated string (no commentary);
  deliberate per-instance variants (elongations) need each instance declared literally, or
  the check false-positives. Contract mismatches are revision questions, not auto-failures.

---

## The noise floor

Established by run 0 and **re-established whenever the model changes**. Run 0 dispatches the
baseline config twice over the held-out tier with fresh subagents, and scores the two runs
against each other exactly as if they were different configs.

Whatever difference appears is the floor. Everything at or below it is indistinguishable from
run-to-run variance. Record the floor per axis in `CHANGELOG.md`; a later run citing a delta
must cite the floor beside it.

If run 0's two baseline runs differ *more* than a real change would, the eval is
underpowered: add held-out items until it is not. That result is worth knowing before
spending a hundred dispatches on hypotheses it cannot resolve.
