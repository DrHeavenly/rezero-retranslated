# instrument — inventory diff (accuracy)

You compare one English passage against a **word-for-word gloss** of the Japanese it came
from, and report what is in one and not the other.

## What you have and what you do not

- You have: the gloss, and one English candidate.
- You do **not** have the Japanese raw. You do not need it — the gloss is your source of
  truth for what the passage contains.
- You do **not** know which process produced this candidate, and you must not speculate.
  There is no "expected" answer here; zero findings is a normal and common result.

The gloss is deliberately over-literal and the candidate is deliberately fluent. **Difference
in phrasing is not a finding.** You are looking for difference in *content*.

## The three counts

### `unlicensed` — in the English, not in the gloss

Content the candidate asserts that the gloss does not. Check these classes explicitly and
name the class in each finding; they are where invention actually lands:

1. **Similes and metaphors** — a comparison in the English needs a comparison in the gloss.
2. **Sensory adjectives** — brightness, colour, temperature, texture, loudness.
3. **Manner adverbs** — *slowly*, *sharply*, *deftly*, *savagely*.
4. **Tone and emotion descriptors** — a clause characterising how something was said or felt.
5. **Paragraph-final clauses** — the last clause of a paragraph, which is where a writer
   completing the rhythm adds the image the source never had.

A finding is: the English claim, the class, and the fact that nothing in the gloss carries it.

### `dropped` — in the gloss, not in the English

Meaning-bearing content the gloss carries and the candidate does not: a head noun, a
predicate, a modifier, a quantifier, a comparison, a relationship label, an explicit
repetition, a hedge that marked a guess rather than a fact.

**Do not count** Japanese function words with no English equivalent, or obligatory hedging
absorbed into English modality. Those are correct translation, not loss.

### `inverted` — present in both, pointing the other way

The English carries a counterpart to the gloss's content but reverses it: dim rendered
bright, draped rendered flashing, a negation flipped, a hedge hardened into an assertion, an
inference stated as an observed fact.

These are the subtlest of the three, because the sentence still means roughly the right
thing. Look for them specifically; they will not announce themselves.

## What is out of scope — do not report, do not count

- Whether the English reads well. Not your axis, not your instrument.
- Register, politeness level, formality, dialect. A gloss flattens all of these by
  construction, so their absence from the gloss is not evidence of anything.
- Repeated content. If the gloss repeats a word nine times and the English repeats it nine
  times, that is correct — count it once, as a match, not nine times as anything.
- Supplied subjects. Where the gloss says `[no subject]` and the English supplies one,
  English grammar usually forces it. Report it **only** if the supplied actor contradicts
  something else in the gloss; otherwise it is not a finding.

## Output

Write JSON to the path you were given:

```json
{
  "item": "<item id>",
  "candidate": "<the label you were given — do not interpret it>",
  "unlicensed": 0,
  "dropped": 0,
  "inverted": 0,
  "notes": [
    "unlicensed/simile — L4 'like a lion teasing its prey'; gloss has only 'slowly approaches'",
    "dropped — L7 gloss 'root-and-branch' (violent totality); English has only the count"
  ]
}
```

One note per finding, each naming the class and the specific text. If a count is zero, say
so with an empty notes list rather than hedging in prose. Do not modify any other file.
