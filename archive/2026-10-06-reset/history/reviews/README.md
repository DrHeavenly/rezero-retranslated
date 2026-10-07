Fidelity-review artifacts.

- `ledger.tsv` — the revision-gate record: one row per reviewed final, holding its content hash at review time. A final that changes after review reverts to unreviewed automatically.
- `notes/<section>/` — one note file per reviewed final, filed by section: `notes/arc_6/arc06_ch074.md` for a chapter, `notes/if/if_gluttony.md` for an IF route. The `_final` suffix is dropped from the basename.
- `notes/<section>/_queries/` — query files only for agent English-editing passes explicitly requested by the user.

Gate state is written by `review_status.py`; notes and optional query files are written by the
corresponding agents. Do not hand-edit the ledger.
