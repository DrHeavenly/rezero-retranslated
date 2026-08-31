# 05 — The style sheet and shared state

## What the style sheet is

Four files, read together:

| File | Holds |
| --- | --- |
| `GLOSSARY.md` | Global names, voice notes, standing DL decisions. |
| `glossary/arc_6.md`, `glossary/arc_7.md`, `glossary/if_routes.md` | The section glossary — settled names, voices and decisions scoped to one section. |
| `glossary/false_friends.md`, `glossary/idiom_register.md` | Live idiom and false-friend rows, consumed by `tools/contract.py`. |
| `REZERO_KNOWLEDGE_BASE.md` | Canonical spellings for established referents. |

## What it binds, and what it does not

It binds **an established referent's spelling** and **a previously settled source-equivalent
choice**. That is all.

It never overrides the current raw's meaning, withholding, person, tense, register, or
deliberate variation. **A conflict is logged and the raw wins.**

Where the KB and the glossaries are silent, the Re:Zero wiki may be consulted as a
**romanization tie-break only**, and the result is logged as a KB proposal. Agent majority is
never evidence; the Japanese meaning, function and context decide.

## Who may write it

**Subagents never edit these files.** Parallel writers clobber each other. A subagent
*proposes* a line in its report; the orchestrating session *appends* it — in one edit, after
every wave.

The wave boundary is where divergence is caught before it spreads. When two parallel
translators coined the same new name or term differently, the session adjudicates from the
Japanese, appends the source-grounded ruling, and has a small subagent enforce it across the
affected finals — verifying every occurrence against the raw — before the next wave
dispatches.

## Handing it to an agent

Do not hand over the full sheet. `python3 tools/style_digest.py <raw>` extracts the lines that
live in that one chapter; the orchestrator generates it at dispatch. Token economy is part of
the job.

## Reading notes are not style-sheet state

`reading_notes/` is the project's stand-in for having read the whole novel — per-arc notes on
plot, cast, staged reveals, running devices and continuity, built by reader agents. A
translator reads the notes for the arcs *before* its own, resolved through
`reading_notes/SPANS.json`, never the notes for its target chapter or later.

**They contain spoilers by design. Never surface their content to the user in conversation,
and never quote them into a final.**
