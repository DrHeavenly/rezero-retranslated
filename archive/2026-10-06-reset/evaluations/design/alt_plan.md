# alt_plan.md — a translation process that holds all four properties at once

**Status:** proposal, not adopted. Nothing here has been written into `TRANSLATING.md`,
`REVISING.md`, `EDITING.md`, or the tooling. Drafted 2026-08-05 out of a five-way comparison
of the same passages (Arc 6 ch 61, Arc 7 ch 1, Arc 7 ch 70).

## The goal that prompted this

> What we really need to do is find a way to make reproducible translation instructions that:
> - Maintain structure and beats, like 4 does
> - Maintain prose quality, like 5 does
> - Maintain accuracy, like 2 does
> - Maintain readability, like 1 does
>
> If done properly, it would end up being the best translation of the web novel available, but
> it would need to do all 4 of those things excellently.

The five versions referred to, all produced against the same raws:

1. **Default translation** — what a competent pass with no project knowledge produces. Fluent,
   readable; fuses paragraphs, varies deliberate repetition, resolves ambiguity silently.
2. **Professional process** — current pipeline output. Preserves everything; drafts with the raw
   open and so transcribes Japanese sentence shapes, producing stiff English.
3. **Read-then-reconstruct** — same fidelity as 2, but the English composed from the
   understanding rather than from the sentence in front of the translator.
4. **Existing fan/legacy translation** — strong on paragraph structure, repetition, and withheld
   names; weak on register, tense, and English rhythm.
5. **A high-prose-quality version** — the best English of the five by a wide margin; also the
   only one that *invents* content (an unlicensed simile, an unlicensed clause about tone, an
   image inverted from dim/draped to bright/flashing).

## The core claim

The four properties are not pairwise in tension. Every failure observed across the five versions
was a **process** failure with an identifiable missing mechanism, not a talent ceiling:

| Version | What it lost | Missing mechanism |
| --- | --- | --- |
| 1 | paragraph structure, repetition counts | structural contract |
| 2 | English rhythm | drafting with the raw closed |
| 4 | character register, tense alternation | voice sheet, tense policy |
| 5 | licensed-content boundary | fabrication audit |

Separate the constraints and most of the apparent conflict disappears. What remains is small and
enumerable (see *Irreducible conflicts*).

---

## The seven-point design

### 1. Structure becomes a machine-checked contract, not a rule an agent remembers

Extend `chapter_packet.py` to emit a per-chapter **invariant manifest**:

- paragraph count and source→target mapping
- position and exact dash-count of every wordless beat
- divider positions
- per-token repeated-run counts (the four-fold `あやふや`, the nine-fold `ない`, the doubled
  `いやらしい`)
- bracketed-term instances
- dialogue line count
- every numeral

`check_render.py` fails the file on any drift. This makes version 4's chief virtue permanent and
free, and — critically — moves it off judgment, which is where it keeps getting dropped.

### 2. Fabrication gets its own audit

The gap that lets version 5 through. Add a **licensing pass** to revision: the reviser maps each
English clause to a source span and reports the unmapped ones. An invented simile has no span; an
invented clause about someone's tone has no span. Neither survives a pass that must point at
Japanese for every clause.

Also flag **inversions** — dim→bright, draped→flashed. Subtler than additions and currently
invisible, because the sentence still means roughly the right thing.

Highest-value single addition on this list.

### 3. An ambiguity register

Where the Japanese supports two live readings, every fluent version silently picked one. The
translator's job is to **flag**, not choose: a short per-chapter list of multi-reading lines, with
the reviser ruling.

- If English can hold both readings, hold both (this is often free).
- If not, log the choice and the reason.

Silent resolution is the error class no reader can detect and no current check catches.

### 4. A per-character voice sheet in the glossary

Register failures were the most-repeated miss across versions — a feigned-affability descriptor
missed by three of five, a folksy second-person missed by four of five. That is a blank-slate
subagent gap, not a talent gap: a fresh translator per chapter does not know that a given
character's menace is *routed through* affability, so it renders him as a generic thug.

Bind per character, in the glossary: diction level, contraction rate, second-person habit, verbal
tics, and one line on how their threat or charm actually works.

### 5. Prose quality comes from an unconstrained writer inside a fence

Version 5's virtue, made safe. The raw-blind editor gets **total freedom to rewrite any
sentence** — that freedom is what produces the good English — bounded only by:

- the invariant manifest (cannot move paragraphs, cannot vary the protected repetitions)
- the rule that new content becomes a **query**, never a sentence

Then re-run the licensing audit on its output. A strong prose model is the most likely component
in the pipeline to invent.

### 6. Order, and one non-obvious constraint on it

```
accuracy-first draft → structural check → prose pass → licensing audit → accuracy re-check
```

The prose pass must come **after** accuracy is locked and must be **re-audited after**. Getting
this order wrong is why "make it read better" usually degrades a translation: it is applied to the
finished artifact with no downstream check.

### 7. A frozen calibration set — this is what makes it *reproducible*

Take the passages already compared, plus three more, and write agreed-correct treatments of every
contested point. Freeze them as an eval.

Then any change to `TRANSLATING.md` / `REVISING.md` / `EDITING.md` is **measurable** rather than a
matter of taste: run the instructions, score the output on the four axes separately. Without this,
every rule change is unfalsifiable. **Build this first.**

---

## Three additions beyond the original four properties

### A. Consistency as a fifth axis

Nothing in the four catches a character sounding like two different people in chapters 40 and 70.
It is the failure mode most specific to per-chapter subagents, and the one readers of a long work
notice most.

### B. An optional endnote apparatus

A handful of things per arc genuinely cannot cross — a pun with no English double, a mimetic doing
real work. Today those get silently flattened. A per-chapter note file, **off by default**, gives
them somewhere to go instead of being lost.

### C. Restraint on stage count

Each handoff costs context and adds a place for drift. Fold the licensing audit into the existing
reviser rather than adding a sixth agent.

---

## Irreducible conflicts

After all of the above, what remains genuinely unresolvable — a few percent of any chapter:

1. **Wordplay with no English double.** Where the joke is the word.
2. **Mimetics doing real work.** No English lexical equivalent; must be rebuilt from verb choice
   and rhythm, always at some loss.
3. **Passages deliberately made hard to read.** Smooth English here is a lie about what the page
   does. Preserve, then use every English resource — rhythm, punctuation, italics — to make the
   preserved version land, rather than reducing the count or varying the vocabulary.
4. **Honorific and register systems** with no English morphology to carry them; they must be
   re-encoded as diction and rhythm, and therefore depend on (4) above being settled first.

Standing policy for all four: **preserve, then note** — never smooth, never silently drop.

---

## Feasibility

- **Structure, accuracy, readability at "excellent":** yes. All three are either mechanically
  checkable or checkable by an adversarial reader.
- **Prose quality at "excellent English":** yes. At "equal to the author": no, and that is the
  wrong target. The goal is that nothing of his is lost and the English does not embarrass itself.
  Version 5 demonstrates that level is reachable on this material.
- **Why that would be the best available:** the competition is not being out-written. The
  competition is losing structure and inventing.

### On model choice

A stronger writing model improves exactly one of the four axes and **raises risk** on another:
better prose models fabricate more confidently and more plausibly, because good writers
instinctively add the image that completes the sentence. That is version 5's exact failure. A
stronger writer is worth using **only once the licensing audit exists** — otherwise the result is
more version 5, harder to catch.

Likely split: a literal-instructed model on the accuracy draft and the licensing audit; the
strongest available writer on the raw-blind prose pass, fenced. Which specific model wins is an
empirical question — run three chapters blind through each configuration and score against the
calibration set. Do not decide it by reputation.

---

## Suggested build order

1. Calibration set (point 7) — without it nothing else is measurable.
2. Invariant manifest + `check_render.py` enforcement (point 1).
3. Licensing audit folded into the reviser (points 2 and C).
4. Per-character voice sheets (point 4) and the ambiguity register (point 3).
5. Raw-blind prose pass enabled by default, fenced (points 5 and 6).
6. Consistency checks and the optional endnote apparatus (points A and B).

---

# Second agent's notes based on alt plan

**Status:** review, not adopted. Written 2026-08-05 by a second agent that read `evals/design/alt_plan.md`,
`evals/design/alt_plan_examples.md`, and the live rule stack (`AGENTS.md`, `TRANSLATING.md`, `REVISING.md`,
`EDITING.md`, `GLOSSARY.md`, `glossary/arc_7.md`) plus the three tools the plan extends.
Measurements below were run against the shipped corpus; opinions are marked as such.

**Summary judgment.** The diagnosis is stronger than the prescription. Two of the seven points
rest on premises the repo contradicts, one is a policy reversal presented as a mechanism, and the
corpus's single best finding is the one the plan under-implements. Nothing here argues against
the plan's goal — the disagreements are about which mechanism buys which property, and at what
cost.

---

## 1. The plan misreads its own best evidence

The sharpest finding in the corpus is **V2 vs V3**: identical rules, identical fidelity, better
English, and `evals/design/alt_plan_examples.md` states outright that nothing was traded for it. V3 was **not
an editor pass** — it was a re-draft by the translator, composed from the understanding rather
than from the sentence.

The plan routes prose recovery through point 5: a new, mandatory, raw-blind rewriting stage. That
takes a finding about *stage one's drafting method* and answers it with *a new stage three*.

The cheap fix is already sitting there and the plan does not propose it. P-2, P-3, and TR-17
already say the right thing; V2 was produced under those exact rules and still transcribed
Japanese sentence shapes. So the rules' **content** is not the failure — their
**unenforceability** is. They are exhortations with no procedure. A procedural version costs
nothing: draft block by block with the raw out of view for the composition step, then check back.
Describable in a paragraph, addable to `TRANSLATING.md` today, zero added dispatches, and it is
exactly what produced V3.

**Opinion:** this is the highest-value change on the whole list and the plan does not contain it.
Make it first, measure it, and treat point 5 as contingent on a gap surviving it.

## 2. Point 4 (voice sheets) — premise is false as stated

`GLOSSARY.md` § Voice notes already carries 25 entries in precisely the proposed shape, including
the "one line on how their threat or charm works" field (Elsa: *her courtesy is appetite*;
Echidna: *poison and comfort sound identical*). For the exact character the corpus indicts,
`glossary/arc_7.md` already binds affable / folksy / courtesy-with-menace, and fixes the
second-person form **every occurrence**.

The four-of-five miss rate is a sample artifact: V1 is *defined* as having no project knowledge,
and V4/V5 are external versions that never saw the style sheet. The two pipeline versions carried
the feigning, as the examples file itself records. **The mechanism exists and worked.**

Two real residues, both cheaper than what the plan proposes:

- **A coverage trigger.** Nothing forces a note to *exist* before a character's first translated
  chapter. `chapter_packet.py` already extracts katakana tokens with counts; have it flag live
  katakana names carrying no glossary voice note. ~10 lines, and it fixes the actual gap.
- **A live drift, already in the corpus.** V3 renders the Arc 7 second-person form against the
  glossary's binding choice. The comparison corpus is already diverging from settled state —
  evidence for axis A, and a reason to reconcile before freezing anything as gold.

**One risk the plan does not see.** Its proposed fields include *contraction rate*. `GLOSSARY.md`
and TR-11/RV-7 explicitly forbid entries that license *adding* a feature the current raw does not
carry — "Absence and change are equally meaningful." A numeric rate is exactly such an entry.
Voice fields must stay descriptions of observed effect, never targets.

## 3. Point 2 (fabrication audit) is a mitigation for point 5, not an independent win

The plan calls it the highest-value single addition. But every fabrication cited comes from **V5,
which never entered the pipeline** — an external version no bilingual reviser ever examined.

The corpus demonstrates *that an unrevised strong writer invents*. It does **not** demonstrate
that RV-2 misses inventions; there is no measured miss rate for the existing check. The claim is
unsupported by the evidence offered.

That reframes it correctly: **it is the safety mechanism that makes point 5 tolerable**, and its
value is zero if point 5 is not adopted. This changes the build order — do not build the fence
before the thing that needs fencing.

The instrument is also impractical as specified. Clause-to-span mapping over a 15k-char chapter is
thousands of clauses on top of a sentence-by-sentence comparison that already exists. A targeted
version covers all four V5 failures at an order of magnitude less cost: require a source span only
for **similes and metaphors, sensory adjectives, manner adverbs, tone/emotion descriptors, and
paragraph-final clauses**. Enumerable, checkable, ~95% of the value.

"Flag inversions" has no mechanism at all. Detecting dim→bright *is* RV-1 accuracy checking;
naming it adds no capability.

## 4. Point 1 (invariant manifest) — buildable and partly already true, with three holes

**Verified feasible.** Raws are one paragraph per non-blank line, so paragraph mapping is exactly
checkable. Measured across all 106 paired finals:

- The three newest chapters under the current pipeline (arc 6 ch 55, 56, 57) land at **exactly 0
  paragraph delta**, as do the Greed and Sloth IFs.
- **100 of 106 finals fail**, legacy files by up to 434 paragraphs.

Two conclusions. The current pipeline already achieves TR-13 in practice, so the manifest locks in
a win rather than demanding a new one. But `check_render.py` runs over all finals by default and
requires exit 0, so **shipping this unscoped red-lines the entire corpus on day one.** The plan
never mentions legacy exemption; it needs an allowlist tied to the arc 6 ch 1–54 / shipped-IF
boundary recorded in `AGENTS.md`.

The holes:

- **The repeated-run counts do not exist.** `chapter_packet.repeated_runs()` matches only
  `(token)\1{2,}` — *adjacent repetition on a single line*. The plan's own three examples are
  exactly what it misses: the nine-fold denial is separated by nine different sentence-final
  particles; the four-fold adjective spans multiple paragraph lines. The tool's own output admits
  it. Point 1 assumes a capability the tooling does not have, and the English side is harder
  still — counting the repeated word in the target requires knowing which English word was
  chosen. The manifest has to be a **two-part declared contract**: the translator declares
  `<JP token> ×N → "<English word>"`, and the checker verifies N in / N out. The plan skips this
  design entirely. It also never checks the inverse failure: repetition the translator *invents*.
- **"Source→target mapping" is asserted but undefined.** Count equality is not mapping — one merge
  plus one split passes. Real mapping needs an alignment sidecar (feasible, since raws are
  line-per-paragraph). Build it or call the check what it is.
- **Anti-gaming.** A hard fail's cheapest path to green is mechanical compliance. TR-12 and
  DL-0039 (the deliberately retained garbled line) prove exceptions are real. Count failures need
  a logged-justification override, not an absolute bar.

**Omitted, and it should not be: the withheld-name invariant.** TR-6 calls naming a character
early "the worst error this project has produced," the Set C findings are largely identification
leaks, and it is *partly mechanizable* — the packet can emit "first raw line supplying name X,"
and the checker can fail an English file whose first occurrence of X precedes the mapped position.
**Opinion:** higher value than half the items on the plan's list.

## 5. Point 5 collides with a deliberate decision, and its fence protects the wrong things

Three conflicts, presented as mechanism but actually **policy reversals**:

1. **"Enabled by default"** reverses the permission boundary in `AGENTS.md` and DL-0040 — agent
   editing runs only on explicit user request, and no plan or convention may opt in. Adopting
   point 5 means deleting that boundary, not changing tooling.
2. **"Total freedom to rewrite any sentence"** is the direct negation of ED-10 and RV-12. ED-10
   exists because an editor smoothing away authorial difficulty is a known failure class — and
   the plan's own *Irreducible conflicts* §3 restates that principle while point 5 removes the
   rule enforcing it.
3. **Gate ordering.** Revision is the publication gate and any later change re-opens it. A
   post-revision prose pass invalidates the gate by construction, so point 6's "accuracy
   re-check" is a second full revision — the most expensive stage, run twice. Point C's restraint
   on stage count does not survive this.

**The fence does not cover the exposure.** The manifest catches structure and counted tokens. What
a fluent rewriter most reliably destroys is **register (TR-11/RV-8), psychic distance and
sentence-length pulse (TR-18), meaningful tense alternation (TR-8), and evidential stance
(DL-0041)** — the corpus flags every one against V4/V5. None is machine-checkable. The fence
protects the checkable; the losses live in the uncheckable.

The fence's other half — "new content becomes a query, never a sentence" — is verbatim ED-9,
which already exists. Stripped of what already exists, **point 5 reduces to: delete ED-10.**

## 6. Point 7 (calibration set) — load-bearing, underspecified, and now reframed

Right that it comes first. As written it cannot do the job:

- **No scorer, no rubric, no scale.** "Score on the four axes separately" is the entire spec. If
  the scorer shares the generator's priors, the eval is a mirror. Prose quality — the axis driving
  the whole plan — has no operationalization anywhere in the document.
- **Contaminated provenance.** V1, V2 and V3 are the same model in one conversation with the raw
  in context; V3 is explicitly "not a true raw-blind pass," was written *after* the critique of
  V2, *by* the critic, knowing the criteria — and then wins both recorded rankings, judged by its
  own author. At least three unexcluded confounds: second attempt, criteria visibility,
  self-preference.
- **Guaranteed overfit.** Six passages, all selected *because* they exposed known failures. A set
  built from the bugs you already found can only confirm you fixed those bugs. Needs a randomly
  sampled held-out set from chapters nobody has argued about, scored per passage rather than
  globally.

### The arbitration constraint (settled in conversation, 2026-08-05)

**DrHeavenly does not read Japanese.** No human in the loop can check a Japanese reading — which is
already true of the current pipeline, since the reviser is a second model, not a second linguist.
Point 7 does not fix this and should not claim to. What follows from it:

**Split the four axes by who can actually judge them.**

| Axis | Arbiter | Status |
| --- | --- | --- |
| Structure | machine | fully objective; the plan's "measurable, not taste" claim holds here |
| Readability | DrHeavenly | no Japanese needed |
| Prose quality | DrHeavenly | no Japanese needed |
| Accuracy | nobody | model-checking-model; unverifiable by design |

**The calibration set becomes an evidence file, not an answer key.** Per contested point: the raw
span, the competing readings, what independent readers said, where they disagreed, the chosen
treatment, and the reasoning. A later change that disagrees does not automatically score as a
regression — it is read against the recorded reasoning and can overturn it. This degrades
gracefully when an early call was wrong, which matters when nobody can check the calls.

**Substitute for ground truth: independent agreement.** For each contested point, have 2–3 agents
read *only* the raw span — no candidates, no knowledge of each other, no idea which version came
from where — and state what the Japanese says and what is ambiguous. Convergence is recorded as
settled with reasonable confidence; **divergence is the real signal**, and feeds the ambiguity
register (point 3) directly. The contested set is ~a dozen points, so this is a one-off cost, not
per chapter.

**Demote the rankings.** `V3 > V4 > V5 > V2 > V1` is one model's opinion on its own outputs. The
*findings* — what each version lost and why — are the durable content. The scoreboard does not
enter the calibration set.

### Human involvement, correctly scoped

Arbitrating the calibration set is **one-off** — English-side questions, ruled once, then frozen.
It does not scale with arc count. **Per chapter, DrHeavenly stays out**; translate → revise → machine
checks, as today. Nothing in these notes adds a human to the per-chapter loop.

The one place a little time buys a lot is **sampling, not review**, and the repo already contains
the argument: `AGENTS.md` gates waves at 3–5 chapters because "a systematic defect must be caught
after one wave, not twenty-five chapters." A defect caused by a bad rule appears in *every*
chapter that rule touches, so one sample finds it. One chapter per arc, read as English — ~10
chapters across ten arcs, scaling sublinearly while the corpus scales linearly. It will not catch
per-chapter defects (a wrong speaker in ch 43 stays wrong), but nothing available catches those
without Japanese, so nothing is lost by accepting it.

**Opinion:** the honest target is *the best translation available given no bilingual human is in
the loop*. That is still a real target — per the plan's own reasoning, the competition is not
out-writing this pipeline, it is losing structure and inventing, and both are catchable by machine
and by a monolingual reader. Accuracy is where this system is unverifiable. Design around it;
do not paper over it.

## 7. Absent from the plan entirely

1. **Cost.** The plan adds a manifest, an ambiguity register, a licensing pass, a prose stage and
   an accuracy re-check — roughly doubling per-chapter dispatch across hundreds of chapters.
   `AGENTS.md` budgets carefully (~12–18 chapters per prompt under translate + revise). There is
   no throughput number anywhere. At this corpus size that is the dominant practical fact.
2. **Regression scope.** No statement of what happens to the 100+ shipped finals when the rules
   change. Arc 6 ch 55–90 are already queued for re-translation; the manifest as specified would
   nominally invalidate nearly everything else. Unbounded.
3. **Shared-state binding for the new per-chapter artifacts.** The ambiguity register (3) and
   endnotes (B) are per-chapter files written by blank-slate subagents. Nothing routes them into
   the after-every-wave glossary settle, so a ruling in ch 40 does not bind ch 70 — *exactly the
   failure mode axis A names*. Both must enter the settle step or they are write-only.
4. **Segmented chapters.** Raws over 15k chars split across agents. Manifests, repetition runs
   crossing a segment boundary, and a prose pass over seams are all unaddressed.
5. **Axis A has no mechanism.** Consistency is named as a fifth axis and then left as an
   aspiration. The cheapest real mechanism already half-exists: `check_render.py`'s
   `SPELLING_DRIFT` plus the glossary-after-every-wave cycle. Extending drift checks to settled
   voice/address-form choices across finished finals is concrete; "consistency checks" is not.

---

## Revised build order

1. **Drafting-protocol change in `TRANSLATING.md`.** Free, no new stage, and the corpus's own best
   evidence says this is where the prose win lives.
2. **Calibration set, rebuilt as an evidence file** — mechanical scoring for structure, blind
   pairwise for prose, raw spans and independent reads attached to every ruling, plus a randomly
   sampled held-out set. Reconcile the corpus against the settled glossary first.
3. **Manifest, scoped and honest** — paragraph count with a legacy allowlist, wordless beats,
   dividers, the *declared-token* repetition contract, and the withheld-name check. Overridable
   with logged justification.
4. **Targeted licensing checklist** folded into RV-2 (simile / sensory adjective / manner adverb /
   tone descriptor / paragraph-final clause) — not whole-chapter clause mapping.
5. **Voice-note coverage trigger** in `chapter_packet.py`. Not new voice sheets, and no
   rate-shaped fields.
6. **Ambiguity register**, wired into the wave-level glossary settle.
7. **Point 5 last, and as an explicit policy decision** — it reverses the permission boundary and
   deletes ED-10, so it is not a mechanism change. Take it only if step 1 measurably fails to
   close the prose gap. **Opinion:** it is the one piece whose upside a monolingual reader can
   judge and whose downside nobody can, which is the whole argument for keeping it last.

---

# Third agent's review

**Status:** review, not adopted. Written 2026-08-05 by a third agent that read `evals/design/alt_plan.md`
including the second agent's notes, `evals/design/alt_plan_examples.md`, the live rule stack (`AGENTS.md`,
`TRANSLATING.md`, `REVISING.md`, `EDITING.md`, `REVIEW.md`, `GLOSSARY.md`, `glossary/arc_7.md`),
the arc plans, both batch skills, and the three tools. Every measurement below was re-run from
scratch rather than inherited from the second agent's notes; where they agree, that is
independent corroboration, and where they differ, the numbers here are the ones I ran.

**Summary judgment.** Three of the plan's seven points are worth building, three are worth
building smaller than proposed, and one should be dropped. The highest-value change is in
neither document. The second agent's diagnosis is right and its headline recommendation has no
mechanism.

---

## 1. Re-measured, with one finding neither document draws

**Paragraph fidelity.** 106 paired finals. **Six land at exactly 0 paragraph delta** — arc 6
ch 55/56/57 and the Greed and Sloth IFs, plus arc06_ch004, which is legacy and almost certainly
coincidence. Median absolute delta across the rest is **51**.

The part neither document notices: **all 100 failures are negative.** Not drift in two
directions — merges, uniformly, every file. Worst are the Mimagau IF (−433), the Wrath IF
(−388), and arc 6 ch 90 (−268). The legacy corpus does not merely predate the current
convention; it exhibits the V1 defect described in Set B, systematically, at corpus scale.

**This gives the manifest a second use the plan does not propose.** Δ is a ranking. It orders
the legacy backlog worst-first, for free, from a script that already exists — a re-translation
queue rather than only a gate.

**The repetition counter is worse than "incomplete."** Run against `arc06_ch061`,
`repeated_runs()` returns eight adjacent-repeat hits and **not one of the plan's three
examples**. Whole-file counting cannot substitute either: `ない` occurs **164 times** in that
raw while the device is nine occurrences inside a single line. So the second agent's proposed
declared-token contract is under-specified as stated — the unit has to be
`<JP token> × N within <line range> → "<English word>"`. Token alone is unusable on any raw
where the token is also an ordinary grammatical word, which is most of them.

**Segmentation is not a corner case.** **79 of 783 raws exceed 15k JP chars** — 10% of the
corpus, weighted toward the long chapters where devices and refrains actually live. Both
documents treat it as a footnote. Every manifest quantity must be defined at chapter level and
computed *after* the stitch, never per segment, and `translate-batch` already states the stitch
is a judgment pass rather than concatenation.

**One incidental signal, small-n.** The five new-pipeline finals sit at an English:Japanese
ratio median of **2.69** against legacy's **2.53** (band 2.2–3.0). Directional only at n=5, but
consistent with the new stack carrying more semantic inventory per source character. Worth
recording because the band in `check_render.py` was calibrated on legacy output that merges
paragraphs and compresses: faithful work will press the upper edge, and a 2.9 should not be
read as a defect by someone who does not know that.

## 2. How the pipeline is wired — the argument neither document makes

This is the load-bearing observation of this review, and it settles point 5 without needing any
of the evidence both documents argue over.

> - **The reviser is forbidden from improving prose.** RV-12: "Awkward-but-accurate is not
>   yours to touch." RV-11 forbids re-translation inside revision. RV-13 sends structural
>   failure back to a fresh translator.
> - **The editor is turned off by default.** `AGENTS.md` § permission boundary, DL-0040, and
>   both batch skills: agent editing runs only on explicit user request, and no agent, plan,
>   note, or convention may opt in.
>
> **Therefore prose quality can only enter the pipeline at stage one. There is no other door.**

That is stronger than the second agent's framing of the drafting fix as merely *cheapest*. It
is not the cheapest of several routes to good English — under the current architecture it is
the **only** route. Every other proposal in `evals/design/alt_plan.md` that promises prose improvement is
implicitly a proposal to open a second door, and should be read as such.

Point 5 is therefore not a mechanism change. It reverses two rules installed deliberately, and
the plan's own *Irreducible conflicts* §3 argues against it three sections later. But note what
this observation does and does not settle: it establishes that the current wiring leaves prose
with exactly one entry point, **not** that the wiring should stay as it is. §3 takes that up
under the plan's actual premise, and concludes one of the two rules does need narrowing —
though not in the direction point 5 proposes.

## 3. The premise this plan actually operates under, and what follows from it

**Assume the goal state: DrHeavenly no longer runs a per-chapter edit pass.** The whole point of
`evals/design/alt_plan.md` is to make the agent stages produce prose good enough that the human editing pass
is not needed. Everything below is derived under that assumption, not under current practice.

That assumption removes the backstop, and it changes several answers.

### What the current wiring costs once nobody is editing

Restating §2 under the new premise:

- **The reviser is forbidden from improving prose** (RV-12, RV-11).
- **The editor is off** (DL-0040, `AGENTS.md`, both batch skills).
- **The human editing pass is gone** — that is the target state, not a gap.

So prose enters at stage one and **nothing after stage one may touch it, ever.** Whatever the
translator writes is what publishes. That is a defensible design only if stage one is reliably
good, and the corpus says it is not: V2 was produced under exactly these rules and reads
stiffly. The current wiring was tuned for a pipeline whose last stage was a human. Remove the
human and the wiring is wrong.

The second agent's arbiter table has the same problem. It assigns readability and prose quality
to DrHeavenly. Under this premise, per chapter, **all four axes have no arbiter** — only the
sampling it scopes at roughly one chapter per arc. Anything that must be caught per chapter has
to be caught by an agent.

### Let the reviser improve prose? Not as a blanket grant — yes in one scoped, triggered form.

The blanket version stays wrong, for a reason that does not depend on the premise: **the
bilingual reviser is the worst-positioned agent in the pipeline to judge English prose**,
because they are reading with the Japanese sentence in front of them. That is precisely the
condition `evals/design/alt_plan_examples.md` identifies as the *cause* of V2's stiffness. Giving free prose
authority to the one role that must hold the source sentence installs the disease at the point
meant to cure it. There is also an attention cost: RV-3 wrong-speaker catches are the
highest-value output of this pipeline and they are expensive; that attention should not go to
commas.

But "may not judge English prose" and "may not *act* on a stumble someone else found" are
different rules, and only the first is justified. That distinction is the whole design below.

### Make the editor default-on? Not as specified — the failure mode is unacceptable without a human.

A raw-blind editor with silent-fix authority can destroy register, meaningful tense alternation,
psychic distance, and deliberate difficulty. None of that is machine-checkable, and under the
new premise **nobody downstream sees it.** Today an over-smoothing editor is caught because a
human reads the chapter afterward. Remove that reader and every silent edit ships unexamined.
Point 5's fence does not cover this — the manifest catches structure and counted tokens, and
these losses are none of those. That objection is the second agent's and it is correct.

So: not the editor as specified. But the pipeline does need a stage that improves English, and
saying "fix stage one" alone is not sufficient under this premise — it is one attempt with no
check on whether it worked.

### What I would build: a closed loop, reader → reviser

Split the editor's two powers, which `EDITING.md` currently fuses. **Finding a stumble** needs
the audience's vantage and no Japanese. **Fixing it without cost** needs the source and no
audience vantage. No single agent has both, which is why the editor is dangerous and why a
reader alone is merely write-only.

So run them as two agents and close the loop:

1. **Raw-blind reader.** Inputs: the one final and the style digest — same as the editor.
   **No write access except its own report.** It reads as the audience reads and reports every
   place a first-time reader stumbles, every unplaced speaker, every sentence that parses two
   ways, with line numbers and the exact confusion. It proposes **no wording**; it does not
   know what the Japanese said. It may make the ED-6 mechanical fixes (punctuation, curly
   quotes, italics integrity) silently, since those cannot change meaning.
2. **The reviser resolves the report against the source.** Every prose change is therefore made
   by the one agent who can verify it costs nothing — that the recast preserves the semantic
   inventory, the register, the tense, and the repetition. A stumble that turns out to be
   authorial difficulty is **declined and logged**, which is ED-10 enforced by someone who can
   actually tell.

This is `EDITING.md`'s existing ED-9 query mechanism, inverted: instead of an editor that fixes
silently and queries only the hard cases, a reader that fixes nothing and queries everything.
The inversion is the entire safety property.

**This does require amending RV-12**, and I am not pretending otherwise. Not to "the reviser
may polish," but to a triggered, bounded exception:

> The reviser may make a minimal clarity fix **only** at a line the reader flagged, **only**
> where the fix preserves the semantic inventory, register, tense, and every counted device,
> and logs each one. A flagged line that is authorial difficulty is declined and logged. The
> reviser never initiates a prose change on its own judgment.

Bounded because the reviser looks only at flagged lines, not the chapter — far cheaper than the
second full revision that `evals/design/alt_plan.md` point 6 would require. And the reviser is already the
role that resolves editor queries in the current design, so the routing exists.

Why this rather than point 5:

- **Every English change is licensed by the source**, made by an agent holding it. That is
  point 2's fabrication audit achieved structurally instead of as an after-the-fact check —
  there is no unlicensed sentence to catch, because no unlicensed sentence can be written.
- **ED-10 gets an enforcer who can actually apply it.** A raw-blind editor asked to distinguish
  authorial difficulty from a defect is being asked to do it blind. The reviser is not.
- **Nothing is write-only** — the second agent's omission #3, avoided by construction.
- **It is the honest test of the stage-one fix.** Reader stumble counts over three chapters
  before the drafting change and three after. If the count does not move, item 1 failed and we
  learn it from evidence rather than taste. If stage one improves enough that reports come back
  near-empty, the loop costs almost nothing and can be sampled rather than run every chapter.

**Opinion, stated plainly.** Under this premise: fix stage one, add the reader, close the loop
into the reviser, amend RV-12 narrowly, and still do not adopt point 5. The difference between
this and point 5 is not caution for its own sake — it is that point 5 lets an agent that cannot
see the Japanese write the final sentence, and this does not. If the loop runs for an arc and
the reviser is declining most flags as authorial difficulty, that is evidence stage one is
already good and the loop can be thinned. If it is accepting most of them, that is evidence the
loop is load-bearing and point 5 was solving a real problem the wrong way.

## 4. The accuracy-arbiter cell is not as empty as the second agent's table says

The second agent's table puts accuracy at **arbiter: nobody**, and treats that as a fixed
constraint to design around. It is softer than that, and the corpus already contains the lever:
the **GLOSS** row of `evals/design/alt_plan_examples.md`.

Have a *separate* agent, which has never seen our English, produce a word-for-word crib of a
passage. Then set the crib beside the translation. This requires no Japanese of the reader.

It will not verify register, nuance, or evidential stance. It will catch **additions and
drops** — which is exactly the V5 failure class, exactly what the licensing audit in point 2 is
for, and exactly the failure that costs a translation its credibility with readers who cannot
check it. The reason the comparison carries information is that the two roles fail in opposite
directions: glossing fails toward over-literalness, translating fails toward fluency. An
agreement between them is worth something; a divergence is a lead.

Cheap, one-off for the calibration set, and it converts "nobody" into "partially, for the
failure class that matters most."

## 5. What I would ship, in order

Items 1–6 add **zero** additional agent dispatches. That matters because item 7 — the one that
does add cost — is now mandatory rather than optional, and the plan as written roughly doubles
per-chapter cost across ~780 raws with no throughput number anywhere. Spend the budget on the
loop, not on the manifest.

| # | Change | Cost | Adds dispatches? |
| --- | --- | --- | --- |
| 1 | Block-note drafting procedure in `TRANSLATING.md` | text edit | no |
| 2 | Paragraph-delta check + legacy allowlist, Δ published as the re-translation queue | ~1h | no |
| 3 | Withheld-name check (packet emits first-supply line; checker fails early first-use) | ~1h | no |
| 4 | Repetition contract, `token × N within line-range`, plus the inverse check | ~half a day | no |
| 5 | Targeted licensing checklist folded into RV-2 | text edit | no |
| 6 | Voice-note coverage trigger in `chapter_packet.py` | ~10 lines | no |
| **7** | **Reader → reviser loop** (§3): raw-blind reader, report-only; reviser resolves against the source; RV-12 amended narrowly | new role + narrow rule change | **yes, +1 per chapter** |
| 8 | Calibration set rebuilt as evidence, with the blind-gloss step | one-off | yes, one-off |
| — | ~~Point 5, the rewriting stage~~ | — | **drop** |

**Item 7 is not optional under this plan's premise — it is a third mandatory stage.** With no
human edit pass, it is the only stage that can tell whether the English works, and the only one
that can act on the answer without letting a raw-blind agent write the final sentence. Order
matters: build 1 first, then 7, and measure 1 with 7. If reader reports come back near-empty
across an arc, thin item 7 to sampling; if they come back full, it is load-bearing and the
budget belongs there.

### What item 7 costs in policy, stated plainly

If the third stage is essential, it is default-on; there is no coherent position where it is
both necessary and permission-gated. So item 7 **reverses the permission boundary in
`AGENTS.md` § permission boundary and DL-0040** — the same reversal this review criticizes
point 5 for. That criticism cannot be had both ways, and the honest distinction is not
reversal-versus-no-reversal:

| | Point 5 | Item 7 |
| --- | --- | --- |
| What gets default-on | a raw-blind rewriter | a raw-blind **reader** |
| May write prose? | yes, any sentence | **no** — report only, plus ED-6 mechanics |
| Who writes the final English | an agent that cannot see the Japanese | the reviser, source in hand |
| Enforces ED-10 | nobody who can tell | the reviser, who can |
| Unlicensed sentence possible? | yes — needs point 2 to catch it after | **no** — cannot be written |

The concrete changes, so this is not hand-waved:

1. **`AGENTS.md` / DL-0040** — the pipeline becomes **translate → revise → read → resolve**,
   three mandatory stages. Delete the explicit-request gate; the thing it was protecting (the
   user's own editing pass) no longer exists under this premise.
2. **`EDITING.md` → a reader rule file.** Same vantage and same inputs (one final + style
   digest, never the raw). Remove silent-fix authority over prose; keep ED-6 mechanics; ED-9
   becomes the whole job rather than the escape hatch; ED-10 stays, now enforced downstream by
   someone who can apply it.
3. **`REVISING.md` RV-12** — narrowed per §3: minimal fixes at flagged lines only, inventory
   and register preserved, each logged, never self-initiated.
4. **`revise-batch`** — the editor section stops being conditional and becomes the loop; its
   stated rationale ("duplicates the user's own heavy editing") is void under this premise and
   should be struck rather than left as dead justification.

**This is a policy decision, not a tooling change, and it is DrHeavenly's to make** — the same
standard this review applies to point 5.

**On item 1 — the second agent's headline recommendation does not work as written.** "Draft
with the raw out of view for the composition step" has no mechanism: a subagent cannot close a
file already in its context, and `evals/design/alt_plan_examples.md` concedes V3 was "not a true raw-blind
pass." As stated it is the same kind of unenforceable exhortation as P-2 and TR-17, which V2
already proved insufficient. The implementable form:

> Per block (~3–8 source paragraphs): first write, in your own words, what the block asserts,
> implies, withholds, and does — semantic inventory, register, whose head it is in. Then
> compose the English **from that note**, not from the Japanese sentences. Then check the note
> and the English back against the raw.

The raw stays in context; the *composition* is anchored to a paraphrase rather than to a
sentence shape. That is a procedure rather than a wish, it fits under P-3, it adds no
dispatches, and unlike the original it can be tested — by the reader in item 7.

**On item 3 — the plan omits it entirely and it may be the best item on the list.** TR-6 calls
naming a character early "the worst error this project has produced," Set C's findings are
largely identification leaks, and it is straightforwardly mechanizable.

## 6. Two things to settle before any of this

1. **The comparison corpus already contradicts settled state.** The second agent flags V3
   rendering the Arc 7 second-person form against `glossary/arc_7.md`'s binding choice, which
   fixes it for **every occurrence** and records why. Reconcile before freezing anything, or
   the calibration set canonizes a drift.
2. **Cost is absent from `evals/design/alt_plan.md` and it is the dominant practical fact.** ~780 raws, a
   documented ceiling of ~12–18 chapters per prompt under translate + revise, and 10% of raws
   requiring segmentation. Any item that adds a dispatch needs a throughput number attached
   before it is adopted, which is why the table above marks the column.

## 7. For the fourth agent — what moved, what is weakest, what would settle it

This review was written across several exchanges and **two of its positions were overturned
mid-review by DrHeavenly**. Both reversals are recorded here rather than quietly edited out, because
a review loop that hides its dead arguments invites the next agent to re-run them.

### Positions abandoned, and what killed them

| Argued | Killed by | Now |
| --- | --- | --- |
| Keep the editor off — "the editor slot is not empty, DrHeavenly is in it" | DrHeavenly: alt_plan's premise is that the human edit pass **goes away**. The argument was true of current practice and irrelevant to the target state. | Void. Do not revive it. The editing *stage* is essential precisely because no human follows it. |
| The reader is additive and "reverses no permission boundary" | DrHeavenly: if the stage is essential, it is default-on. There is no coherent position where a stage is both necessary and permission-gated. | Conceded. Item 7 **does** reverse `AGENTS.md`/DL-0040, exactly as point 5 does. The defensible claim is narrower: not *whether* to reverse, but *what to grant permission to*. |

**A third question, answered and not overturned:** *would a good translator plus a good reviser
be enough, with no third stage at all?* No — and the corpus settles it without argument. V2 was
produced by exactly that pair, under exactly these rules, and reads stiffly. If translator +
reviser were sufficient, `evals/design/alt_plan.md` would not exist.

**A distinction that resolves most of the apparent conflict.** "Editor" has been naming two
things at once: **the stage** (a third pass judging the English as English) and **the agent in
`EDITING.md`** (raw-blind, with silent-fix authority over prose). This review argues the stage
is essential and default-on, and that the agent occupying it should be respecified. Point 5 and
item 7 are two candidate occupants of the same slot, not a stage-versus-no-stage disagreement.

### The weakest joints, ranked — attack these first

1. **The reviser is the one writing the replacement sentence, and §3 calls the reviser the
   worst-positioned agent in the pipeline to judge English prose.** That tension is real and
   this review does not resolve it by argument. Its defence is that the two tasks differ in
   size — "compose English from this Japanese sentence" is what produces translationese;
   "this line was flagged unparseable, recast it minimally without losing the inventory" is
   narrower, already located and already diagnosed. That is plausible and untested.
2. **The point-5-versus-item-7 table is an argument from design, not from evidence.** It
   establishes that item 7 *cannot* produce an unlicensed sentence — a genuine structural
   guarantee. It does **not** establish that item 7 produces *good* sentences. Nothing in the
   corpus tests that.
3. **Item 1's block-note procedure is untested.** It is this review's replacement for the
   second agent's mechanism-free "draft with the raw out of view," and it is better only in
   that it is executable. Whether anchoring composition to a self-written paraphrase actually
   reproduces V3's quality is unmeasured.
4. **The ratio finding is n=5.** Treat it as a hypothesis, not a result.
5. **`arc06_ch004` at 0Δ is unexplained.** It is legacy and almost certainly coincidence, but
   nobody has checked, and if it is not coincidence the legacy-allowlist boundary is wrong.

### What evidence would settle each

- **Joint 1 and 2 together:** run the loop over one arc. If the reviser declines most flags as
  authorial difficulty, stage one is already good and the loop can be thinned to sampling. If
  it accepts most and the accepted fixes read well, the loop is load-bearing and correct. **If
  it accepts most and the fixes read stiffly, the fix authority is in the wrong hands** — the
  next move is a narrow class of reader-side fixes (pure syntax repair, no lexical
  substitution, no reordering across a clause boundary), and if that also fails, point 5's
  editor was right and this review was wrong.
- **Joint 3:** reader stumble counts over three chapters before the drafting change and three
  after. This is the whole reason to build item 1 before item 7 and measure one with the other.
- **Joint 4:** re-run the ratio comparison once arc 6 ch 58+ are re-translated.
- **Joint 5:** one grep.

### What this review did not verify

- No claim here about **register, tense, or psychic distance** is measured. Those are asserted
  from `evals/design/alt_plan_examples.md`'s findings and from the rule files; this review contributed no
  independent evidence on any of them, and they are precisely the losses §3 argues a raw-blind
  fixer would cause. **The central risk argument against point 5 rests on unmeasured ground.**
- **No throughput number** is attached to item 7, which is the one item that adds per-chapter
  cost. §6.2 demands this of every dispatch-adding item and this review does not supply it for
  its own proposal.
- The **blind-gloss idea (§4)** has never been run. It is a proposal, not a demonstrated
  capability, and its value depends on an untested assumption: that glossing and translating
  fail in opposite enough directions for their disagreement to be informative.
- Nothing here was tested against a **segmented (>15k) chapter**, which is 10% of the corpus
  and where the reader→reviser loop has an obvious unsolved question — whether the reader reads
  the stitched whole (correct, expensive) or per segment (cheap, blind to seams).
