#!/usr/bin/env python3
"""Shared Japanese character, paragraph and scene-divider primitives."""

from __future__ import annotations

import re

# Kana and CJK ideographs.
JP_CHAR = re.compile(r"[぀-ヿ㐀-䶿一-鿿]")
# A raw divider is defined by what it lacks -- no letters, kana, kanji, digits, quote brackets,
# and no dashes or Japanese sentence punctuation. That keeps out both 「――――」 (a wordless
# beat line) and bare dash runs like ――――。 (prose), neither of which is a scene break.
# The author uses whatever glyph suits: ※ rows, △▼△▼△▼△, × × ×.
DIVIDER_EXCLUDE = re.compile(r"[ぁ-んァ-ヶ一-鿿A-Za-z0-9「」『』―—、。]")

def is_divider(line: str) -> bool:
    """True for a raw scene-break line (see DIVIDER_EXCLUDE). Divider lines are content units."""
    s = re.sub(r"[\s　]", "", line)
    return bool(s) and len(s) >= 3 and not DIVIDER_EXCLUDE.search(s)


def paragraphs(markdown: str) -> list[str]:
    """Blank-line-separated blocks, stripped, empties dropped. Body text only (no H1 handling)."""
    return [p.strip() for p in re.split(r"\n\s*\n", markdown) if p.strip()]
