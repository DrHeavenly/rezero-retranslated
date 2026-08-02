#!/usr/bin/env python3
"""Embed available model renders in comparison-data.js for direct file viewing."""

from __future__ import annotations

import json
from pathlib import Path


ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "comparison-data.js"

MODELS = (
    ("sol", "GPT-5.6 Sol", "medium", "gpt-5.6-sol-medium"),
    ("luna", "GPT-5.6 Luna", "max", "gpt-5.6-luna-max"),
    ("opus", "Opus 5", "", "opus-5"),
    ("fable", "Fable 5", "", "fable-5"),
    ("wct", "WCT", "legacy reference", "wct"),
)
CHAPTERS = (55, 56, 57)
STAGES = ("translate", "revise", "edit")


def main() -> None:
    data: dict[str, object] = {
        "models": [
            {"id": key, "name": name, "effort": effort, "directory": directory}
            for key, name, effort, directory in MODELS
        ],
        "chapters": list(CHAPTERS),
        "stages": list(STAGES),
        "renders": {},
    }
    renders = data["renders"]
    assert isinstance(renders, dict)

    for key, _name, _effort, directory in MODELS:
        renders[key] = {}
        for chapter in CHAPTERS:
            renders[key][str(chapter)] = {}
            for stage in STAGES:
                relative = (
                    Path(directory) / f"arc06_ch{chapter:03d}_wct.md"
                    if key == "wct"
                    else Path(directory) / f"arc06_ch{chapter:03d}_{stage}.md"
                )
                path = ROOT / relative
                renders[key][str(chapter)][stage] = {
                    "path": relative.as_posix(),
                    "present": path.is_file(),
                    "text": path.read_text(encoding="utf-8") if path.is_file() else "",
                }

    payload = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    OUTPUT.write_text(f"window.REZERO_COMPARISON = {payload};\n", encoding="utf-8")

    present = sum(
        item[stage]["present"]
        for model in renders.values()
        for item in model.values()
        for stage in STAGES
    )
    total = len(MODELS) * len(CHAPTERS) * len(STAGES)
    print(f"Embedded {present}/{total} comparison entries in {OUTPUT.name}")


if __name__ == "__main__":
    main()
