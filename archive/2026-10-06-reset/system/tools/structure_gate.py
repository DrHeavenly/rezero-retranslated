#!/usr/bin/env python3
"""Zero-token structure gate for a translated chapter against its raw.

    python3 tools/structure_gate.py <raw> <candidate> [<candidate>...] [--decl runs.json]

Checks, all exact: paragraph count, divider count, wordless-beat count and per-beat dash
counts, check_render cleanliness, and (with --decl) declared repetition contracts —
each declaration is {"cand": "<basename>", "token", "n", "line_lo", "line_hi",
"instances": ["exact literal English string", ...]}. Exit 0 iff every candidate is EXACT.

This is the entire default verification layer for a draft (TRANSLATING.md self-check):
it replaces the old manual grep items, and it is why the drafting run does not iterate.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)  # repo root; the instruments live in tools/
sys.path.insert(0, HERE)

from chapter_packet import QUOTE_LINE, WORDLESS, DASH_OPEN, is_divider, jp_count  # noqa: E402
from check_render import check  # noqa: E402

DASH_CHARS = "—–―"


def raw_lines(path):
    with open(path, encoding="utf-8") as fh:
        lines = fh.read().split("\n")
    return [(i, ln) for i, ln in enumerate(lines[1:], 2)]


def body_lines(pairs):
    return [(i, ln) for i, ln in pairs if ln.strip() and not is_divider(ln)]


def para_blocks(text):
    blocks = [b.strip() for b in re.split(r"\n\s*\n", text.strip()) if b.strip()]
    return [b for b in blocks if b != "***"]


def jp_beats(pairs):
    out = []
    for _, ln in pairs:
        m = QUOTE_LINE.match(ln.strip())
        if m and DASH_OPEN.match(m.group(1)) and WORDLESS.match(m.group(1)):
            out.append(len(re.findall(r"[―ー—–─]", m.group(1))))
    return out


def en_beats(text):
    out = []
    for b in para_blocks(text):
        m = re.fullmatch(rf"[“\"]([.…!? {DASH_CHARS}]*[{DASH_CHARS}][.…!? {DASH_CHARS}]*)[”\"]", b)
        if m:
            out.append(len(re.findall(f"[{DASH_CHARS}]", m.group(1))))
    return out


def gate(raw, cand, decls):
    pairs = raw_lines(raw)
    text = open(cand, encoding="utf-8").read()
    body = text.split("\n", 1)[1] if text.startswith("# ") else text
    jb, eb = jp_beats(pairs), en_beats(body)
    fails, warns = check(cand)
    warns = [w for w in warns if "no matching raw" not in w]
    problems = []
    checks = {
        "paragraphs": (len(body_lines(pairs)), len(para_blocks(body))),
        "dividers": (sum(1 for _, ln in pairs if is_divider(ln)),
                     sum(1 for ln in body.split("\n") if ln.strip() == "***")),
        "beats": (len(jb), len(eb)),
    }
    for k, (a, b) in checks.items():
        if a != b:
            problems.append(f"{k} {a}→{b}")
    if jb != eb:
        problems.append(f"beat dash counts {jb}→{eb}")
    problems += fails
    for d in decls:
        sl = [ln for i, ln in pairs if d["line_lo"] <= i <= d["line_hi"]]
        jp_n = sum(l.count(d["token"]) for l in sl)
        missing = [i for i in d.get("instances", []) if i not in body]
        if jp_n != d["n"] or len(d.get("instances", [])) != d["n"] or missing:
            problems.append(f"run {d['token']}: declared {d['n']}, raw {jp_n}, "
                            f"instances {len(d.get('instances', []))}, missing {len(missing)}")
    ratio = round(len(body) / max(1, sum(jp_count(ln) for _, ln in pairs)), 2)
    return problems, warns, ratio


def main():
    argv = sys.argv[1:]
    decl_file = None
    if "--decl" in argv:
        i = argv.index("--decl")
        decl_file = argv[i + 1]
        argv = argv[:i] + argv[i + 2:]
    raw, cands = argv[0], argv[1:]
    decls_all = json.load(open(decl_file, encoding="utf-8")) if decl_file else []
    bad = 0
    for cand in cands:
        decls = [d for d in decls_all if d.get("cand", os.path.basename(cand)) == os.path.basename(cand)]
        problems, warns, ratio = gate(raw, cand, decls)
        status = "EXACT" if not problems else "FAIL"
        bad += bool(problems)
        print(f"{os.path.basename(cand)}: {status}  ratio {ratio}  warns {len(warns)}")
        for p in problems:
            print(f"  ✗ {p}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
