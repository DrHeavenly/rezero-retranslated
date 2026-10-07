#!/usr/bin/env python3
"""three_way.py — matched passages from three renderings of the same scene, format-normalised.

    python3 evals/three_way.py 001 002 003 --scenes 0 1 --out evals/runs/R10/_passages

Emits, per (chapter, scene):
    ch<NN>-s<N>.new.md    the fresh test render (reviews/work/test_renders/new-system)
    ch<NN>-s<N>.gated.md  the currently shipped final
    ch<NN>-s<N>.wct.md    the independent translation, label-stripped
    ch<NN>-s<N>.raw.md    the Japanese for that scene

`new` and `gated` are both paragraph-1:1 with the raw, so a scene index selects identical
content in both. The third rendering merges source paragraphs, so it is length-aligned to the
same span instead — and its `Name: [line]` labels are stripped to quoted prose, because
leaving them in would (a) identify it instantly to any blind judge and (b) re-measure
attribution, which is scored separately and deterministically.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from wct_extract import normalise_wct, paras, first_scene  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
NEW_DIR = ROOT / "reviews" / "work" / "test_renders" / "new-system"


def scene_of(blocks: list[str], index: int, limit: int = 30) -> list[str]:
    scenes, cur = [], []
    for b in blocks:
        if b.strip() == "***":
            if cur:
                scenes.append(cur)
            cur = []
        else:
            cur.append(b)
    if cur:
        scenes.append(cur)
    if not scenes or index >= len(scenes):
        return []
    return scenes[index][:limit]


def en_blocks(path: Path) -> list[str]:
    return [p for p in paras(path.read_text(encoding="utf-8")) if not p.startswith("# ")]


def jp_scene(path: Path, index: int, limit: int = 30) -> list[str]:
    blocks, cur, scenes = [], [], []
    for p in paras(path.read_text(encoding="utf-8")):
        if p.startswith("第"):
            continue
        if re.fullmatch(r"[△▼\s　]+", p):
            if cur:
                scenes.append(cur)
            cur = []
        else:
            cur.append(p)
    if cur:
        scenes.append(cur)
    return scenes[index][:limit] if index < len(scenes) else []


def emit(ch: str, scene: int, out: Path) -> dict | None:
    new_p = NEW_DIR / f"arc07_ch{ch}_revised.md"
    if not new_p.exists():
        new_p = NEW_DIR / f"arc07_ch{ch}_translate.md"
    gated_p = ROOT / "final_chapters" / "arc_7" / f"arc07_ch{ch}_final.md"
    wct_p = ROOT / "chapters" / "arc_7" / f"arc07_ch{ch}_raw.md"
    raw_p = ROOT / "raws_jp" / "arc_7" / f"arc07_ch{ch}_jp.md"
    if not all(p.exists() for p in (new_p, gated_p, wct_p, raw_p)):
        return None

    new = scene_of(en_blocks(new_p), scene)
    gated = scene_of(en_blocks(gated_p), scene)
    raw = jp_scene(raw_p, scene)
    if not new or not gated:
        return None

    # Length-align the merging translation to the same span.
    target = sum(len(p) for p in gated)
    wct_all = first_scene(normalise_wct(wct_p.read_text(encoding="utf-8")), limit=90, index=scene)
    wct, run = [], 0
    for p in wct_all:
        wct.append(p)
        run += len(p)
        if run >= 0.95 * target:
            break

    out.mkdir(parents=True, exist_ok=True)
    stem = f"ch{ch}-s{scene}"
    for name, blocks in (("new", new), ("gated", gated), ("wct", wct), ("raw", raw)):
        (out / f"{stem}.{name}.md").write_text("\n\n".join(blocks) + "\n", encoding="utf-8")
    return {"stem": stem, "new": len(new), "gated": len(gated), "wct": len(wct), "raw": len(raw)}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("chapters", nargs="+")
    ap.add_argument("--scenes", nargs="+", type=int, default=[0, 1])
    ap.add_argument("--out", default="evals/runs/R10/_passages")
    a = ap.parse_args()
    out = ROOT / a.out
    for ch in a.chapters:
        for s in a.scenes:
            r = emit(ch, s, out)
            print(r if r else f"ch{ch} scene {s}: skipped (missing input)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
