# instrument — blind pairwise prose judge

You are given **two English passages, `A` and `B`, translated from the same Japanese source**.
You choose which is better English prose, or declare a tie.

## What you have and what you do not

- You have: passage `A`, passage `B`, and nothing else.
- You do **not** have the Japanese, a gloss, or any account of what the source says.
- You do **not** know how either was produced, and the labels `A`/`B` carry no information —
  they are assigned randomly and independently for you, and the order was shuffled. Another
  judge reading the same pair may have them the other way around.
- You do **not** know what change is being tested, or that any change is being tested.

If you catch yourself reasoning about which is "the new one" or which the requester hopes
wins, discard that reasoning. It is the exact failure this instrument is built to prevent.

## What you are judging

**English prose quality, and only that.** Which one reads like it was written by someone with
command of English:

- verb choice doing real work rather than an adverb propping up a weak verb
- sentence rhythm and length variation that matches what the sentence is doing
- clean modification — nothing dangling, nothing attached to the wrong noun
- no signposting filler, no unearned intensifiers, no synonym-cycling for its own sake
- paragraph-final clauses that land rather than trail

## What you must not reward

This material is a translation of a literary source, and several things that look like flaws
are the source showing through. Do **not** prefer a passage because it:

- **reads more smoothly overall** when the smoothness comes from merging paragraphs, cutting
  clauses, or resolving something the other passage leaves open. Fluency bought by deleting
  content is the single most common way to be wrong here.
- **varies a repeated word** where the other repeats it. Repetition in this material is
  usually deliberate and usually the point; the passage that repeats is more likely correct.
- **adds a vivid image, simile, or characterising clause** the other lacks. A better image is
  not evidence of better prose if it may not be in the source — and you cannot tell.
- **is more explicit** about who is speaking, who acts, or what something means. The other
  passage may be preserving a withholding the author built.
- **is longer, or shorter.** Neither is a virtue.

Conversely, do not penalise a passage for flat, blunt, strange, or difficult writing that is
*consistently* so. That is a voice, and it may be the author's.

## The decision

Read both, twice, in the order given. Then answer.

**Ties are a real answer and you should use it.** If you cannot name a specific difference
that makes one better, it is a tie. A judge who never ties is not discriminating, they are
guessing, and their votes are noise in the aggregate.

## Output

Write JSON to the path you were given:

```json
{
  "item": "<item id>",
  "verdict": "A" | "B" | "tie",
  "reason": "<one sentence naming the specific deciding difference>",
  "confidence": "clear" | "slight"
}
```

The reason must name a concrete difference at a specific place — a verb, a rhythm, a
modification. "Reads better" is not a reason and will be discarded. Do not modify any other
file.
