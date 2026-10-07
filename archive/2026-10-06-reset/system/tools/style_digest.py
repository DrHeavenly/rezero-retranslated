#!/usr/bin/env python3
"""Per-chapter style-sheet digest for the raw-blind editor.

Run:  python3 tools/style_digest.py <raw path> [more raw paths]

Prints only the style-sheet lines relevant to the given chapter(s): every line of
GLOSSARY.md, glossary/*.md, and REZERO_KNOWLEDGE_BASE.md that mentions a Japanese term
live in the raw(s). The editor reads this digest instead of the full style sheet
(EDITING.md "What you work from"); the orchestrator runs it at dispatch time and hands
the output to the editor. Purely mechanical — no raw prose is included, only which
settled entries apply.
"""

import os
import sys

from chapter_packet import ROOT, glossary_jp_terms, resolve

# Sections every editor still needs in full, term-live or not: they hold arc-wide voice
# and typography decisions that don't key on a single Japanese token.
ALWAYS_HEADINGS = ("voice", "typograph", "house", "standing")


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__.strip())
    raw_text = ""
    for path in resolve(sys.argv[1:]):
        with open(path, encoding="utf-8") as fh:
            raw_text += fh.read()

    live = [t for t in glossary_jp_terms() if t in raw_text]
    print(f"# Style digest — {len(live)} live term(s) for {', '.join(sys.argv[1:])}\n")

    sheets = [os.path.join(ROOT, "GLOSSARY.md"), os.path.join(ROOT, "REZERO_KNOWLEDGE_BASE.md")]
    gdir = os.path.join(ROOT, "glossary")
    if os.path.isdir(gdir):
        sheets += sorted(os.path.join(gdir, f) for f in os.listdir(gdir) if f.endswith(".md"))

    for sheet in sheets:
        if not os.path.exists(sheet):
            continue
        keep, in_always = [], False
        with open(sheet, encoding="utf-8") as fh:
            for line in fh:
                stripped = line.rstrip("\n")
                if stripped.startswith("#"):
                    in_always = any(k in stripped.lower() for k in ALWAYS_HEADINGS)
                    continue
                if in_always and stripped.strip():
                    keep.append(stripped)
                elif any(t in stripped for t in live):
                    keep.append(stripped)
        if keep:
            print(f"\n## {os.path.relpath(sheet, ROOT)}")
            for entry in keep:
                print(entry)


if __name__ == "__main__":
    main()
