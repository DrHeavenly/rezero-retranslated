#!/usr/bin/env python3
"""tools/segment.py — the plan.md splitter (decisions D1/D2/D4).

Cut a raw chapter into ~target-JP-char segments **without ever splitting a paragraph, a
divider row, or a dialogue line**. Boundaries land on the blank lines between blocks, so
concatenating the segments reproduces the raw body exactly — the lossless invariant the
regression tests pin (`tools/test_instruments.py::test_segment_corpus_is_lossless`).

Design, straight off plan.md §4:

  * **unit** = a blank-line-separated block: a narration paragraph, one dialogue line, or a
    lone divider row. The raw is one unit per line, but nothing here assumes that.
  * **snap outward** (D2): accumulate whole units until the running JP-char count reaches
    `--target`, then cut *after* that unit. A segment is therefore always >= target — never a
    paragraph short — and a single over-long paragraph becomes one over-long segment rather
    than a split one.
  * `--scene-slack N` (D2, scene preference on ties): if a divider row lands within N JP
    chars past the target, cut at the divider instead, so scene breaks beat arbitrary ones.
    Default 0 = pure paragraph snapping.
  * `--min`: a trailing segment shorter than this is merged into the previous one, so the
    pipeline never spends a worker on a 40-char orphan.
  * Segments never span parts. A multi-part IF keeps each file's line ranges separate.

Run:
  python3 tools/segment.py <raw> [<raw> ...] [--target 1500] [--min 500] [--scene-slack 0]
  python3 tools/segment.py <raw> --json
  python3 tools/segment.py <raw> --emit reviews/work/translation_segments/<section>/<id>
  python3 tools/segment.py --check <layout.json>

An instrument: it reads and prints. With `--emit` it writes slices *only* inside the
directory you name, plus that directory's `layout.json`.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent  # repo root; the instruments live in tools/
sys.path.insert(0, str(HERE))

from jptext import is_divider, jp_count  # noqa: E402  (same directory)

TARGET_DEFAULT = 1500
MIN_DEFAULT = 500
SCENE_SLACK_DEFAULT = 0
# Corpus-wide, a bare size cut leaves 60.5% of seams with a short line (<40 JP) opening the
# next segment — almost always a reply split from the line it answers. reply-window 40 removes
# 100% of those seams for a ~1.5% median size change (median 1521→1545) and *fewer* segments
# (4913→4810 across 783 raws), so it is on by default. scene-slack buys nothing measurable
# (0% of seams are scene-aligned at any slack ≤300) and stays off.
REPLY_WINDOW_DEFAULT = 40


def blocks(lines: list[str]) -> list[dict]:
    """Blank-line-separated units of the body (title on line 1 is skipped).

    Returns dicts with 1-based file line numbers inclusive, so a segment's `start_line` /
    `end_line` are the same coordinates `tools/chapter_packet.py` prints.
    """
    out: list[dict] = []
    i, n = 1, len(lines)
    while i < n:
        if lines[i].strip():
            start = i
            while i < n and lines[i].strip():
                i += 1
            end = i - 1
            text = "\n".join(lines[start:end + 1])
            out.append({
                "start": start + 1,          # 1-based file line
                "end": end + 1,
                "jp": jp_count(text),
                # A divider is its own single-line unit (chapter_packet classifies the same way).
                "divider": start == end and is_divider(lines[start]),
            })
        else:
            i += 1
    return out


def split(lines: list[str], target: int = TARGET_DEFAULT, min_chars: int = MIN_DEFAULT,
          scene_slack: int = SCENE_SLACK_DEFAULT, isolate_oversize: bool = False,
          reply_window: int = REPLY_WINDOW_DEFAULT) -> list[dict]:
    """Segment one part's `lines` (index 0 = title). Empty when the body is empty.

    `isolate_oversize` handles the corpus's rare wall paragraphs (>1500 JP chars in one
    block): rather than let the block inflate the segment before it, cut *before* the wall so
    it becomes its own worker. Only two paragraphs in the whole corpus are this big, so this
    is off by default and D2's outward snap stands.

    `reply_window` (A2, "natural stop") closes a seam that a purely size-driven cut opens: when
    the unit just past the cut is a short line (< this many JP chars), it is almost always the
    reply to the line before it — `「メィリィちゃん」` / `「――ぁ、ごめんなさあい」` at
    arc07_ch001 L89–93 — and splitting a call from its answer hands the next worker a dangling
    fragment. With this on, the cut extends past the short unit so the pair stays together.
    Defaults to `REPLY_WINDOW_DEFAULT` (40): corpus-wide that clears 100% of the 60.5% of seams
    a pure cut exposes, at ~1.5% size cost. Pass 0 for pure D2.
    """
    units = blocks(lines)
    if not units:
        return []

    cum: list[int] = []
    run = 0
    for u in units:
        run += u["jp"]
        cum.append(run)

    last = len(units) - 1
    cuts: list[int] = []                 # segment ends *after* unit index i
    i = 0
    while i < last:
        base = cum[i - 1] if i > 0 else 0
        j = i
        while j < last and (cum[j] - base) < target:
            j += 1
        if j >= last:                    # the remainder is the tail segment
            break
        if isolate_oversize and j > i and units[j]["jp"] >= target:
            # The unit that crossed the target is itself a full segment: start it fresh
            # instead of hanging the preceding units off it.
            cuts.append(j - 1)
            i = j
            continue
        if scene_slack > 0:
            k = j
            while k <= last and (cum[k] - base) <= target + scene_slack:
                if units[k]["divider"]:
                    j = k
                    break
                k += 1
        if reply_window > 0:
            while j + 1 < last and units[j + 1]["jp"] < reply_window:
                j += 1
        cuts.append(j)
        i = j + 1

    # Merge an under-min trailing segment into its predecessor (never a 40-char orphan).
    while cuts:
        if (cum[last] - cum[cuts[-1]]) < min_chars:
            cuts.pop()
        else:
            break

    bounds = [-1] + cuts + [last]
    segments: list[dict] = []
    for idx in range(len(bounds) - 1):
        a, b = bounds[idx] + 1, bounds[idx + 1]
        window = units[a:b + 1]
        segments.append({
            "index": idx + 1,
            "start_line": 2 if idx == 0 else units[a]["start"],
            "end_line": units[b]["end"],
            "jp_chars": sum(u["jp"] for u in window),
            "blocks": len(window),
            "divider": any(u["divider"] for u in window),
        })
    # Extend each segment's end up to the line before the next one starts, so blank lines
    # between segments belong to the earlier segment and coverage is contiguous.
    for k in range(len(segments) - 1):
        segments[k]["end_line"] = segments[k + 1]["start_line"] - 1
    segments[-1]["end_line"] = len(lines)
    return segments


def segment_file(path: str, target: int = TARGET_DEFAULT, min_chars: int = MIN_DEFAULT,
                 scene_slack: int = SCENE_SLACK_DEFAULT,
                 isolate_oversize: bool = False,
                 reply_window: int = REPLY_WINDOW_DEFAULT) -> list[dict]:
    """Segment a single raw file. Plain helper for tests and callers."""
    lines = Path(path).read_text(encoding="utf-8").split("\n")
    segs = split(lines, target, min_chars, scene_slack, isolate_oversize, reply_window)
    for s in segs:
        s["part"] = os.path.basename(path)
    return segs


def verify(path: str, segments: list[dict]) -> list[str]:
    """Structural invariants: contiguous, lossless, never splitting a unit. [] = clean."""
    lines = Path(path).read_text(encoding="utf-8").split("\n")
    problems: list[str] = []
    if not segments:
        if any(ln.strip() for ln in lines[1:]):
            problems.append("empty segmentation for a non-empty body")
        return problems

    expect = 2
    for s in segments:
        if s["start_line"] != expect:
            problems.append(f"segment {s['index']}: start {s['start_line']} != expected "
                            f"{expect} (gap or overlap)")
        if s["end_line"] < s["start_line"] - 1:
            problems.append(f"segment {s['index']}: end before start")
        expect = s["end_line"] + 1
    if expect - 1 != len(lines):
        problems.append(f"coverage ends at {expect - 1} but the file has {len(lines)} lines")

    starts = [s["start_line"] for s in segments[1:]]
    for u in blocks(lines):
        for st in starts:
            if u["start"] < st <= u["end"]:
                problems.append(f"a segment starts mid-unit at line {st} "
                                f"(unit {u['start']}-{u['end']})")
    return problems


def render_human(parts: list[tuple[str, list[dict]]], target: int) -> None:
    total = 0
    for path, segs in parts:
        body = sum(s["jp_chars"] for s in segs)
        total += body
        print(f"# {os.path.relpath(path, ROOT)}")
        print(f"- body {body:,} JP chars -> {len(segs)} segment(s), target {target:,}")
        print(f"  {'seg':>4}  {'lines':>13}  {'JP':>6}  {'delta':>6}  div  blocks")
        for s in segs:
            delta = s["jp_chars"] - target
            print(f"  s{s['index']:02d}  {s['start_line']:>5}-{s['end_line']:<7} "
                  f"{s['jp_chars']:>6}  {delta:>+6}  "
                  f"{'yes' if s['divider'] else ' - '}  {s['blocks']:>6}")
        print()
    print(f"# total {total:,} JP chars")


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("raws", nargs="*", help="raw file(s) to segment")
    ap.add_argument("--target", type=int, default=TARGET_DEFAULT)
    ap.add_argument("--min", dest="min_chars", type=int, default=MIN_DEFAULT)
    ap.add_argument("--scene-slack", type=int, default=SCENE_SLACK_DEFAULT)
    ap.add_argument("--isolate-oversize", action="store_true",
                    help="cut before a paragraph that is itself >= target, so a wall paragraph "
                         "becomes its own segment instead of inflating the one before it")
    ap.add_argument("--reply-window", type=int, default=REPLY_WINDOW_DEFAULT, metavar="JP",
                    help="don't end a segment right before a line shorter than JP chars "
                         "(default 40: clears 60.5%% of seam reply-hazards; 0 = pure D2)")
    ap.add_argument("--json", action="store_true", help="machine-readable layout")
    ap.add_argument("--emit", metavar="DIR", help="write sNN.md slices + layout.json into DIR")
    ap.add_argument("--check", metavar="LAYOUT", help="verify a layout.json is lossless")
    args = ap.parse_args(argv)

    if args.check:
        layout = json.loads(Path(args.check).read_text(encoding="utf-8"))
        bad = 0
        for part in layout["parts"]:
            for p in verify(part["raw"], part["segments"]):
                print(f"FAIL {part['raw']}: {p}")
                bad += 1
        print("OK - layout is lossless" if not bad else f"FAILED: {bad} problem(s)")
        return 0 if not bad else 1

    if not args.raws:
        ap.print_help()
        return 2

    paths = [p for p in args.raws if os.path.exists(p)]
    for p in args.raws:
        if not os.path.exists(p):
            print(f"missing: {p}", file=sys.stderr)
    if not paths:
        return 1

    parts = [(p, segment_file(p, args.target, args.min_chars, args.scene_slack,
                             args.isolate_oversize, args.reply_window)) for p in paths]

    if args.emit:
        outdir = Path(args.emit)
        outdir.mkdir(parents=True, exist_ok=True)
        for path, segs in parts:
            lines = Path(path).read_text(encoding="utf-8").split("\n")
            for s in segs:
                body = "\n".join(lines[s["start_line"] - 1:s["end_line"]])
                (outdir / f"s{s['index']:02d}.md").write_text(body, encoding="utf-8")
        layout = {
            "target": args.target,
            "min": args.min_chars,
            "scene_slack": args.scene_slack,
            "isolate_oversize": args.isolate_oversize,
            "reply_window": args.reply_window,
            "parts": [{"raw": str(p), "segments": segs} for p, segs in parts],
        }
        (outdir / "layout.json").write_text(json.dumps(layout, ensure_ascii=False, indent=2),
                                            encoding="utf-8")
        print(f"wrote {sum(len(s) for _, s in parts)} slice(s) + layout.json to {outdir}")

    if args.json:
        flat = [{**s, "part": os.path.basename(p)} for p, segs in parts for s in segs]
        print(json.dumps({
            "target": args.target,
            "segments": flat,
            "total_jp": sum(s["jp_chars"] for s in flat),
        }, ensure_ascii=False, indent=2))
        return 0

    render_human(parts, args.target)
    for path, segs in parts:
        for p in verify(path, segs):
            print(f"FAIL {path}: {p}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

