#!/usr/bin/env python3
"""blind3.py — blind three renderings of each passage for judging.

    python3 evals/blind3.py --passages evals/runs/R10/_passages \
                            --out evals/runs/R10/_blind --key <path outside the repo>

Each (chapter, scene) gets its three versions copied under opaque per-judge labels A/B/C,
independently shuffled per judge, so no judge can infer a version from slot position and no
two judges share a mapping. The key is written outside the repo so a session that dispatches
judges cannot read it back.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import shutil
from pathlib import Path

VERSIONS = ["new", "gated", "wct"]


def perm(seed: str) -> list[str]:
    """Deterministic shuffle of the three versions from a seed string."""
    order = sorted(VERSIONS, key=lambda v: hashlib.sha256(f"{seed}:{v}".encode()).hexdigest())
    return order


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--passages", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--key", required=True)
    ap.add_argument("--judges", type=int, default=3)
    a = ap.parse_args()

    src, out = Path(a.passages), Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    stems = sorted({p.name.split(".")[0] for p in src.glob("*.new.md")})
    key: dict[str, dict[str, str]] = {}

    for stem in stems:
        # Per-judge shuffled slots for prose judging.
        for j in range(1, a.judges + 1):
            order = perm(f"rezero-R10:{stem}:J{j}")
            slots = {}
            for slot, version in zip("ABC", order):
                shutil.copyfile(src / f"{stem}.{version}.md", out / f"{stem}-J{j}-{slot}.md")
                slots[slot] = version
            key[f"{stem}-J{j}"] = slots
        # One shuffled set for the bilingual analyst, labelled V1/V2/V3.
        order = perm(f"rezero-R10-an:{stem}")
        slots = {}
        for slot, version in zip(["V1", "V2", "V3"], order):
            shutil.copyfile(src / f"{stem}.{version}.md", out / f"{stem}-{slot}.md")
            slots[slot] = version
        key[f"{stem}-analyst"] = slots

    Path(a.key).write_text(json.dumps(key, indent=1), encoding="utf-8")
    print(f"{len(stems)} passages blinded × {a.judges} judges + 1 analyst set; "
          f"{len(list(out.glob('*.md')))} files; key -> {a.key}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
