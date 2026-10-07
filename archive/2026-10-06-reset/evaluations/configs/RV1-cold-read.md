# config overlay — RV1, the reviser's cold read (Pass 0)

**Overrides `REVISING.md` method step 2 (reading order) and extends RV-12's bounded
exception.** Every other rule in `REVISING.md` stands unchanged and binding — RV-1 accuracy,
RV-2 completeness, RV-3 supplied speakers, RV-5 ambiguity, RV-7 style sheet, RV-11 no
re-translation, RV-13 escalation, RV-14 logging.

## What this tests

`REVISING.md` currently opens with *"Read the whole raw — scene structure, who is in the
room, who knows what — before comparing anything."*

That single instruction spends the only asset a two-agent pipeline has. The translator cannot
read their own output cold; they have just spent hours with the source and know who is
speaking on every line, so ambiguity is invisible to them by construction. The reviser is the
last party who will ever meet this English without knowing what it is supposed to say — and
the current order destroys that before it can be used.

`RV-12` already contemplates exactly this loop ("when a raw-blind reader's report flags a
specific line, you may make a minimal clarity fix at that line"), but only in full-pass mode
with a separate reader agent. The user has tested a separate editor agent and found it not
worth its tokens. This overlay asks whether the reviser can be their own raw-blind reader by
**ordering alone**, at the cost of one extra read and no extra dispatch.

## The procedure — binding, replaces method step 2's position in the order

### Pass 0 — cold read. Do this FIRST, before opening the raw.

Read the English once, straight through, at reading speed, as a first-time reader who does
not know what it is supposed to say.

Log **coordinates only**: a line number and one tag from this closed list.

- `who-is-speaking` — a dialogue line you could not place, or had to reason out
- `who-is-this-about` — a referent (pronoun, "the other one", an implied subject) you could
  not resolve
- `cannot-parse` — a sentence that does not parse: a modifier attached to the wrong thing, a
  clause pile-up, a subject and verb that have lost each other
- `unexpected-image` — a metaphor or vivid image that arrives from nowhere and does not fit
  its surroundings

**Nothing else is a Pass 0 flag.** "Awkward", "clunky", "could be smoother", "I would have
phrased this differently" are not on the list and must not be recorded. If you cannot name
the stumble in a specific clause with one of those four tags, there is no flag.

**Fix nothing in Pass 0. Propose no wording.** You have not read the source. Any wording you
proposed would be a guess dressed as a suggestion — which is precisely the failure mode a
raw-blind editor produces.

**Cap: 12 flags.** If you have more, keep the 12 that stopped you hardest. The cap exists to
force triage toward genuine stumbles and to stop this becoming a polish queue.

### Then proceed exactly as `REVISING.md` says

Read the whole raw. Run the full sentence-by-sentence comparison to the end. Nothing about
that changes.

### Pass 3 — resolve the Pass 0 coordinates against the source

At the end, take each Pass 0 flag in turn and answer it **from the Japanese**:

- **Source-restoring fix** — the Japanese places the speaker/referent and the English lost it,
  or the English sentence does not say what the Japanese says. Fix it. This is ordinary RV-1.
- **Bounded clarity fix** — the English is accurate but genuinely unplaceable. Fix it only
  where the fix preserves **the semantic inventory, the register, the tense, the paragraph
  structure, and every counted device**. For `who-is-speaking`, the fix is a name or a plain
  tag — never a decorative tone-verb, never invented action business.
- **Decline** — the difficulty is the author's. A voice deliberately unplaced, a referent the
  raw itself withholds, a sentence hard because the page is meant to be hard. Log it as
  declined. **Expect to decline several; a chapter where every flag became a fix means the
  cold read was scoring style, not stumbles.**

`TR-20`/`RV-5` outrank every Pass 0 flag. What the raw leaves open stays open.

## What this must not become

- Not a licence to polish. A line you did not flag in Pass 0 is untouchable on clarity
  grounds, exactly as `RV-12` says today.
- Not a re-translation. `RV-11` is unchanged: sentence-level corrections only. A fix that
  ripples past its sentence is not seamless — log and escalate.

## Report

Add to the note file:

```markdown
## Pass 0 — cold read
- flags raised: N   (who-is-speaking A / who-is-this-about B / cannot-parse C / unexpected-image D)
- resolved as source-restoring fix: N
- resolved as bounded clarity fix: N
- declined as authorial difficulty: N
```

Then list each flag with its line, tag, and resolution.
