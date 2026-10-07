#!/usr/bin/env python3
"""score_prose.py — run the deterministic prose counters over an eval run's candidates.

    python3 evals/score_prose.py R2 baseline C2-attribution

Candidates are body-only partial-scope files, so the raw side is the corresponding SLICE of
the source, not the whole chapter. Each candidate may carry a sibling `<item>.speakers.json`
(a JSON array of one label per dialogue paragraph) written by the translator; when present the
strong mapped attribution checks run, otherwise the map-free anchor rate is reported.

Prints a per-item table and an aggregate, so a delta can be read against the R0 floor —
which is ZERO for every counter here, because none of them is a judgment.
"""

from __future__ import annotations

import json
import statistics as st
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))

from prose_gate import (  # noqa: E402
    ROOT, attribution, calque, idiom, read, register,
)

SET = ROOT / "evals" / "set.tsv"


def load_set() -> dict[str, dict]:
    out = {}
    for line in read(SET).splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        tier, item, raw, start, end, *rest = line.split("\t")
        out[item] = {"tier": tier, "raw": raw, "start": int(start), "end": int(end)}
    return out


def raw_slice(spec: dict) -> str:
    lines = read(ROOT / spec["raw"]).splitlines()
    if spec["start"] == 0 and spec["end"] == 0:
        return "\n".join(lines)
    return "\n".join(lines[spec["start"] - 1:spec["end"]])


def speakers_for(cand: Path) -> list[str] | None:
    p = cand.with_suffix(".speakers.json")
    if not p.exists():
        return None
    try:
        data = json.loads(read(p))
    except json.JSONDecodeError:
        return None
    if isinstance(data, dict):
        data = data.get("speakers")
    return data if isinstance(data, list) else None


def score(run_id: str, configs: list[str]) -> None:
    spec = load_set()
    run = ROOT / "evals" / "runs" / run_id
    items = sorted({p.stem for c in configs for p in (run / c).glob("*.md")
                    if not p.name.endswith(".speakers.json")})

    rows: dict[str, list[dict]] = {c: [] for c in configs}
    print(f"{'item':18} {'config':16} {'dlg':>4} {'anch%':>6} {'1st':>4} {'misr':>5} "
          f"{'maxrun':>7} {'partic':>7} {'expl':>5} {'passv':>6} {'idiom':>6}")
    for item in items:
        if item not in spec:
            continue
        raw = raw_slice(spec[item])
        for cfg in configs:
            cand = run / cfg / f"{item}.md"
            if not cand.exists():
                continue
            en = read(cand)
            a = attribution(en, raw, speakers_for(cand))
            if "error" in a:
                a = attribution(en, raw, None)
                a["note"] = "map mismatch — fell back to map-free"
            c = calque(en, raw)
            i = idiom(en, raw)
            rows[cfg].append({"item": item, **a, "calque": c, "idiom_hits": len(i["hits"])})
            print(f"{item:18} {cfg:16} {a.get('dialogue_paragraphs', 0):>4} "
                  f"{round(100 * (a.get('anchor_rate') or 0)):>6} "
                  f"{a.get('unanchored_first_lines', '-'):>4} {a.get('misread_risk', '-'):>5} "
                  f"{a.get('longest_unanchored_run', 0):>7} "
                  f"{c['counts']['participial_opener']:>7} {c['counts']['expletive_there']:>5} "
                  f"{c['counts']['agentless_passive']:>6} {len(i['hits']):>6}")
        print()

    print("=" * 96)
    print(f"{'AGGREGATE':18} {'config':16} {'dlg':>4} {'anch%':>6} {'1st':>4} {'misr':>5} "
          f"{'maxrun':>7} {'partic':>7} {'expl':>5} {'passv':>6} {'idiom':>6}")
    for cfg in configs:
        rs = rows[cfg]
        if not rs:
            continue
        tot = lambda k: sum(r.get(k) or 0 for r in rs)
        anch = [r["anchor_rate"] for r in rs if r.get("anchor_rate") is not None]
        print(f"{'':18} {cfg:16} {tot('dialogue_paragraphs'):>4} "
              f"{round(100 * st.mean(anch)) if anch else 0:>6} "
              f"{tot('unanchored_first_lines'):>4} {tot('misread_risk'):>5} "
              f"{max((r.get('longest_unanchored_run') or 0) for r in rs):>7} "
              f"{sum(r['calque']['counts']['participial_opener'] for r in rs):>7} "
              f"{sum(r['calque']['counts']['expletive_there'] for r in rs):>5} "
              f"{sum(r['calque']['counts']['agentless_passive'] for r in rs):>6} "
              f"{tot('idiom_hits'):>6}")
    print("\nfloor for every column above: 0 (deterministic — no judgment, no run-to-run variance)")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit("usage: score_prose.py <run-id> <config> [<config> ...]")
    score(sys.argv[1], sys.argv[2:])
