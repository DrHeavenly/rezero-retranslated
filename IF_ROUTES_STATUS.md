# IF routes — review and re-render status (2026-07-31)

Working state for the IF-route pass. Written so the work can be picked up cleanly.

## Why this pass happened

The IF stories are 11k–58k Japanese characters — up to ~5 chapter-equivalents. `review-batch`
dispatches **one subagent per final**, so REVIEW.md's mechanism (translate the whole raw yourself,
then a semantic-inventory sweep, then a clean-eyes function read) was being applied to five
chapters' worth of text at once. The later scenes got a skim, and the later scenes are where the
defects were.

**Fix: segment-parallel review.** Each story is split on its own scene dividers into
chapter-sized slices, one reviewer per slice, all in parallel. Same for re-rendering.
`scratchpad/if_segment.py` computes the alignment and emits line ranges only, so the
orchestrating session still never reads a raw or a final.

## Result

**Six of the seven legacy IF renders failed the gate.** They were rendered one-agent-per-file,
and the failures cluster into a small set of repeated defects rather than seven separate
accidents. Every failure was rebuilt segment-parallel from a two-part brief (an error brief from
the review, plus a story brief written off the raw), stitched, and re-reviewed by fresh agents
who had not seen the prior brief.

| story | first review | rebuild | final state |
|---|---|---|---|
| Sloth | failed — DL-0005, all 14 of Rem's self-references first-person | yes | **RECORDED**, 5 edits |
| Mimagau | *new render*, passed first time | n/a | **RECORDED**, 34 edits |
| Pride | failed — compression + names ahead of reveals; climax lost 4 interiority paragraphs | yes | **RECORDED**, 15 edits |
| Greed | failed — beat-paraphrase; `結晶石` "crystal" ×9 | yes | **RECORDED**, 15 edits |
| Gluttony | failed — 34/38 beats one formula; DL-0005 never applied to Ram | yes | **RECORDED**, 12 edits |
| Wrath | failed — **142 findings**, 3 of 6 segments refused to edit | yes | **RECORDED**, 18 edits + Puck sweep |
| Azamuku | failed — 70 findings; 15 beats one formula; `試験`→"Trial" | yes | **RECORDED**, 26 edits + 4 sweeps |
| Sasageru | failed — 76 findings; 42 formula frames vs 59 raw beats | yes | **RECORDED**, 13 edits |

Every rebuild passed its independent re-review with **no systematic defect and no segment
recommending a second re-render** — 12–26 sentence-level edits each, against 46–142 findings before.

## The recurring defects

1. **Wordless `「――――」` beats collapsed into one reusable sentence.** Gluttony 34/36,
   Sasageru 42/59, Azamuku 14–15/33. In Azamuku, Gluttony and Sasageru this demonstrably
   **hid misattributed beats** — every silence looked alike, so a wrong speaker was invisible.
   This is the defect a sentence-level review cannot fix, and it is what forced most re-renders.
2. **Invented sentences at paragraph ends** (`AGENTS.md` rule 1's named failure). Wrath's worst:
   8 unsourced paragraphs in one 390-line stretch, and they read fluent, which is why they survived.
3. **Names supplied ahead of the raw's staged reveals**, almost always inside a dialogue
   attribution tag — the one place English pressure to name someone is strongest.
4. **Settled terms drifting**: `魔獣`→"mabeast", `結晶石`→"crystal", `一将`→"General",
   `試験`→"Trial", `親竜王国`→"the Dragon Kingdom", `姉様`→"Sister".
5. **Compression** (DL-0041): hedges, quantifiers, relationship labels shed at paragraph merges —
   including **evidential hedges** (`と聞いている`, `らしい`), turning rumour into fact.

## Fixes made to the pipeline itself

- **`check_render.py`** now (a) pairs a final with **multi-part raws** (Mimagau is
  `if_mimagau_jp.md` + `if_mimagau_2_jp.md`), (b) fails on **spaced em dashes** (DL-0008), and
  (c) fails when a `***` has no blank line around it.
- Those two new rules caught **58 spaced em dashes** (a regression the new renders introduced;
  the 99-chapter arc corpus had zero) and **12 glued scene breaks** in three pre-existing finals.
- **`REZERO_KNOWLEDGE_BASE.md`**: the heading read "Witchbeasts / Mabeasts", which read as a
  licence to use either — exactly three IF finals drifted. Rewritten to state 魔獣 is
  **Witchbeast** and "Mabeast" is recognition-only.
- **`GLOSSARY.md`**: the Chuden entry said the name appears nowhere and to never render it. That
  was true of **Greed IF only** — `チュデン` is in the Gluttony raw and is rendered there. An agent
  following the old entry would have deleted legitimate content.

## Corrections to my own work, recorded so they aren't repeated

- I reported a scene-break discrepancy in Azamuku and Sasageru. **Wrong** — my `grep` counted one
  divider glyph and those raws use two (`△▼` and `×××`). Counted properly both match.
  `check_render.py` was right all along.
- I gave reviewers a wordless-beat count of 33 for Azamuku. **Wrong** — 27; my regex swept in
  voiced short lines. The segment reviewers' count was correct.
- I computed dialogue-final "interruption rates" of 34–68% and passed them to fifteen renderers.
  **Wrong** — `――」` line-endings *include the wordless beats*, which become narration, not
  dialogue. True rates: Pride 8%, Wrath 6%, Greed 21%, Gluttony 0%, Azamuku 17%, Sasageru 14%.
  Genuine interruptions are rare. No damage resulted, because the operative instruction was
  "track each occurrence to the raw," which is what the renderers actually did.

## A device found late, not in any reviewer's report

Azamuku raw L1465 and L1499 stack dashes **inside one utterance**, at increasing length:
`「――。――――。――――――――。そうですか」`. That is one speaker pausing three times, each pause longer,
before speaking — not three turns and not a scene of silence. `AGENTS.md` § Typographic apparatus
covers stacked beats across *speakers*; this within-turn case is unrecorded. Worth a glossary entry.

## Outstanding

**Nothing.** `python3 review_status.py if` reports **8/8 reviewed, 0 to go**. Glossary proposals
from all eight notes are appended to `GLOSSARY.md` (DL-0043/0044/0045 plus name and term entries).

Deliberately left for a future pass, recorded in the per-story notes rather than acted on:

- **Beatrice's four first-person plurals** in Sasageru (final L59, L865, L1929, L2385). DL-0005
  governs *self-reference*, and these are plurals including Subaru — resolving them needs each line
  checked against the raw, which is review work, not a sweep.
- Open glossary questions: 剣奴孤島 casing, ニードナットゥノウ scope, 微精霊 lesser vs. minor.

## Pipeline changes made during this pass

`check_render.py` gained four rules, each because something real got through:

1. **Multi-part raw pairing** — Mimagau is one final from two raws (`if_mimagau_jp.md` +
   `if_mimagau_2_jp.md`); the checker previously saw only the first and failed the ratio.
2. **Spaced em dashes** (DL-0008). Caught **58** in the two renders produced early in this
   session; the 99-chapter arc corpus had zero, so it was a regression, not a pre-existing state.
3. **`***` without a blank line around it.** Caught **12** in three *pre-existing* IF finals and
   zero in the arc corpus — an IF-specific defect class that had been invisible.
4. **Canonical-spelling drift** — a small, high-confidence table (`Pack`→Puck, `Bea-ko`→Beako,
   `mabeast`→Witchbeast, `Scarfdona`→Scarfdna). Added because the Wrath IF shipped **25 "Pack"**
   through two renders and a full review before a segment reviewer caught it by eye.
   **`Ferris` was deliberately left out**: GLOSSARY bans it only where *narration* resolves the
   epithet 『青』, while a character speaking the name is correct — a line-level grep cannot tell
   those apart, and a trial rule fired on two legitimate uses. A rule that needs context belongs
   in review, not in the mechanical checks.

Reference files corrected, because both were actively causing defects:

- **`REZERO_KNOWLEDGE_BASE.md`** read "Witchbeasts / Mabeasts (魔獣)", which reads as permission
  to use either — and exactly three IF finals drifted to "mabeast". Rewritten so 魔獣 is
  **Witchbeast** and "Mabeast" is recognition-only.
- **`GLOSSARY.md`**'s Chuden entry said the name appears nowhere and to never render it. True of
  **Greed IF only** — `チュデン` is in the Gluttony raw and is rendered there correctly. An agent
  following the old entry would have deleted legitimate content.

## What the whole-corpus checker says now

107 files, **2 failures**, both deliberate and documented:

- `if_gluttony_final.md` — a duplicate paragraph the raw itself repeats (raw L2367/L2369).
- `if_mimagau_final.md` — 30 `***` against 29 raw dividers, the extra being a supplied break at an
  unmarked mid-scene POV shift (raw P2 997), which `AGENTS.md` § Formatting requires and an
  independent reviewer confirmed.
