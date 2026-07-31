Fidelity-review artifacts.

- `ledger.tsv` — the gate record: one row per reviewed final, holding its content hash at review time. A final that changes after review reverts to unreviewed automatically.
- `notes/<section>/` — one note file per reviewed final, filed by section: `notes/arc_6/arc06_ch074.md` for a chapter, `notes/if/if_gluttony.md` for an IF route. The `_final` suffix is dropped from the basename.

Both are written by `review_status.py` and the review-batch skill — never hand-edited.
