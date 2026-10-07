#!/usr/bin/env python3
"""Which translated finals still need the revision gate — and record completed gates.

The gate is bookkept by content hash, not by a flag: a final changed after revision
goes back to `stale` automatically, so a translation can never smuggle itself past the gate.
Only existing finals appear here; what still needs translating is
`tools/batch_status.py`.

Run:  python3 tools/review_status.py              # every arc + the IF routes, totals only
      python3 tools/review_status.py 6            # arc 6, listing the finals still to gate
      python3 tools/review_status.py --paths 6    # just the paths, one per line, for dispatch
      python3 tools/review_status.py --record final_chapters/arc_6/arc06_ch012_final.md ...
      python3 tools/review_status.py --record --edited <finals>  # validate authorized editor queries
      python3 tools/review_status.py --stale-only 6

`--record` requires a complete revision note. Agent editing is optional and must have been
explicitly requested by the user; `--edited` additionally requires the editor query file and
resolved queries. Existing query files never opt a regular revision gate into editing.
Exit 0 for status queries; invalid or incomplete `--record` requests exit 1.
"""

import datetime
import glob
import hashlib
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)  # repo root; the instruments live in tools/
LEDGER = os.path.join(ROOT, "reviews", "ledger.tsv")
NOTES = os.path.join(ROOT, "reviews", "notes")
HEADER = "# final\tsha256-16\tdate\tnote\n"

TODO, STALE, DONE = "todo", "stale", "gated"


def note_for(rel: str) -> str:
    """Note path for a final. Notes are filed per arc: a chapter under
    final_chapters/arc_6/ gets reviews/notes/arc_6/, and the IF routes get
    reviews/notes/if/."""
    name = os.path.basename(rel).replace("_final.md", ".md")
    parent = os.path.basename(os.path.dirname(rel))
    section = parent if parent.startswith("arc_") else "if"
    return os.path.join(NOTES, section, name)


def query_for(rel: str) -> str:
    """Stage-three query path paired with a final."""
    return os.path.join(os.path.dirname(note_for(rel)), "_queries",
                        os.path.basename(note_for(rel)))


def digest(path: str) -> str:
    """Short content hash of a final. Changes if anything at all in the file changes."""
    with open(path, "rb") as fh:
        return hashlib.sha256(fh.read()).hexdigest()[:16]


def load_ledger() -> dict:
    """-> {relpath: (hash, date, note)}. Later rows win, so re-recording is just an append."""
    rows = {}
    if not os.path.exists(LEDGER):
        return rows
    with open(LEDGER, encoding="utf-8") as fh:
        for line in fh:
            if line.startswith("#") or not line.strip():
                continue
            parts = line.rstrip("\n").split("\t")
            if len(parts) >= 3:
                rows[parts[0]] = (parts[1], parts[2], parts[3] if len(parts) > 3 else "")
    return rows


def group_of(rel: str) -> str:
    """arc06_ch012_final.md -> 'arc 6'; if_pride_final.md -> 'if'."""
    name = os.path.basename(rel)
    m = re.match(r"arc(\d+)_", name)
    return f"arc {int(m.group(1))}" if m else "if"


def sort_key(rel: str):
    name = os.path.basename(rel)
    m = re.match(r"arc(\d+)_(ch|int)(\d+)([a-z]?)", name)
    if m:
        return (int(m.group(1)), 0 if m.group(2) == "ch" else 1, int(m.group(3)), m.group(4))
    return (99, 0, 0, name)


def label(rel: str) -> str:
    """Short id for listings: arc06_ch012_final.md -> ch012; if_pride_final.md -> pride."""
    name = os.path.basename(rel).replace("_final.md", "")
    return re.sub(r"^(arc\d+_|if_)", "", name)


def all_finals() -> list:
    paths = glob.glob(os.path.join(ROOT, "final_chapters", "**", "*_final.md"), recursive=True)
    paths += glob.glob(os.path.join(ROOT, "final_if_routes", "**", "*_final.md"), recursive=True)
    return sorted((os.path.relpath(p, ROOT) for p in paths), key=sort_key)


def status_of(rel: str, ledger: dict) -> str:
    row = ledger.get(rel)
    if not row:
        return TODO
    return DONE if row[0] == digest(os.path.join(ROOT, rel)) else STALE


def selected(args: list) -> list:
    """Filter all finals by the arc numbers / 'if' given on the command line."""
    arcs = {f"arc {int(a)}" for a in args if a.isdigit()}
    want_if = "if" in args
    if not arcs and not want_if:
        return all_finals()
    return [r for r in all_finals()
            if group_of(r) in arcs or (want_if and group_of(r) == "if")]


def record(paths: list, edited: bool = False) -> int:
    if not paths:
        print("error: --record requires at least one final path")
        return 1
    os.makedirs(os.path.dirname(LEDGER), exist_ok=True)
    os.makedirs(NOTES, exist_ok=True)
    today = datetime.date.today().isoformat()
    new = []
    for p in paths:
        rel = os.path.relpath(os.path.abspath(p), ROOT)
        full = os.path.join(ROOT, rel)
        if not os.path.exists(full):
            print(f"error: no such final: {rel}")
            return 1
        if (not rel.endswith("_final.md") or
                not (rel.startswith("final_chapters" + os.sep) or
                     rel.startswith("final_if_routes" + os.sep))):
            print(f"error: not a publishable final path: {rel}")
            return 1
        note = note_for(rel)
        if not os.path.exists(note):
            print(f"error: no revision note for {rel}: {os.path.relpath(note, ROOT)}")
            return 1
        note_text = open(note, encoding="utf-8").read()
        required = ("## Corrections applied", "## Declined / observed", "## Raw defects",
                    "## Glossary proposals", "## Re-translation brief")
        missing = [heading for heading in required if heading not in note_text]
        if missing:
            print(f"error: incomplete revision note for {rel}: missing {', '.join(missing)}")
            return 1
        brief = re.search(r"## Re-translation brief\s*\n(.*?)(?=\n## |\Z)",
                          note_text, re.DOTALL)
        if not brief or "not needed" not in brief.group(1).lower():
            print(f"error: {rel} has an active re-translation brief; do not record it")
            return 1
        if edited:
            query = query_for(rel)
            if not os.path.exists(query):
                print(f"error: no editor query file for {rel}: {os.path.relpath(query, ROOT)}")
                return 1
            query_lines = [line.strip() for line in open(query, encoding="utf-8")
                           if line.strip()]
            if not query_lines:
                print(f"error: empty editor query file for {rel}: {os.path.relpath(query, ROOT)}")
                return 1
            clean = query_lines == ["- none"]
            if not clean:
                malformed = [line for line in query_lines
                             if not re.match(r"^-?\s*L\d+\s+—\s+\S", line)]
                if malformed:
                    print(f"error: malformed editor query file for {rel}: "
                          f"{os.path.relpath(query, ROOT)}")
                    return 1
                if "## Queries" not in note_text:
                    print(f"error: unresolved editor queries for {rel}: "
                          "revision note has no ## Queries")
                    return 1
        new.append(f"{rel}\t{digest(full)}\t{today}\t{os.path.relpath(note, ROOT)}")
    fresh = not os.path.exists(LEDGER)
    with open(LEDGER, "a", encoding="utf-8") as fh:
        if fresh:
            fh.write(HEADER)
        fh.write("\n".join(new) + "\n")
    print(f"recorded {len(new)} completed gate(s) in {os.path.relpath(LEDGER, ROOT)}")
    return 0


def main() -> int:
    argv = sys.argv[1:]
    if "--record" in argv:
        edited = "--edited" in argv
        return record([a for a in argv if a not in ("--record", "--edited")], edited=edited)
    if "--edited" in argv:
        print("error: --edited is valid only with --record")
        return 1

    paths_only = "--paths" in argv
    stale_only = "--stale-only" in argv
    args = [a.lower() for a in argv if not a.startswith("--")]
    rows = selected(args)
    detail = bool(args)

    ledger = load_ledger()
    states = {rel: status_of(rel, ledger) for rel in rows}
    wanted = [STALE] if stale_only else [TODO, STALE]
    pending = [rel for rel in rows if states[rel] in wanted]

    if paths_only:
        print("\n".join(pending))
        return 0

    groups = {}
    for rel in rows:
        groups.setdefault(group_of(rel), []).append(rel)

    for group in sorted(groups, key=lambda g: (g == "if", g)):
        members = groups[group]
        todo = [r for r in members if states[r] == TODO]
        stale = [r for r in members if states[r] == STALE]
        done = len(members) - len(todo) - len(stale)
        extra = f", {len(stale)} stale" if stale else ""
        print(f"{group:6}: {done:3}/{len(members):3} gated, {len(todo):3} to go{extra}")
        if detail:
            for tag, group_rows in (("todo ", todo), ("stale", stale)):
                ids = [label(r) for r in group_rows]
                for i in range(0, len(ids), 12):
                    print(f"  {tag if i == 0 else '     '}  " + " ".join(ids[i:i + 12]))

    n = len(pending)
    print(f"\n{n} final(s) still to gate{'' if n else ' - nothing to do'}.")
    if n:
        print(f"~{-(-n // 4)} wave(s) of 4 (dispatch 3–5 at a time).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
