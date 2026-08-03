# Dialogue Assist speaker maps

These files are presentation metadata. They do not modify, annotate, or replace
the chapter Markdown.

Each JSON file is tied to the full SHA-256 of one published final and supplies
one bare speaker label for each standalone dialogue paragraph in document order.
Use `???` only when the story deliberately withholds the speaker's identity—not
when the mapper is uncertain. A changed final makes its map stale by design.

```sh
python3 dialogue_speaker_map.py packet final_chapters/arc_6/arc06_ch001_final.md
python3 dialogue_speaker_map.py validate final_chapters/arc_6/arc06_ch001_final.md
python3 dialogue_speaker_map.py validate
```
