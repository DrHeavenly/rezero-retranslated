# Proposal D2 — The Fidelity Contract: declare, then verify blind

**Status:** proposal only. Pipeline change; needs a calibration wave before adoption.

**Problem.** From 2026-08-13 the translator *and* the reviser are Sonnet 5 at medium effort.
The current pipeline asks both to hold, simultaneously: a 265–304 line rule file, a 106-line
global glossary, a section glossary, the KB, the arc reading notes, a ~16k-character raw, and
an emerging English draft — and to apply per-line closed lists across ~490 paragraphs. The
arc07_ch001 audit shows this already failing at a higher effort tier: all four of Rem's
ください sites bare, seven contractions, a repetition contract broken, three elisions
completed, two invented images. None of it was ignorance of the rules. It was **the rules not
being present at the moment of writing the line.**

Every one of those defects is enumerable *from the raw alone, before any English exists.*

---

## The method

Split translation into two jobs that are each easy, instead of one job that is hard.

### 1. Contract extraction — a JP-only agent, no English written

Reads the raw + `chapter_packet.py` output. Emits `contracts/arc07_chNNN.json`: every fidelity
obligation this chapter carries, as data.

```json
{
  "counted_runs":    [{"token": "邪悪な臭い", "n": 2, "lines": [793, 797],
                       "rule": "identical English at both sites"}],
  "mimetic_variants":[{"tokens": ["ごぼごぼ", "ごぶごぶ"], "lines": [945, 973],
                       "rule": "distinct English per distinct token"}],
  "corner_quotes":   [{"line": 547, "token": "レム", "branch": "italic"}],
  "speaker_devices": [{"line": 423, "speaker": "Rem", "marker": "ください",
                       "required": "please|kindly"}],
  "elisions":        [{"line": 493, "break_after": "言うことを", "verb_withheld": true}],
  "second_person":   [{"line": 165, "token": "お前", "addressee": "Echidna"}],
  "withheld_names":  [{"name": "エミリア", "first_supplied_line": 23}],
  "terminal_punct":  [{"line": 419, "mark": "。", "on_question": true}],
  "false_friends":   [{"line": 539, "token": "激情", "never": ["passion"]}],
  "ambiguities":     [{"line": 183, "open": "自分のところ referent", "keep_open": true}]
}
```

This is an **easy** task for a medium-effort model: read Japanese, fill a template, write no
prose. No English composition competes for attention.

### 2. Draft against the contract

The translator gets raw + packet + contract. The contract is a checklist, not a principle.
"Raw L423, L431, L461, L779 carry ください; each needs *please* or *kindly*" is a different
cognitive task from "remember Rem's device (2) for the next 490 paragraphs."

### 3. Deterministic check

`contract_gate.py` verifies every mechanically-decidable clause against the English. Hard fail.
Roughly 70% of contract clauses are machine-decidable — counted runs, devices, `『』` branches,
terminal punctuation, withheld-name ordering, false friends.

### 4. Blind verification — **the load-bearing step**

A second agent receives **only the English draft and the judgment-class contract clauses.
It never sees the raw.** For each clause it answers yes/no: does the English satisfy this?

Why blind matters. In the RV-15 pass on ch001, **53 of 68 flagged sites were declined** — many
correctly. But the shape of a decline is: model sees flag → model reads raw → model reasons to
"the raw licenses this." That is *exactly* the confident-plausible-wrong reasoning a
medium-effort model produces most readily, and it is where fidelity leaks: not at the flag, at
the dismissal. Removing the raw removes the rationalization surface. A verifier holding only
"this line must not complete a withheld verb" and the English line can only look and answer.

### 5. Bilingual revision, on a short list

The reviser now works the clauses that failed steps 3–4, not a 978-line chapter. `REVISING.md`
stays as-is; its scope narrows from "find what's wrong" to "adjudicate these 12 sites."

---

## Why this over the alternatives

| Method | Why not |
|---|---|
| **N-way redundancy** (draft 3×, reconcile) | ~3× cost; the project already demoted the tournament for exactly this. Merging is itself a judgment task. |
| **Blind back-translation diff** (JP→EN→JP, diff against raw) | Genuinely strong, and catches the *unenumerable* class the contract cannot list. But it only detects, never prevents; it launders errors (a fluent back-translation of bad English reads clean); and paraphrase noise gives it a high false-positive floor. **Runner-up — worth adding later as the contract's escape hatch.** |
| **Full sentence ledger** (tick every raw sentence) | Invites rubber-stamping. A medium-effort model ticks boxes. |
| **Adversarial quota reviser** ("this chapter has ≥N defects; find them") | Cheap and does break the "looks fine" attractor. Produces false positives needing a verify step. **Worth folding into step 5 as the reviser's framing.** |
| **Dimension-split reviser** (one agent per failure class) | Good, and compatible — but it re-reads the whole chapter N times without ever making the obligations explicit. The contract gets the same coverage once. |

The contract wins because it is the only one that **prevents rather than repairs**, and the
only one whose artifact is reusable by every later stage. It also inverts the pipeline's
current bet: obligations stop living in a rule file the model must remember and start living
in a file the machine can check.

---

## Cost

One extra agent pass per chapter (extraction), and it is the cheapest pass in the pipeline —
no English composition, no prose judgment. Against that, revision's scope collapses from
whole-chapter to a short worklist. Net token cost is roughly flat; the audit's 13 defects
would have been caught by steps 3–4 at 9 of 13, and steps 1–2 would likely have prevented
several outright.

## Calibration before adoption

Run ch 17–21 with the contract and full bilingual revision on all five, against ch 1–16 as
baseline, per the ch1–5 calibration precedent already in the project. Measure: defects found
per chapter, defects surviving to final, contract clauses auto-decided vs. escalated, and the
blind verifier's false-positive rate. Adopt only if the escalated-defect count beats baseline.

## Open question — model allocation

Drafting is the volume step; verification is the judgment step. If effort tier is spendable
anywhere, spend it on steps 4–5 rather than step 2. Every defect in the audit survived
verification, not drafting.
