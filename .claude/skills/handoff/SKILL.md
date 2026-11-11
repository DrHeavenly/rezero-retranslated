---
name: handoff
description: Write or read the brief that carries work from this session to the next one. Only write one when the user explicitly asks for a handoff or says another agent/session will pick the work up — never on your own at the end of a session. Use when the user says "write a handoff", "create a handoff for a new session/agent", "hand this off", "brief the next agent", or when a session opens with "read the handoff" / "pick up where the last session left off".
---

# The handoff

One file, always the same one: **`handoff.md`** at the repo root (the output
of `git rev-parse --show-toplevel`, or the project root outside git).

**Unless the repo already names one.** Several repos keep theirs at
`temp/HANDOFF.md` and say so in AGENTS.md. Check before writing:

```bash
grep -rniE 'handoff\.md' AGENTS.md CLAUDE.md 2>/dev/null | head -3
ls handoff.md temp/HANDOFF.md 2>/dev/null
```

If the repo's rulebook names a location, use it and ignore the rest of this
paragraph. A second handoff file in another place is the failure this skill
exists to prevent. A
handoff is session-specific, and session-specific notes stay out of the
tracked docs, so the file stays out of version control. Create it if it is
missing, and if the repo's `.gitignore` does not already ignore it, add
`/handoff.md`.

Always lowercase `handoff.md`. On a case-insensitive disk `HANDOFF.md` is the
same file, and on a case-sensitive one a second spelling makes a phantom
second handoff.

## Writing one

**Overwrite whatever is there.** Do not append, do not archive the old one,
do not ask. A handoff is a message to the next session, not a record — git
holds the record, and a stale brief on top of a live one is the failure this
file is meant to prevent. The one exception: if the current contents look
like the ONLY copy of real work (evidence, measurements, a conclusion that
was never written into a doc or a commit), say so in a sentence and say where
you are putting it, then overwrite.

Open with a header the reader can date, because more than one agent may work
in the project and there is only one slot:

```
# HANDOFF — <subject>
<YYYY-MM-DD HH:MM> · branch <name> @ <short sha> · written by <session/agent>
```

The second line, filled in:

```bash
printf '%s · branch %s @ %s%s\n' "$(date '+%Y-%m-%d %H:%M')" \
  "$(git branch --show-current)" "$(git rev-parse --short HEAD)" \
  "$(git diff --quiet HEAD 2>/dev/null || echo ' (uncommitted changes)')"
```

Then everything the next agent needs to start without re-deriving it: what
was asked, what is done, what is in flight (PIDs, detached runs, locks —
`~/custom-skills/bin/drain.sh --status` lists drains and how each ended),
what is uncommitted and why, what is left, what was ruled out and why, the exact commands and paths. Include
the brief and instructions **in full** — the next session cannot see this
conversation, so a reference to "the plan above" is worthless. Facts that
must survive beyond the next session belong in the project's own docs (its
agent instructions, README, design notes) and go there in the same change —
the handoff points at them, it does not hold them.

## Reading one

Read the handoff, then check its header before trusting it: a handoff older
than the work in `git log`, or written on another branch, is a description of
a project that no longer exists. `git log --oneline <sha>..HEAD` shows what
happened since it was written; anything there, the handoff doesn't know
about. Anything it lists as in flight, check is still running before you
start a second copy. Where the handoff and the
project disagree, the project wins. When you finish what it describes, the
handoff is stale — empty it. Don't write a new one unless the user asks for
a handoff or says another agent will pick the work up.
