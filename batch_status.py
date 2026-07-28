#!/usr/bin/env python3
"""What still needs rendering. Lets a batch run be planned without reading any chapter.

Run:  python3 batch_status.py         # every arc + the IF routes, totals only
      python3 batch_status.py 6       # arc 6, listing the chapters still to do
      python3 batch_status.py if
"""

import os
import re
import sys
import glob

ROOT = os.path.dirname(os.path.abspath(__file__))


def arc_rows(arc: int):
    """-> [(chapter_id, raw_path, final_path, done)] for one arc, in reading order."""
    rows = []
    pattern = os.path.join(ROOT, "raws_jp", f"arc_{arc}", f"arc{arc:02d}_ch*_jp.md")
    for raw in sorted(glob.glob(pattern)):
        m = re.search(r"_ch(\d+[a-z]?)_jp\.md$", raw)
        ch = m.group(1)
        final = os.path.join(ROOT, "final_chapters", f"arc_{arc}", f"arc{arc:02d}_ch{ch}_final.md")
        rows.append((ch, raw, final, os.path.exists(final)))
    return rows


def if_rows():
    rows = []
    for raw in sorted(glob.glob(os.path.join(ROOT, "raws_jp", "if", "if_*_jp.md"))):
        slug = re.search(r"if_(.+)_jp\.md$", raw).group(1)
        final = os.path.join(ROOT, "final_if_routes", f"if_{slug}_final.md")
        rows.append((slug, raw, final, os.path.exists(final)))
    return rows


def main():
    args = [a.lower() for a in sys.argv[1:]]
    arcs = [int(a) for a in args if a.isdigit()]
    want_if = "if" in args or not args

    if not arcs and not args:
        arcs = [a for a in range(1, 11)
                if os.path.isdir(os.path.join(ROOT, "raws_jp", f"arc_{a}"))]
        detail = False
    else:
        detail = True

    total_todo = 0
    for arc in arcs:
        rows = arc_rows(arc)
        todo = [ch for ch, _, _, done in rows if not done]
        total_todo += len(todo)
        print(f"arc {arc:2}: {len(rows) - len(todo):3}/{len(rows):3} rendered, {len(todo):3} to go")
        if detail and todo:
            for i in range(0, len(todo), 12):
                print("         " + " ".join(todo[i:i + 12]))

    if want_if:
        rows = if_rows()
        todo = [s for s, _, _, done in rows if not done]
        total_todo += len(todo)
        print(f"if    : {len(rows) - len(todo):3}/{len(rows):3} rendered, {len(todo):3} to go")
        if detail and todo:
            print("         " + " ".join(todo))

    print(f"\n{total_todo} file(s) still to render"
          f"{'' if total_todo else ' - nothing to do'}.")
    if total_todo:
        print(f"~{-(-total_todo // 4)} wave(s) of 4.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
