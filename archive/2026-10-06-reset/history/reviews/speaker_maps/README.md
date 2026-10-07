# reviews/speaker_maps/ — the translator's speaker map (a gating artifact)

One file per final: `arc_N/<final stem>.json`

```json
{"final": "final_chapters/arc_7/arc07_ch017_final.md", "speakers": ["Emilia", "Ram", "???"]}
```

One bare label per dialogue paragraph, in document order, counting **every** paragraph that
opens with a quotation mark — wordless beats included. `???` only where the story deliberately
withholds the speaker (TR-20), never where you are merely unsure.

**Written by the translator** at TRANSLATING.md self-check step 6, **re-derived line by line by
the reviser** under RV-3.

## Why this is not `dialogue_speakers/`

`dialogue_speakers/` is Dialogue Assist presentation metadata: built after the user has
finished editing, on explicit request, and pinned to the final's SHA-256 so any later prose
change makes it stale by design. It therefore does not exist for a chapter being drafted, and
goes stale the moment a repair dispatch edits one.

`prose_gate.py` scores every closed device list through the speaker map. With no map it scores
**none of them** — on `arc07_ch001` that is 12 of 16 hard failures silently gone, while the
report still prints and the gate still exits non-zero, so it looks like it ran. The gate now
reads this directory first, falls back to `dialogue_speakers/` only for the chapters that
predate this rule, refuses a map whose pinned SHA no longer matches, and fails on the absence
itself.

**This does not license bending prose to be mappable.** AGENTS.md forbids altering a final to
make it easier to map, and a speaker the story withholds stays withheld.
