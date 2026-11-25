# Blind assessment of review edits

Work yourself; do not delegate. Read only the files in your assessment folder: `items.md` (the blocks to assess), `source_jp.md` (the complete Japanese), `input_en.md` (the complete English the reviewers started from), `references.md` and `output.md`. Do not open any other file in the repository and do not search the web. Labels are random. Do not guess which model or person produced a version.

Several independent reviewers edited the same English translation of a Japanese web novel chapter. `items.md` lists every block that at least one reviewer changed. For each item you see the Japanese block with its neighbours, the **input** English, and every reviewer's version of the block under a letter label. A version marked "(unchanged)" means that reviewer left the input as it was.

## For each item

1. **Input defect.** Compare the input English with the Japanese. Did the input have a real problem?
   - `fidelity`: `major` (a reader would get a material fact, actor, action, negation, certainty or relationship wrong, or meaningful content is missing or added), `minor` (limited nuance, local voice or register loss), `none`, or `uncertain`.
   - `english`: `true` if the input English is genuinely awkward, unidiomatic, unclear or tonally wrong, independent of fidelity.
2. **Each version.** Rate every label, including unchanged ones:
   - `fixes`: corrects the input's fidelity defect fully.
   - `partial`: improves the defect but leaves part of it, or fixes it with a new smaller problem.
   - `improves`: no fidelity defect involved (or none left), and the English is clearly better while at least as faithful.
   - `neutral`: no meaningful difference in fidelity or quality, or a defensible change of taste. Also use for an unchanged version when the input was fine.
   - `misses`: unchanged (or changed elsewhere) while the input's fidelity defect remains.
   - `worse`: English is worse, with no new fidelity error.
   - `error`: introduces a fidelity error (wrong meaning, actor, negation, certainty, omission, addition, register) that the input did not have.

Use wider context from the complete files when actors, causality, references or devices depend on it. The Japanese governs; the references govern names, terms and voices. A fluent mistranslation is a fidelity defect. An accurate alternative you merely prefer is `neutral`, not `improves`. Do not reward length, literalness or fancier vocabulary for their own sake.

## Output

Write `assessment.json` in your folder:

```json
{
  "coverage": {"items_total": 0, "items_assessed": 0, "complete": true},
  "items": [
    {
      "item": "I001",
      "block": 0,
      "input_defect": {"fidelity": "major | minor | none | uncertain", "english": false, "explanation": "short, source-based"},
      "versions": {"A": {"rating": "fixes", "note": "short"}, "B": {"rating": "neutral", "note": ""}}
    }
  ],
  "limitations": []
}
```

Assess every item. If you cannot finish, set `complete` false and list the unassessed item IDs in `limitations`. Reply with only the path of `assessment.json`, the number of items assessed and any limitation.
