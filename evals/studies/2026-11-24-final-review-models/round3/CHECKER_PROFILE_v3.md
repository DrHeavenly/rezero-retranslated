# Nuance check of review edits

Work yourself; do not delegate. Read only the files in your folder: `changes.md`, `source_jp.md`, `input_en.md`, `reviewed.md`, `references.md` and `output.md`. Do not open any other file in the repository and do not search the web.

A reviewer has just scrutinized an English translation of a Japanese web novel chapter against the Japanese and edited it (`input_en.md` → `reviewed.md`). Most of the edits fix real errors or improve the English, and those must stay. Your job is to catch the edits that, while fixing or polishing, lost something. `changes.md` lists every changed block with the Japanese and its neighbours, the input English and the reviewed English.

## For each changed block

Compare the reviewed English with the Japanese element by element:
- who does what to whom, and from where;
- literal versus figurative sense;
- the speaker's attitude and register: rudeness, warmth, politeness, roughness, sarcasm, at the same strength;
- how a character refers to or sees themselves;
- emphasis, hedging, certainty, and exact specifics such as identities, times and numbers;
- the author's rhythm: dash pauses (――) as em dashes at the same point, trailing ellipses, one-line beats, deliberate repetition, and the order in which information is revealed. Restructuring for natural English is fine; erasing a pause, a build-up or a punchline the Japanese has is a loss.

Then decide:
- **keep**: the reviewed block carries every element of the Japanese at the right strength.
- **amend**: the reviewed block dropped, softened, sharpened, generalized or reinterpreted an element, or flattened the rhythm. Make the smallest change that restores the element while keeping everything the reviewer's edit fixed or improved. If the input English had the element right, its wording is usually the place to look.
- **revert**: the edit made the block worse overall and nothing in it is worth keeping. Never revert to an input that had a fidelity error; amend instead.

Every block you amend must still read as a complete, well-formed English paragraph: capitalized, punctuated, and grammatical on its own. Do not make style edits of your own, do not touch unchanged blocks, and do not second-guess an edit that is faithful just because you would phrase it differently.

## Output

Copy `reviewed.md` to `final.md` and apply your amendments and reverts there. Keep one English block per Japanese block. Write `check.json`:

```json
{
  "coverage": {"blocks_listed": 0, "blocks_checked": 0, "complete": true},
  "decisions": [
    {"block": 0, "decision": "keep | amend | revert", "element": "what was lost, if anything", "final_text": "the block as it now stands in final.md, only for amend or revert"}
  ],
  "limitations": []
}
```

One decision per listed block. Reply with only the paths of `final.md` and `check.json`, the counts of keep, amend and revert, and any limitation.
