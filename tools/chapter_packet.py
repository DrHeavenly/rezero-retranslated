#!/usr/bin/env python3
"""Deterministic pre-read packet for a chapter (AGENTS.md tooling contract).

Translators and revisers run this FIRST. Everything here is a count or a list a machine can
settle, so no agent ever derives these numbers by eye — the project's history shows eyeball
counts and brief counts wrong in both directions (a beat count of 33 against a true 27, a
repeated run briefed as 11 against a true 14).

Run:  python3 tools/chapter_packet.py raws_jp/arc_6/arc06_ch055_jp.md
      python3 tools/chapter_packet.py final_chapters/arc_6/arc06_ch055_final.md   # resolves the raw
Multi-part raws (Mimagau IF) may be passed together; a final resolves all its parts.

Output (markdown, to stdout):
  - per-part JP character count and grand total (segmentation rule: >15k => segment-parallel)
  - scene map: divider lines and the JP-char size of each scene between them
  - dash-quote lines, classified WORDLESS (stays a quoted dash beat, TR-14) vs VOICED
    (stays dialogue, TR-15), with line numbers — verify borderline lines yourself
  - repeated-run candidates with exact counts (DL-0030)
  - katakana tokens with occurrence counts (proper-noun / device candidates)
  - glossary/KB Japanese terms that appear in this raw (which entries are live)

The classifications are conservative heuristics; the COUNTS are exact. Where a
classification surprises you, check the raw line — never re-count by eye.
"""

import os
import re
import sys
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)  # repo root; the instruments live in tools/

from check_render import raws_for, DIVIDER_EXCLUDE  # noqa: E402  (same directory)

JP_CHAR = re.compile(r"[぀-ヿ㐀-䶿一-鿿]")
KATAKANA_TOKEN = re.compile(r"[ァ-ヶー・]{3,}")
# A quoted line whose content is only dashes (any width) with an optional glottal stop and
# terminal punctuation is a wordless beat; anything else inside the quotes is voiced.
QUOTE_LINE = re.compile(r"^[「『](.*)[」』]$")
WORDLESS = re.compile(r"^[―ー—–─]+[。！？!?…]*$")
DASH_OPEN = re.compile(r"^[―ー—]")


def jp_count(text: str) -> int:
    return len(JP_CHAR.findall(text))


def is_divider(line: str) -> bool:
    s = re.sub(r"[\s　]", "", line)
    return bool(s) and len(s) >= 3 and not DIVIDER_EXCLUDE.search(s)


def repeated_runs(lines):
    """Adjacent-repetition candidates: a short token repeated 3+ times in a row on a line."""
    out = []
    pat = re.compile(r"((.{1,8}?))(?:\1){2,}")
    for i, line in enumerate(lines, 1):
        for m in pat.finditer(line):
            token = m.group(1)
            if not JP_CHAR.search(token) and not re.search(r"[ァ-ヶ]", token):
                continue
            count = len(m.group(0)) // len(token)
            out.append((i, token, count))
    # keep the longest-span find per line position; dedupe trivial overlaps
    seen, dedup = set(), []
    for i, token, count in out:
        key = (i, token)
        if key in seen:
            continue
        seen.add(key)
        dedup.append((i, token, count))
    return dedup


def idiom_register_hits(raw_text, raw_lines=None):
    """Rows of glossary/idiom_register.md whose Japanese expression is live in this raw.

    Returns (jp, approved_english, [line numbers]). The register is a markdown table so a
    translator can add a row without touching code; `live` entries are skipped because there
    the author is reviving the image on purpose and the picture is content.
    """
    path = os.path.join(ROOT, "glossary", "idiom_register.md")
    if not os.path.exists(path):
        return []
    lines = raw_text.splitlines()
    out = []
    with open(path, encoding="utf-8") as fh:
        for row in fh:
            if not row.startswith("|"):
                continue
            cells = [c.strip() for c in row.strip().strip("|").split("|")]
            if len(cells) < 3 or cells[0] in ("JP", "") or set(cells[0]) <= set("- "):
                continue
            if cells[1].lower() == "live":
                continue
            hits = [i + 1 for i, ln in enumerate(lines) if cells[0] in ln]
            if hits:
                out.append((cells[0], cells[2], hits))
    return out


def glossary_jp_terms():
    """Japanese tokens mentioned in the glossaries/KB, so live entries can be flagged."""
    terms = set()
    paths = [os.path.join(ROOT, "GLOSSARY.md"), os.path.join(ROOT, "REZERO_KNOWLEDGE_BASE.md")]
    gdir = os.path.join(ROOT, "glossary")
    if os.path.isdir(gdir):
        paths += [os.path.join(gdir, f) for f in os.listdir(gdir) if f.endswith(".md")]
    # Tokens must contain a kanji or katakana character: every real glossary/KB entry does,
    # and the filter keeps out pure-hiragana grammar words quoted as examples in rule text
    # (だろう, かもしれない in DL-0041), which would otherwise match nearly every raw.
    tok = re.compile(r"[぀-ヿ㐀-䶿一-鿿ァ-ヶー・]{2,}")
    hard = re.compile(r"[㐀-䶿一-鿿ァ-ヶ]")
    for p in paths:
        if not os.path.exists(p):
            continue
        for m in tok.finditer(open(p, encoding="utf-8").read()):
            if hard.search(m.group(0)):
                terms.add(m.group(0))
    return sorted(terms, key=len, reverse=True)


def resolve(paths):
    raw_paths = []
    for a in paths:
        if os.path.basename(a).endswith("_final.md"):
            raw_paths += [p for p in raws_for(a) if os.path.exists(p)]
        else:
            raw_paths.append(a)
    return [p for p in raw_paths if os.path.exists(p)]


def main():
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        return 2
    raw_paths = resolve(args)
    if not raw_paths:
        print("no raw found for the given path(s)")
        return 1

    print(f"# Chapter packet — {', '.join(os.path.relpath(p, ROOT) for p in raw_paths)}\n")

    total_jp = 0
    all_lines = []          # (part, lineno, text), line 1 of each part excluded (subtitle)
    for p in raw_paths:
        lines = open(p, encoding="utf-8").read().split("\n")
        subtitle, body = lines[0], lines[1:]
        n = jp_count("\n".join(body))
        total_jp += n
        print(f"- part `{os.path.basename(p)}`: subtitle `{subtitle.strip()}`, {n:,} JP chars")
        for i, ln in enumerate(body, 2):
            all_lines.append((os.path.basename(p), i, ln))
    print(f"- **total: {total_jp:,} JP chars**"
          + ("  ⚠ exceeds 15k — translate/revise in scene-aligned segments" if total_jp > 15000 else ""))

    # Scene map
    print("\n## Scene map (dividers)")
    dividers = [(part, i) for part, i, ln in all_lines if is_divider(ln)]
    print(f"- {len(dividers)} divider row(s) → the final must contain exactly {len(dividers)} `***`")
    scene, sizes, start = [], [], None
    cur = 0
    idx = 0
    for part, i, ln in all_lines:
        if is_divider(ln):
            sizes.append(cur); cur = 0
        else:
            cur += jp_count(ln)
    sizes.append(cur)
    for k, (d, size) in enumerate(zip([None] + dividers, sizes)):
        loc = "start" if d is None else f"after {d[0]}:{d[1]}"
        print(f"  - scene {k + 1} ({loc}): {size:,} JP chars")

    # Dash-quote lines
    print("\n## Dash-quote lines (TR-14/TR-15/TR-16)")
    wordless, voiced = [], []
    for part, i, ln in all_lines:
        m = QUOTE_LINE.match(ln.strip())
        if not m or not DASH_OPEN.match(m.group(1)):
            continue
        (wordless if WORDLESS.match(m.group(1)) else voiced).append((part, i, ln.strip()))
    print(f"- **{len(wordless)} WORDLESS beat(s)** — each stays an individual quoted dash "
          f"paragraph with its dash count preserved 1:1 (TR-14); none may vanish or become narration:")
    for part, i, ln in wordless:
        print(f"  - {part}:{i}  {ln}")
    print(f"- **{len(voiced)} VOICED dash-opening line(s)** — these stay dialogue (TR-15):")
    for part, i, ln in voiced:
        print(f"  - {part}:{i}  {ln}")

    # Repeated runs
    print("\n## Repeated-run candidates (DL-0030 — reproduce counts exactly)")
    runs = repeated_runs([ln for _, _, ln in all_lines])
    if runs:
        shown = 0
        for i, token, count in runs:
            part, lineno, _ = all_lines[i - 1]
            print(f"  - {part}:{lineno}  `{token}` × {count} adjacent")
            shown += 1
            if shown >= 40:
                print(f"  - … {len(runs) - shown} more")
                break
    else:
        print("  - none detected (runs split across lines still need a by-script count)")

    # Katakana tokens
    print("\n## Katakana tokens (proper-noun / estrangement candidates, ≥2 occurrences or ≥5 chars)")
    kat = Counter()
    for _, _, ln in all_lines:
        for m in KATAKANA_TOKEN.finditer(ln):
            kat[m.group(0)] += 1
    interesting = [(t, c) for t, c in kat.most_common() if c >= 2 or len(t) >= 5]
    for t, c in interesting[:60]:
        print(f"  - {t} × {c}")
    if len(interesting) > 60:
        print(f"  - … {len(interesting) - 60} more")

    # Live glossary terms
    print("\n## Glossary/KB terms live in this raw")
    raw_text = "\n".join(ln for _, _, ln in all_lines)
    live = [t for t in glossary_jp_terms() if t in raw_text]
    if live:
        for t in live[:80]:
            print(f"  - {t}")
        if len(live) > 80:
            print(f"  - … {len(live) - 80} more")
    else:
        print("  - none matched")
    # Live dead-idiom register entries (TR-12a / RV-2a)
    print("\n## Idiom-register entries live in this raw (TR-12a — render at listed temperature)")
    live_idioms = idiom_register_hits(raw_text)
    if live_idioms:
        for jp, approved, lines in live_idioms:
            where = ", ".join(f"L{n}" for n in lines[:6]) + ("…" if len(lines) > 6 else "")
            print(f"  - {jp}  ({where})  → {approved}")
        print("  Rendering one of these by its literal image ADDS content: that is an accuracy"
              " error (TR-12a), not a style choice. Where the author revives the image"
              " deliberately, keep it and log it.")
    else:
        print("  - none matched")

    print("\nCounts above are exact; classifications are heuristics — verify surprises "
          "against the raw line, never by eye-recount.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
