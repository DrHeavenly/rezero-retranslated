#!/usr/bin/env python3
"""tools/backtrans_diff.py — align a blind back-translation against the raw and rank the divergence.

    python3 tools/backtrans_diff.py <raw> <back_translation> [--top 40] [--json]

HOW THE PASS WORKS
------------------
1. A fresh agent receives **only the finished English** — never the raw, never the contract,
   never the translator's notes — and renders it back into Japanese, paragraph for paragraph.
2. This script aligns that output against the original raw line by line and scores how far
   each paragraph drifted.
3. The worst-scoring paragraphs go to the bilingual reviser as coordinates.

WHY IT IS HERE
--------------
Everything else in this pipeline checks whether *rules* were followed. `structure_gate` counts
paragraphs, `prose_gate` scores closed device lists, `tools/contract.py` checks obligations read off
the raw. None of them can see whether a sentence **means** what the Japanese meant.

The 2026-08-13 audit's clearest example: `それで死んではいません` rendered "It did not kill
them." Structure exact, no device breached, no idiom revived, no contract clause touched — and
the assertion changed hands, from the two people being alive to a claim about the shadow. No
closed list will ever contain that. A back-translation of that English returns a sentence about
the shadow, and the divergence is visible without anyone having to be clever.

WHAT IT IS NOT
--------------
Noisy by construction: legitimate paraphrase scores as drift, so a high score is a place to
look, never a verdict. It also launders some errors — a fluent back-translation of subtly wrong
English can read plausibly. It is a coordinate generator for the reviser, and it is the only
instrument in the project that addresses meaning at all.

Anything the reviser confirms from it is a finding; anything they clear costs one look.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent  # repo root; the instruments live in tools/

JP_CHAR = re.compile(r"[぀-ヿ㐀-䶿一-鿿]")
CONTENT = re.compile(r"[㐀-䶿一-鿿ァ-ヴ]")          # kanji + katakana: the meaning-bearing set


def body(text: str) -> list[str]:
    lines = [ln for ln in text.splitlines() if ln.strip()]
    if lines and lines[0].startswith(("第", "# ")):
        lines = lines[1:]
    return lines


def content_set(line: str) -> set[str]:
    """Content bigrams: kanji/katakana runs, split into overlapping pairs.

    Bigrams rather than whole words because there is no tokenizer here and none is needed —
    a paragraph that kept its meaning keeps most of its content characters in the same
    adjacencies, whatever the surface phrasing did.
    """
    runs = re.findall(r"[㐀-䶿一-鿿ァ-ヴー]{1,}", line)
    grams = set()
    for r in runs:
        if len(r) == 1:
            grams.add(r)
        for i in range(len(r) - 1):
            grams.add(r[i:i + 2])
    return grams


def score(a: str, b: str) -> float:
    """Jaccard overlap of content bigrams. 1.0 = same content, 0.0 = nothing shared."""
    sa, sb = content_set(a), content_set(b)
    if not sa and not sb:
        return 1.0
    if not sa or not sb:
        return 0.0
    return len(sa & sb) / len(sa | sb)


def analyse(raw_text: str, back_text: str) -> dict:
    raw, back = body(raw_text), body(back_text)
    aligned = len(raw) == len(back)
    rows = []
    if aligned:
        for i, (r, b) in enumerate(zip(raw, back), 1):
            rows.append({"line": i, "score": round(score(r, b), 3), "raw": r, "back": b})
    return {
        "aligned": aligned,
        "raw_paragraphs": len(raw),
        "back_paragraphs": len(back),
        "rows": sorted(rows, key=lambda d: d["score"]),
        "median": round(sorted(r["score"] for r in rows)[len(rows) // 2], 3) if rows else None,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("raw", type=Path)
    ap.add_argument("back", type=Path, help="the blind back-translation, one paragraph per "
                                            "line, aligned 1:1 with the raw")
    ap.add_argument("--top", type=int, default=40, help="how many worst paragraphs to print")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    raw = args.raw if args.raw.is_absolute() else ROOT / args.raw
    back = args.back if args.back.is_absolute() else ROOT / args.back
    r = analyse(raw.read_text(encoding="utf-8"), back.read_text(encoding="utf-8"))

    if args.json:
        print(json.dumps(r, ensure_ascii=False, indent=2))
        return 0

    if not r["aligned"]:
        print(f"NOT ALIGNED: raw has {r['raw_paragraphs']} paragraphs, back-translation has "
              f"{r['back_paragraphs']}.\nThe back-translation must be paragraph-for-paragraph "
              f"or the coordinates are meaningless. Re-run the pass with that constraint "
              f"stated.")
        return 1

    print(f"# back-translation divergence — {r['raw_paragraphs']} paragraphs, "
          f"median overlap {r['median']}")
    print("\nLowest-overlap paragraphs. A low score is a PLACE TO LOOK, not a defect:")
    print("paraphrase scores as drift, and short paragraphs score noisily.\n")
    for row in r["rows"][:args.top]:
        print(f"  L{row['line']:<4} {row['score']:.3f}")
        print(f"        raw : {row['raw'][:100]}")
        print(f"        back: {row['back'][:100]}")
    print(f"\nHand these to the bilingual reviser as coordinates. Confirmed divergence is an "
          f"RV-1 finding;\ncleared divergence costs one look and is logged as declined.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
