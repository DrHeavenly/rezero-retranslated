---
name: dialogue-map
description: Build or rebuild the presentation-layer Dialogue Attribution speaker maps in dialogue_speakers/ for a finished chapter, via tools/dialogue_speaker_map.py. Use ONLY when the user explicitly asks ("build the speaker map", "run Dialogue Attribution", "the map is stale"). Never as part of producing, gating or finishing a translation.
---

# Dialogue Attribution speaker maps

**Not a pipeline stage.** Speaker maps are presentation metadata added *after* the user has
finished editing a final, on explicit request — never by a translator, and never as part of
producing or gating a final.

```
python3 tools/dialogue_speaker_map.py --help
```

## What a map is

One label for every standalone dialogue paragraph (a paragraph that opens with a quotation
mark). With Dialogue Attribution on, the reader shows `Label: “…”`. The map never alters the chapter
Markdown.

Each label is pinned to its own paragraph by a key derived from that paragraph's text. An edit
to a final drops only the labels of the paragraphs it changed; the rest keep working. `validate`
reports those as stale and unlabelled lines, and they are relabelled, not patched by hand.

Known limitation: labels attach only to paragraphs that start with a quote. Mid-paragraph
dialogue and paragraphs with two speakers get no label.

## Labelling rules

1. **Label with the name the narration uses at that point in the story.** If the narration calls
   a character by an alias, a false name or a description ("the boy", "the masked man"), use that
   name, not the identity revealed later. Labels never spoil what the text has not yet revealed.
2. **`???` where the original withholds the speaker.** If the text deliberately leaves a voice
   unplaced, the label is `???`, even if the speaker is obvious from later chapters.
3. **Use the glossary spelling** (`GLOSSARY.md`, `glossary/`) and the shortest unambiguous form the
   narration uses (`Subaru`, not `Natsuki Subaru`), consistently within a chapter.
4. **Several voices at once** (a crowd, a chorus, two characters in unison) get a plain group
   label as the narration frames it, such as `Soldiers` or `Both`.
5. **No agent may alter a final to make it easier to map.** Withheld and deliberately unplaced
   speakers stay withheld in the text — the labels live outside the prose precisely so the prose
   does not have to carry them. If a line is genuinely unattributable from the text, `???` is the
   correct answer, not a defect in the final to repair.

6. **`Narration` for a paragraph that is not dialogue** but opens with a quoted word (*“Pouting” was a
   word used for a sulking child*). `write` stores it as null and the site shows no label.

## Procedure

1. Build maps only for the chapters the user named. Treat the request as confirmation that editing
   is finished; a later edit drops only the labels of the paragraphs it changes.
2. `packet <final>` prints each dialogue paragraph (D0001…) with the lines around it.
3. Write a JSON array with one label per D-number, in order, to a scratch file.
4. `write <final> <labels.json>` builds the keyed map in `dialogue_speakers/`.
5. `validate <final>` confirms every dialogue paragraph has a label and none are stale.
6. Report: chapter, labelled paragraphs n/n, how many are `???` and why. Do not quote the prose.
