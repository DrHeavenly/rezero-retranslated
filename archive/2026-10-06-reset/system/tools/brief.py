#!/usr/bin/env python3
"""tools/brief.py — build the mechanical half of a segment brief (D5/D10/D11).

    python3 tools/brief.py <raw> [--target 1500] [--min 500] [--scene-slack 0] [--reply-window 40]

D10 says the briefer emits a full narrative brief "with packet/contract numbers verbatim" and
D11 says the briefer *pins* terms and voices. Everything a machine can settle — the segment
layout and its seam risk, the live terms, the counted runs and their sites, the 『』 sites, the
elisions, the name first-supply lines — is generated here so no briefer re-derives it by eye.

What this tool does NOT produce is the part only a reader can write: **story so far**, **cast
and voice**, and the **English pin for each run**. Those are emitted as empty, marked sections.
Brief v2's two load-bearing additions — the attribution imperative and one English rendering
pinned per repeated run — are printed as standing instructions; the probe showed that without
them repetition identity collapses to 1/27.

Reads only; writes nothing.
"""

from __future__ import annotations

import argparse
import os
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent  # repo root; the instruments live in tools/
sys.path.insert(0, str(HERE))

import chapter_packet as cp                                          # noqa: E402
import contract                                                      # noqa: E402
import segment                                                       # noqa: E402

REPLY_RISK_JP = 40          # a next-unit shorter than this is probably a reply, not a fresh beat


def seam_notes(lines: list[str], segs: list[dict]) -> list[str]:
    """Classify each internal boundary: scene-aligned vs mid-scene, and reply risk."""
    units = segment.blocks(lines)
    by_start = {u["start"]: u for u in units}
    notes: list[str] = []
    for i, s in enumerate(segs[:-1]):
        nxt = segs[i + 1]
        unit = by_start.get(nxt["start_line"])
        last_unit = by_start.get(s["end_line"])
        scene = bool(last_unit and last_unit["divider"])
        reply = bool(unit and unit["jp"] < REPLY_RISK_JP)
        tags = ["scene-aligned" if scene else "MID-SCENE"]
        if reply:
            tags.append(f"NEXT UNIT SHORT ({unit['jp']} JP — likely a reply; keep it with its trigger)")
        notes.append(f"  seam {i + 1}/{len(segs) - 1} at L{nxt['start_line']}: " + "; ".join(tags))
    return notes


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("raw")
    ap.add_argument("--target", type=int, default=segment.TARGET_DEFAULT)
    ap.add_argument("--min", dest="min_chars", type=int, default=segment.MIN_DEFAULT)
    ap.add_argument("--scene-slack", type=int, default=segment.SCENE_SLACK_DEFAULT)
    ap.add_argument("--reply-window", type=int, default=segment.REPLY_WINDOW_DEFAULT)
    args = ap.parse_args(argv)

    raw_text = Path(args.raw).read_text(encoding="utf-8")
    lines = raw_text.split("\n")
    body = [ln for ln in lines[1:] if ln.strip()]
    c = contract.build(raw_text)
    segs = segment.segment_file(args.raw, args.target, args.min_chars, args.scene_slack,
                                False, args.reply_window)

    print(f"# Brief skeleton — {os.path.basename(args.raw)}")
    print(f"\nRaw: `{os.path.relpath(args.raw, ROOT)}` "
          f"({segment.jp_count(chr(10).join(lines[1:])):,} JP chars, {len(body)} paragraphs, "
          f"{sum(1 for ln in lines if segment.is_divider(ln))} divider(s)).")
    print(f"Segments: target {args.target}, min {args.min_chars}, scene-slack {args.scene_slack}, "
          f"reply-window {args.reply_window}.")

    print("\n## Segment layout and seam risk")
    print("| seg | lines | JP | div |")
    print("| --- | --- | --- | --- |")
    for s in segs:
        print(f"| s{s['index']:02d} | {s['start_line']}–{s['end_line']} | {s['jp_chars']} "
              f"| {'yes' if s['divider'] else '—'} |")
    for note in seam_notes(lines, segs):
        print(note)

    print("\n## STANDING OBLIGATIONS (from the probe — both are mandatory)")
    print("**1 — Attribution.** Wherever the English reader would lose who speaks or acts, "
          "supply the *minimal* subject or attribution that restores what the Japanese reader "
          "had. Aim for the raw's own anchoring rate; a name, not a tic.")
    print("**2 — Repetition identity (TR-5).** Render each run below **identically at every "
          "site**; inflect grammar freely, never swap a synonym. Fill the English pin column "
          "before dispatching.")

    print("\n## AUTHOR — story so far (generic; no spoilers past this chapter)")
    print("_<briefer writes: what the story has established, what it is saving>_")
    print("\n## AUTHOR — cast and voice in this chapter")
    print("_<briefer writes per speaker: register, tics, relationship; and who must stay "
          "unnamed/withheld>_")

    print("\n## Counted runs — pin one English rendering per row (TR-5)")
    print("| raw | × | sites (¶) | English pin (FILL) |")
    print("| --- | --- | --- | --- |")
    for r in c["counted_runs"]:
        print(f"| {r['token']} | {r['n']} | {', '.join(map(str, r['lines']))} | |")

    if c["mimetic_variants"]:
        print("\n## Mimetic near-variants — distinct English per token (TR-9)")
        for m in c["mimetic_variants"]:
            print(f"- `{'` vs `'.join(m['tokens'])}` at {m['lines']}")

    if c["corner_quotes"]:
        print("\n## 『』 sites — branch is the translator's; a third treatment is forbidden (TR-10)")
        for q in c["corner_quotes"]:
            print(f"- L{q['line']} `{q['token']}` → {q['branch']} suggested")

    if c["elisions"]:
        print("\n## Broken-off clauses — end suspended, do not supply the verb")
        for e in c["elisions"]:
            print(f"- L{e.get('line')} breaks after `{e.get('break_after', '?')}`")

    if c["second_person"]:
        print("\n## Direct address — do not delete")
        for s in c["second_person"]:
            print(f"- L{s['line']} `{s['token']}`×{s['n']}")

    if c["flat_questions"]:
        print("\n## Flat-stopped questions — keep the flat stop")
        for q in c["flat_questions"]:
            print(f"- L{q.get('line')} `{q.get('token', '?')}`")

    print("\n## Name first-supply — no name before its line, in prose or attribution (TR-6)")
    for w in c["withheld_names"]:
        print(f"- {w['en']} first supplied at L{w['first_supplied_line']}")

    if c["idiom_rows"]:
        print("\n## Dead idioms live here — render the sense, not the picture (TR-12a)")
        for r in c["idiom_rows"]:
            print(f"- `{r['jp']}` {r['lines']} → {r['approved']}")
    if c["false_friend_rows"]:
        print("\n## False friends live here")
        for r in c["false_friend_rows"]:
            print(f"- `{r['jp']}` {r['lines']} → {r['approved']}")

    print("\n## Glossary/KB terms live in this raw")
    live = [t for t in cp.glossary_jp_terms() if t in raw_text]
    print("- " + (" · ".join(live[:60]) if live else "none matched"))
    if len(live) > 60:
        print(f"- … {len(live) - 60} more")

    print("\n## Katakana proper-noun candidates (≥2 occurrences or ≥5 chars)")
    kat: dict[str, int] = {}
    for ln in body:
        for m in cp.KATAKANA_TOKEN.finditer(ln):
            kat[m.group(0)] = kat.get(m.group(0), 0) + 1
    cand = [t for t, n in kat.items() if n >= 2 or len(t) >= 5]
    print("- " + (" · ".join(cand[:50]) if cand else "none"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
