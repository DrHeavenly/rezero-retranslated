# config overlay — C4, syntax hygiene (attachment + agent-in-subject)

**Adds two rules to `TRANSLATING.md` § Directness.** Everything else stands unchanged and
binding — fidelity, structure, paragraphing, register, counted runs, typography, and the
entire "Before handoff" self-check.

## What this tests

R5 compared our production prose against an independent translation of the same passages,
with format normalised so neither could be identified, judged blind by 15 judges and audited
against the Japanese by 5 bilingual analysts.

Every one of the 15 `deciding_difference` verdicts reduced to two mechanisms, and only two:

- **Attachment** — cited in 13 of 15. **Zero analyst rows scored correct attachment as
  costing anything.** Never traded, in any instance, in either direction.
- **Agent in subject position on a lexical finite verb** — cited in 15 of 15. Free in 5
  analyst rows, traded in exactly 2 — and both trades were the same error: *supplying an
  agent the Japanese withholds.*

The analysts' other finding is why this matters more than style: the losing version's
inversions were overwhelmingly mis-read fixed expressions, and mis-reading a fixed expression
*forces* a dangling modifier or a buried subject. The bad syntax is the mistranslation
surfacing. This overlay is therefore not a beautification rule; it is a rule about not
leaving the evidence of a mis-parse in the text.

## The rules — binding

**TR-P1 — Every modifier attaches to what it modifies.** A participial phrase, absolute,
relative clause, or fronted adverbial must attach to the noun it actually modifies. If a
fronted participle's implied subject differs from the main clause's subject, recast the
sentence — put the true subject where the participle can reach it, or make the participle a
finite clause. This costs nothing and is never traded against fidelity: if you cannot attach
it cleanly, you have not finished parsing the Japanese.

**TR-P2 — Put the agent the source already has into subject position, on a lexical finite
verb.** Prefer a real actor doing a real verb to an existential, a copula plus abstract noun,
or a periphrastic verb phrase, *when the source supplies that actor*.

**The constraint on TR-P2, which outranks it:** *promote an agent that exists; never invent
one.* Where the Japanese withholds the agent or experiencer — an agentless predicate, a
nominal predicate such as `…感覚があった`, a spontaneous or naturally-occurring construction —
the English keeps it agentless. `肺に穴が開いた` does not become "someone had punched a hole in
his lungs." `…感覚があった` does not become "he felt…"; it stays "there was a sensation of…".

TR-P2 fires only when you are moving an agent the source already names. It never licenses
inventing a subject to make a sentence livelier, and a "there was" that the source itself
chose is correct and stays.

## What neither rule licenses

- No paragraph changes; structure stays 1:1.
- No change to the semantic inventory. Recasting for attachment never adds a connective the
  source does not support, and never drops a clause to make attachment easier.
- Where the source's own syntax is deliberately disordered — a dying or panicking character,
  a fragmenting interior voice — the disorder is content. Preserve it and log it.
- Marked or odd source diction stays marked. Do not smooth a strange metaphor into a fluent
  abstraction; a rendering that reads as slightly strained but carries the source's oddity is
  correct.

## Report

Add one line: `attachment recasts: N` and `agent promotions: N`, plus any place you kept an
agentless construction that a livelier alternative was available for.
