# config overlay — C2, placeable-on-first-read attribution

**Overrides `TRANSLATING.md` TR-19 only.** Everything else in `TRANSLATING.md` stands
unchanged and binding — fidelity, structure, paragraphing, typography, counted runs, TR-20's
authorial delays, and the entire "Before handoff" self-check apply exactly as written.

## What this tests

TR-19 already says to supply attribution "liberally" and gives a guideline of 4–6 turns
between anchors. Measured against the shipped corpus, it is not firing: across all 16 gated
arc-7 chapters the English is anchored *less* than the Japanese anchors itself — a median 44%
of dialogue lines carry the speaker's name in the line or its touching narration, against 73%
in the raw. Not one chapter of sixteen runs the other way.

That is backwards. Japanese needs *less* explicit anchoring because register, particles, and
sentence-final forms place a speaker with no name at all; English has none of that machinery
and therefore needs *more*. Shipping at 44% where the source sits at 73% means the translation
is harder to follow than the original, which is a fidelity failure, not a style preference.

The harness has independently said the same thing twice: R0 measured `unplaced_speakers` at 4
across 8 held-out passages with a **noise floor of 0**, and R1 closed with "what it did NOT
improve: unplaced speakers (4=4 — attribution policy, not drafting."

So the rule's content is roughly right and its **threshold is unenforceable**: "liberally" is
a disposition, and "4–6 turns" is a guideline with no stated failure condition. This overlay
replaces the disposition with a test that has a yes/no answer at every line.

## The rule — binding, replaces TR-19's guideline

Every dialogue line must be **placeable on first read**. Three conditions, each decidable:

1. **First line in a scene.** The first time a character speaks after a scene divider, that
   line carries an anchor — the speaker's name in the line itself or in the narration
   paragraph immediately before or after it. No exceptions, ever.

2. **Multi-party exchanges.** Where three or more characters speak in a scene, no more than
   **four consecutive** dialogue lines may pass without an anchor.

3. **Competing-name lines.** If a line is unanchored, the speaker has just changed, and a
   *different* character's name appears in the touching narration, anchor it. The reader does
   not merely fail to place that line; they place it on the wrong person. This is the single
   highest-cost attribution failure and it reads as perfect English.

Two-speaker exchanges are exempt from 2 and 3: alternation places them. Wordless dash lines
and pure vocalisations (gasps, groans) carry no attribution burden and are exempt from all
three.

## What this does NOT license

- **No decorative tone-verbs.** A name or a plain `said`/`asked`. Never `hissed`, `ventured`,
  `shot back`.
- **No invented action business.** You may not add a gesture, a glance, or a movement to
  carry a name. If the anchor will not fit as a name or a plain tag, leave the line unanchored
  and log it.
- **TR-20 is untouched and outranks this rule.** Where the Japanese withholds a speaker
  deliberately — a voice not yet placed, a reveal being staged — the delay is the content.
  Preserve it exactly and log it. A withheld speaker is never anchored to satisfy 1, 2, or 3.
- **No paragraph changes.** Structure stays 1:1. An anchor goes inside an existing narration
  paragraph or an existing dialogue line; it never becomes a new paragraph.
- Supplying a name the Japanese reader recovered from register is **restoring** information,
  not adding it. Log each one (TR-21) so revision can re-derive it.

## Report

Add one line to your report: `anchors supplied: N` and, for each, the raw line the speaker
identification rests on.
