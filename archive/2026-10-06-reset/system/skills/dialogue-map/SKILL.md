---
name: dialogue-map
description: Build or rebuild the presentation-layer speaker maps in dialogue_speakers/ for a finished chapter, via tools/dialogue_speaker_map.py. Use ONLY when the user explicitly asks ("build the speaker map", "run dialogue assist", "the map is stale"). Never as part of producing, gating or finishing a translation.
---

# Dialogue Assist speaker maps

**Not a pipeline stage.** Speaker maps are presentation metadata added *after* the user has
finished editing a final, on explicit request — never by a translator, and never as part of
producing or gating a final.

```
python3 tools/dialogue_speaker_map.py --help
```

## What a map is

One label for every standalone dialogue paragraph, in document order, pinned to the exact
SHA-256 of its final. The map never alters the chapter Markdown.

The pin means **any later change to the prose makes the map stale by design.** That is the
intended behaviour: the map is rebuilt after an edit, not defended during one.

## The rule that matters

**No agent may alter a final to make it easier to map.** Withheld and deliberately unplaced
speakers stay withheld in the text (TR-19, TR-20, ED-5) — the labels live outside the prose
precisely so the prose does not have to carry them. If a line is genuinely unattributable from
the text, that is the correct answer to record, not a defect in the final to repair.

## Procedure

1. Confirm the user asked for this chapter, and that they are done editing it.
2. Build the map for the final; the tool computes and stores the SHA itself.
3. Validate it — the tool re-derives the paragraph list the data layer will see (first non-empty
   H1 removed) and refuses a map whose length or pin disagrees.
4. Report: chapter, labelled paragraphs n/n, any paragraph left deliberately unattributed and
   the reason. Do not quote the prose.

A stale map (pin mismatch) is rebuilt, not patched.
