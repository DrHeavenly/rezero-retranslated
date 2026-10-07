# Dialogue Assist speaker maps

These files are presentation metadata. They do not modify, annotate, or replace
the chapter Markdown.

Each JSON file is tied to the full SHA-256 of one published final and supplies
one bare speaker label for each standalone dialogue paragraph in document order.
Use `???` only when the story deliberately withholds the speaker's identity—not
when the mapper is uncertain. A changed final makes its map stale by design.

**`???` self-audit (before validating):** re-check every `???` you assigned, one
by one, against this test: is the speaker unplaceable *by design of the story at
that point* (an unseen or not-yet-identified voice the reader cannot place), or
merely unresolved by you? If the speaker can be worked out from scene context,
register, address forms, or the raw's particles, label them — an untagged line
is not a withheld line. Do this audit in the same pass as the mapping; the
orchestrator will not send the map back for a second trip. Include the final
`???` count in your report so an unusually high count is visible.

```sh
python3 dialogue_speaker_map.py packet final_chapters/arc_6/arc06_ch001_final.md
python3 dialogue_speaker_map.py validate final_chapters/arc_6/arc06_ch001_final.md
python3 dialogue_speaker_map.py validate
```
