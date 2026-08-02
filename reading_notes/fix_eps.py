#!/usr/bin/env python3
"""Normalize the Ep range in each segment's header line against READING_ORDER.md.

Reader agents infer Ep numbers by counting forward from the previous arc, which is
right only when the run is unbroken — it is not (IF routes are interleaved into the
publication numbering). `raws_jp/READING_ORDER.md` is authoritative; this rewrites the
`(Ep A–B` fragment of each `#` header to match, and reports headers that carried no Ep
range at all.

    python3 reading_notes/fix_eps.py          # report only
    python3 reading_notes/fix_eps.py --write
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parent

EP_OF = {}
for line in (REPO / "raws_jp" / "READING_ORDER.md").read_text().splitlines():
    m = re.match(r"\|\s*(\d+)\s*\|\s*\w+\s*\|\s*`([^`]+)`", line)
    if m:
        EP_OF[m.group(2)] = int(m.group(1))

SPANS = json.loads((ROOT / "SPANS.json").read_text())
write = "--write" in sys.argv

for key, files in SPANS.items():
    path = ROOT / "_segments" / f"{key}.md"
    if not path.exists():
        continue
    lo, hi = files["ep_range"]
    want = f"Ep {lo}–{hi}"
    text = path.read_text()
    head, sep, rest = text.partition("\n")
    if "Ep " not in head:
        print(f"{key}: header has no Ep range — left alone\n    {head}")
        continue
    fixed = re.sub(r"Ep\s*~?\d+\s*[–\-—]\s*~?\d+", want, head, count=1)
    if fixed == head:
        print(f"{key}: already {want}")
        continue
    print(f"{key}: -> {want}")
    if write:
        path.write_text(fixed + sep + rest)

if not write:
    print("\n(report only; pass --write to apply)")
