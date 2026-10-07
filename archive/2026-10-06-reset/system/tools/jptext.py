#!/usr/bin/env python3
"""tools/jptext.py — the one definition of Japanese-text primitives.

The instruments only agree with each other if they agree on what a Japanese character, a
paragraph, and a divider are. Before this module, `JP_CHAR` existed as three separate
copies (`chapter_packet`, `contract`, `backtrans_diff`), the paragraph split as two
(`prose_gate`, `dialogue_speaker_map`), and divider detection lived in `check_render` and was
re-wrapped in `chapter_packet`. A count that drifts at the edge is exactly the class of bug
`test_instruments.py` exists to catch — one definition, imported everywhere.

Nothing here reads or writes. It is pure text handling.
"""

from __future__ import annotations

import re

# The pipeline's "Japanese character" set: kana + CJK ideographs. DL-0022's ratio and every
# JP char count (segmentation, packet totals) are defined on exactly this class.
JP_CHAR = re.compile(r"[぀-ヿ㐀-䶿一-鿿]")
# Kanji alone, where a check wants the meaning-bearing ideographs and not the kana grammar.
KANJI = re.compile(r"[㐀-䶿一-鿿]")
# Kanji + katakana: backtrans_diff's meaning-bearing subset.
CONTENT = re.compile(r"[㐀-䶿一-鿿ァ-ヴ]")
# A run of that subset, for bigram extraction.
CONTENT_RUN = re.compile(r"[㐀-䶿一-鿿ァ-ヴー]{1,}")

# A raw divider is defined by what it lacks -- no letters, kana, kanji, digits, quote brackets,
# and no dashes or Japanese sentence punctuation. That keeps out both 「――――」 (a wordless
# beat line) and bare dash runs like ――――。 (prose), neither of which is a scene break.
# The author uses whatever glyph suits: ※ rows, △▼△▼△▼△, × × ×.
DIVIDER_EXCLUDE = re.compile(r"[ぁ-んァ-ヶ一-鿿A-Za-z0-9「」『』―—、。]")

# The English side's divider is a literal rule. Kept here beside the JP one so the two are
# never confused: `is_divider` classifies raws, `EN_DIVIDER` matches a final.
EN_DIVIDER = re.compile(r"^\*\*\*$")


def jp_count(text: str) -> int:
    """Number of JP characters in `text` (kana + CJK). The binding count for DL-0022."""
    return len(JP_CHAR.findall(text))


def is_divider(line: str) -> bool:
    """True for a raw scene-break line (see DIVIDER_EXCLUDE). Divider lines are content units."""
    s = re.sub(r"[\s　]", "", line)
    return bool(s) and len(s) >= 3 and not DIVIDER_EXCLUDE.search(s)


def paragraphs(markdown: str) -> list[str]:
    """Blank-line-separated blocks, stripped, empties dropped. Body text only (no H1 handling)."""
    return [p.strip() for p in re.split(r"\n\s*\n", markdown) if p.strip()]
