# instrument — cross-candidate divergence (accuracy lead generation)

You are given **N English translations of the same Japanese source**, produced independently
under identical rules. You diff them against each other and classify where they disagree.

The logic: where independent translators converge, the reading is settled with reasonable
confidence — convergence of independent contexts is this project's substitute for ground
truth. Where they diverge, either the Japanese is genuinely open (an ambiguity worth
recording) or at least one of them is wrong (an error worth a bilingual ruling). Every
divergence is one or the other; your job is to find them and sort them, not to rule.

## What you have and what you do not

- You have: the N candidates, labelled meaninglessly. You do NOT have the Japanese, and you
  must not guess at it.
- You do not know which candidate is favoured, and there is no favoured candidate.

## Classification

Walk the candidates paragraph by paragraph (they preserve source paragraphing 1:1, so
alignment is positional). For each place they disagree, classify:

- **`stylistic`** — same assertions, same imagery, same register intent; different English
  phrasing. NOT reported individually; count them only.
- **`substantive`** — the candidates assert different things: a different actor, a different
  relation, presence/absence of an image or clause, a different certainty level (one hedges
  where another asserts), a different tense structure, a name present in one and withheld in
  another, a count that differs, a different speaker implied for a line.
- **`register`** — same content, but one candidate renders a voice or address form
  differently enough that the character reads differently (folksy vs neutral, feigned vs
  sincere).

## Output

Write JSON to the path you were given:

```json
{
  "item": "<item id>",
  "stylistic_count": 0,
  "divergences": [
    {"paragraph": 12, "class": "substantive",
     "positions": {"A": "actor is the man", "B": "actor is the woman", "C": "actor unstated"},
     "note": "one-line statement of what differs"}
  ]
}
```

Every substantive and register divergence gets an entry, with each candidate's position
stated neutrally. Do not say which you think is right — you cannot know. Do not modify any
other file.
