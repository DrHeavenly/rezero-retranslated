# EVIDENCE.md — the contested points, and what is actually settled about each

**This is an evidence file, not an answer key.** That distinction is the whole design.

An answer key says "the correct treatment of line 545 is X," and a later change that disagrees
scores automatically as a regression. But nobody in this loop can check a Japanese reading —
the reviser is a second model, not a second linguist. An answer key built under that condition
canonises whatever the first confident agent said.

So each point below records: the source span, the readings that are live, what independent
readers said when they saw only the raw, where they disagreed, the treatment currently
preferred, and why. A later change that disagrees is read **against the recorded reasoning**
and may overturn it. This degrades gracefully when an early call was wrong, which matters
enormously when nobody can check the calls.

## How a point gets settled

1. Dispatch **2–3 agents** on the raw span alone (`instruments/gloss.md`). No candidates, no
   knowledge of each other, no idea what is being decided.
2. **Convergence** → recorded as settled with reasonable confidence.
3. **Divergence** → the real signal. It goes into the ambiguity register and the point stays
   open. An ambiguity that three independent readers split on is not something a translator
   should be silently resolving in either direction.

The contested set is roughly a dozen points, so this is a **one-off cost**, not per chapter.

## Status

**No point below has had its independent reads run.** Everything here is inherited from
`evals/design/alt_plan_examples.md`, where all five versions were produced or supplied inside a single
conversation — three of them by the same model with the raw in context, one of them written
after the critique of another, by the critic, knowing the criteria, and then ranked first by
its own author. At least three unexcluded confounds: second attempt, criteria visibility,
self-preference.

**Therefore the rankings recorded in that file do not enter this one.** The *findings* — what
each version lost and why — are the durable content; the scoreboard is one model's opinion of
its own outputs.

---

## Blocking issue — reconcile before freezing anything

The comparison corpus already contradicts settled state: one version renders the Arc 7
second-person address form against the binding choice in `glossary/arc_7.md`, which fixes it
for **every occurrence** and records why.

Until that is reconciled, freezing any of these points **canonises a drift**. Resolve first,
then run the independent reads.

---

## The points

Spans only; the raws in `raws_jp/` are the authority.

### P1 — `raws_jp/arc_6/arc06_ch061_jp.md:61-67` — the repeated adjective
**At issue:** an adjective repeated four times across paragraph lines, including a one-word
paragraph, plus a deliberate mid-sentence restatement of the subject and a self-interruption.
**Live question:** may the count be reduced, or the word varied, if English rhythm suffers?
**Preferred treatment (unsettled):** count survives, one-word paragraph survives. The
repetition *is* the mental state being depicted; varying it reports the state instead of
enacting it. **Independent reads: not run.**

### P2 — `raws_jp/arc_6/arc06_ch061_jp.md:75` — the nine-fold denial
**At issue:** one word, nine times, with nine different sentence-final particles. Nothing
varies but the tone-marker.
**Live question:** English cannot carry the particles. What rebuilds the variation?
**Preferred treatment (unsettled):** nine in, nine out — the count is non-negotiable; the
per-instance shifts rebuild from word order, italics, and tags. **Independent reads: not run.**
**Tooling note:** the packet **cannot currently count this** — `repeated_runs()` matches
adjacent repetition on a single line only. Queue item 2.

### P3 — `raws_jp/arc_6/arc06_ch061_jp.md:95-103` — four paragraphs or one
**At issue:** four one-sentence paragraphs; two escalating fear-words; three bracketed terms.
**Live question:** none, really — this one is as close to settled as the set has.
**Preferred treatment:** four paragraphs stay four. Separate hits with white space between
them read as hits; consolidated they read as exposition. Bracketed terms stay bracketed —
unbracketing quietly demotes a named concept to a word. **Independent reads: not run.**

### P4 — `raws_jp/arc_7/arc07_ch001_jp.md:3-11` — the anonymous nouns
**At issue:** the raw uses an unspecific noun five times; a character is scanning for anything
of the right shape and colour, and that genuinely is all she has. Also a wordless beat, a
causative-passive, and a sentence cut off mid-clause by the next line.
**Live question:** how much may English supply before it hands the reader an identification
the character has not made?
**Preferred treatment (unsettled):** the anonymity holds; the beat stays a typographic beat
rather than a bracketed script line; the cut-off ends cut off rather than trailing off (a
trailing ellipsis is the opposite gesture). **This is the largest and least visible loss class
in the corpus** — two of the five versions leak the identification, one of them early.
**Independent reads: not run.**

### P5 — `raws_jp/arc_7/arc07_ch070_jp.md:545-573` — register, and the genuinely double line
**At issue, four separable things:**
1. A descriptor meaning *putting on* the face of a decent young man, said with contempt. Three
   of five versions lost the feigning entirely — and the menace is routed *through* the
   affability, so losing it makes the character a generic thug.
2. A folksy, faintly avuncular second person. The friendliness is the weapon.
3. Tense alternation — present for the body and the approach, past for completed acts. One
   version flattens nearly all of it.
4. **The double line.** A set phrase meaning "a joke that isn't funny" that also parses as "a
   joke its audience cannot laugh at," and the doubling is almost certainly deliberate given
   the line before it. English offers a free out that holds both readings with no strain.
**Preferred treatment (unsettled on 1–3, near-settled on 4):** hold both readings where
English can, which here it can at zero cost. **The clearest case in the corpus of preserving
an ambiguity costing nothing** — and the strongest argument for the ambiguity register, since
every version that read fluently silently picked an arm.
**Independent reads: not run.**

### P6 — invention, as a class — `raws_jp/arc_7/arc07_ch070_jp.md:545-573`
**At issue:** the best-written of the five versions is also the only one that invents: a
simile with no source span, a clause about someone's tone with no source span, an image
inverted on both halves, two invented adjectives, and a deliberate repetition broken by
synonym-cycling.
**What this establishes:** that an unrevised strong writer invents. **What it does not
establish:** that the existing completeness check misses inventions — that version never
entered the pipeline and no bilingual reviser ever examined it. There is no measured miss rate
for the current check, and claims to the contrary are unsupported by this corpus.
**Consequence for the loop:** the fabrication audit is the safety mechanism for a raw-blind
rewriting stage, not an independent win. Do not build the fence before the thing that needs
fencing.

---

## Open, and not in the corpus at all

- **Consistency across distant chapters.** A character sounding like two different people in
  chapters 40 and 70. The failure mode most specific to per-chapter subagents, the one readers
  of a long work notice most, and the one with no instrument anywhere in this harness.
- **Segmented chapters.** 79 of 783 raws exceed 15k JP chars — weighted toward the long
  chapters where devices and refrains actually live. Manifest quantities crossing a segment
  boundary, and repetition runs split across segments, are unaddressed. The `confirm` tier
  deliberately excludes them, which means the harness does not currently measure 10% of the
  corpus at all.
