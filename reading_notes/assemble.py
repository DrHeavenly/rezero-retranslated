#!/usr/bin/env python3
"""Assemble reading_notes/arc_NN.md from _segments/arc_NN_sNN.md, in order.

The orchestrator never reads segment contents — assembly is concatenation with an
arc-title header. Also reports which spans in SPANS.json are still missing, which is
the resume signal (a span whose segment file is absent has not been read).

    python3 reading_notes/assemble.py status          # what's missing, all arcs
    python3 reading_notes/assemble.py arc_04          # assemble one arc
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SPANS = json.loads((ROOT / "SPANS.json").read_text())

# Arc numbers only. The raws carry per-chapter subtitles but no arc titles, and
# READING_ORDER.md has none either — earlier versions of this file used invented
# Japanese arc names. Do not reintroduce them; if a real one is ever sourced, cite it.
TITLES = {}


def arcs():
    seen = []
    for key in SPANS:
        arc = key.rsplit("_s", 1)[0]
        if arc not in seen:
            seen.append(arc)
    return seen


def span_keys(arc):
    keys = [k for k in SPANS if k.startswith(arc + "_s")]
    return sorted(keys, key=lambda k: int(re.search(r"_s(\d+)$", k).group(1)))


def missing(arc):
    return [k for k in span_keys(arc) if not (ROOT / "_segments" / f"{k}.md").exists()]


def status():
    for arc in arcs():
        keys = span_keys(arc)
        gone = missing(arc)
        done = len(keys) - len(gone)
        mark = "OK " if not gone else "-- "
        print(f"{mark}{arc}: {done}/{len(keys)} segments" + (f"  missing: {' '.join(gone)}" if gone else ""))


def assemble(arc):
    gone = missing(arc)
    if gone:
        sys.exit(f"refusing to assemble {arc}: {len(gone)} segment(s) missing: {' '.join(gone)}")
    out = [f"# {TITLES.get(arc, arc)} — detailed reading notes\n"]
    for key in span_keys(arc):
        out.append((ROOT / "_segments" / f"{key}.md").read_text().rstrip() + "\n")
    dest = ROOT / f"{arc}.md"
    dest.write_text("\n".join(out))
    print(f"wrote {dest.relative_to(ROOT.parent)} — {len(span_keys(arc))} segments, "
          f"{len(dest.read_text().splitlines())} lines")


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else "status"
    status() if arg == "status" else assemble(arg)
