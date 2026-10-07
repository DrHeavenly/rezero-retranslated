#!/usr/bin/env python3
"""wct_extract.py — pull matched first-scene passages from our final and WCT, format-normalised.

    python3 evals/wct_extract.py 003 --out evals/runs/R5

Why normalise. WCT tags every line `Name: [text]`; we render dialogue as prose. That format
difference is (a) an instant tell that would unblind any judge, and (b) an attribution
advantage already measured separately (WCT anchors 100% of lines by construction, we anchor
42%). Leaving it in would mean re-measuring attribution and calling it prose.

So both sides are reduced to the same surface — quoted dialogue, no speaker labels — and what
survives is the thing actually under test: sentence-level composition. The cost is stated
plainly rather than hidden: this DISCARDS WCT's attribution, which is a real part of why it
reads easily. Two separate questions, measured separately.
"""

from __future__ import annotations

import argparse
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

WCT_TAG = re.compile(r"^([A-Z???][\w \-'?/&\.]{0,28}):\s*\[(.*)\]\s*$", re.S)
WCT_DIVIDER = re.compile(r"^[△▼\s]+$|^[※\s]+$")
OUR_DIVIDER = re.compile(r"^\*\*\*$")
CREDIT = re.compile(
    r"ALL RIGHTS BELONG|JAPANESE WEB NOVEL|^Translation notes|^\[\d+\]|^# My Book|"
    r"^## Chapter|^### Scene", re.I)


def paras(text: str) -> list[str]:
    return [p.strip() for p in re.split(r"\n\s*\n", text) if p.strip()]


def normalise_wct(text: str) -> list[str]:
    out = []
    for p in paras(text):
        if CREDIT.search(p) or WCT_DIVIDER.match(p):
            # The ※ rows around the credit block are page furniture, not scene breaks; only a
            # divider that follows real content marks a scene.
            if WCT_DIVIDER.match(p) and out:
                out.append("***")
            continue
        m = WCT_TAG.match(p)
        if m:
            body = m.group(2).strip()
            # A wordless beat stays a wordless beat.
            out.append(f"“{body}”")
        else:
            out.append(p)
    return out


def normalise_ours(text: str) -> list[str]:
    out = []
    for p in paras(text):
        if p.startswith("# "):
            continue
        out.append(p)
    return out


def first_scene(blocks: list[str], limit: int = 26, index: int = 0) -> list[str]:
    """Paragraphs of scene `index` (0-based), capped so passages stay comparable in size.

    Scenes are divider-separated. A mid-chapter scene is worth sampling as well as the
    opening: openings are atypical (they carry the establishing beats and the least dialogue).
    """
    scenes, cur = [], []
    for b in blocks:
        if b == "***":
            if cur:
                scenes.append(cur)
            cur = []
        else:
            cur.append(b)
    if cur:
        scenes.append(cur)
    if not scenes:
        return []
    return scenes[min(index, len(scenes) - 1)][:limit]


def extract(chapter: str, out_dir: Path) -> dict:
    ours_p = ROOT / "final_chapters" / "arc_7" / f"arc07_ch{chapter}_final.md"
    wct_p = ROOT / "chapters" / "arc_7" / f"arc07_ch{chapter}_raw.md"
    raw_p = ROOT / "raws_jp" / "arc_7" / f"arc07_ch{chapter}_jp.md"
    if not (ours_p.exists() and wct_p.exists() and raw_p.exists()):
        return {}

    ours = first_scene(normalise_ours(ours_p.read_text(encoding="utf-8")))
    # WCT merges paragraphs, so equal paragraph counts would compare unequal content. Take WCT
    # paragraphs until it has covered about as much text as our window does.
    target = sum(len(p) for p in ours)
    wct_all = first_scene(normalise_wct(wct_p.read_text(encoding="utf-8")), limit=60)
    wct, run = [], 0
    for p in wct_all:
        wct.append(p)
        run += len(p)
        if run >= 0.95 * target:
            break

    # Raw scene: paragraphs up to the first divider row, minus the title line.
    raw_blocks = []
    for p in paras(raw_p.read_text(encoding="utf-8")):
        if p.startswith("第"):
            continue
        if re.fullmatch(r"[△▼\s　]+", p):
            break
        raw_blocks.append(p)

    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / f"ch{chapter}.ours.md").write_text("\n\n".join(ours) + "\n", encoding="utf-8")
    (out_dir / f"ch{chapter}.wct.md").write_text("\n\n".join(wct) + "\n", encoding="utf-8")
    (out_dir / f"ch{chapter}.raw.md").write_text("\n\n".join(raw_blocks) + "\n", encoding="utf-8")
    return {"chapter": chapter, "ours": len(ours), "wct": len(wct), "raw": len(raw_blocks)}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("chapters", nargs="+")
    ap.add_argument("--out", default="evals/runs/R5/_passages")
    a = ap.parse_args()
    out = ROOT / a.out
    for ch in a.chapters:
        r = extract(ch, out)
        print(r if r else f"ch{ch}: missing a file")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
