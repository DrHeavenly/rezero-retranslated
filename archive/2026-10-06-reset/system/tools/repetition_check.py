#!/usr/bin/env python3
"""tools/repetition_check.py — measure TR-5 repetition identity across a chapter's seams.

    python3 tools/repetition_check.py <raw> <final> [--only TOKEN ...] [--min-words 2]

WHY THIS EXISTS
---------------
TR-5 makes a deliberately repeated Japanese phrase reproduce identically at every site — the
repetition *is* the device (contract.md's own example: 邪悪な臭い at ch001 L793/797 shipped as
two different English phrases). Nothing in the pipeline checks it: `contract.py --check` reports
runs but never fails them, because a recurring Japanese verb may legitimately vary. Under
segmentation this is the obligation most likely to break, because the two sites can fall in
different segments written by workers who never see each other.

WHAT IT DOES
------------
`structure_gate` guarantees a gated final is paragraph-for-paragraph aligned with its raw, so
paragraph index N in Japanese is paragraph index N in English. For each counted run, this tool
takes the English paragraphs at the run's sites and reports the longest word sequence common to
all of them. A run whose sites share nothing is a coordinate that the repetition may have been
broken — never a verdict, since the run may be an ordinary verb that correctly varied.

Prints a TSV table and a summary score. Reads only.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent  # repo root; the instruments live in tools/
sys.path.insert(0, str(HERE))

import contract                                                      # noqa: E402
import prose_gate as pg                                              # noqa: E402

WORD = re.compile(r"[A-Za-z0-9][A-Za-z0-9’'\-]*")


def words(text: str) -> list[str]:
    return [w.lower().replace("’", "'") for w in WORD.findall(text)]


def ngrams(seq: list[str], n: int) -> set[str]:
    return {" ".join(seq[i:i + n]) for i in range(len(seq) - n + 1)}


def longest_common_phrase(texts: list[str], max_n: int = 14) -> str | None:
    """Longest word sequence present in every text (>= 2 words), else None."""
    seqs = [words(t) for t in texts]
    if any(not s for s in seqs):
        return None
    for n in range(min(min(len(s) for s in seqs), max_n), 1, -1):
        common = set.intersection(*[ngrams(s, n) for s in seqs])
        if common:
            return max(common, key=len)
    return None


def phrase_in(text: str, phrase: str) -> bool:
    """True if `phrase`'s word sequence occurs in `text` (punctuation-insensitive)."""
    tw, pw = words(text), words(phrase)
    if not pw:
        return False
    return any(tw[i:i + len(pw)] == pw for i in range(len(tw) - len(pw) + 1))


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("raw")
    ap.add_argument("final")
    ap.add_argument("--only", nargs="*", default=None,
                    help="restrict to these raw run tokens (space-separated)")
    ap.add_argument("--min-words", type=int, default=2,
                    help="a shared phrase this long counts as identity (default 2)")
    ap.add_argument("--pin", action="append", default=[], metavar="TOKEN=PHRASE",
                    help="a declared English pin (D11): verify PHRASE at every site of TOKEN; "
                         "repeatable")
    args = ap.parse_args(argv)

    raw_text = Path(args.raw).read_text(encoding="utf-8")
    en_text = Path(args.final).read_text(encoding="utf-8")
    raw_paras = contract.body(raw_text)
    en_paras = pg.paragraphs(en_text)

    print(f"# repetition identity — {Path(args.final).name}")
    if len(raw_paras) != len(en_paras):
        print(f"  ⚠ paragraph count differs: raw {len(raw_paras)} vs en {len(en_paras)} — "
              "alignment is unreliable, run structure_gate first")
    runs = contract.build(raw_text)["counted_runs"]
    if args.only:
        wanted = set(args.only)
        runs = [r for r in runs if r["token"] in wanted]

    kept = broken = unaligned = 0
    print(f"  {'token':<16} {'n':>2}  longest shared English phrase")
    for r in runs:
        sites = r["lines"]
        if any(i > len(en_paras) or i < 1 for i in sites):
            print(f"  {r['token']:<16} {r['n']:>2}  (site beyond english paragraphs)")
            unaligned += 1
            continue
        texts = [en_paras[i - 1] for i in sites]
        phrase = longest_common_phrase(texts)
        if phrase and len(phrase.split()) >= args.min_words:
            kept += 1
            shown = phrase if len(phrase) <= 70 else phrase[:67] + "…"
            print(f"  {r['token']:<16} {r['n']:>2}  ✓ {shown!r}")
        else:
            broken += 1
            snippets = " | ".join((" ".join(words(t)[:6]) or "—") for t in texts)
            print(f"  {r['token']:<16} {r['n']:>2}  ✗ {snippets}")

    scored = kept + broken
    print(f"\n  identity kept: {kept}/{scored} runs share a >= {args.min_words}-word phrase"
          + (f" ({unaligned} site(s) unaligned)" if unaligned else ""))

    if args.pin:
        by_tok = {r["token"]: r for r in contract.build(raw_text)["counted_runs"]}
        print("\n  declared pins (D11):")
        for spec in args.pin:
            if "=" not in spec:
                print(f"  ⚠ bad --pin {spec!r} (want TOKEN=PHRASE)")
                continue
            tok, phr = spec.split("=", 1)
            tok, phr = tok.strip(), phr.strip()
            r = by_tok.get(tok)
            if not r:
                print(f"  ⚠ {tok}: not a counted run")
                continue
            ok = sum(1 for i in r["lines"]
                     if 1 <= i <= len(en_paras) and phrase_in(en_paras[i - 1], phr))
            mark = "✓" if ok == len(r["lines"]) else "✗"
            print(f"  {mark} {tok} = {phr!r}  ({ok}/{len(r['lines'])} sites)")
        print("  A pinned device must be identical at every site; a ✗ is a real TR-5 breach.")
    print("  A ✗ is a coordinate, not a verdict: a recurring Japanese verb may correctly vary. "
          "Only a briefer-pinned device must survive (TR-5).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
