"""Unblind round-2 assessments: r1 (round-1 Sol), r2r (Sol with nuance brief), r2 (r2r after nuance check)."""
import json
from collections import Counter, defaultdict
from pathlib import Path

R2 = Path(__file__).resolve().parent
keys = json.loads((R2 / "private/assessment-keys.json").read_text())
diffs = json.loads((R2 / "diffs.json").read_text())
plants = json.loads((R2.parent / "private/plants.json").read_text())["plants"]
canary = {(p["chapter"], p["para"]) for p in plants}
LOSSES_R1 = {("arc08_ch044", 70), ("arc10_ch003", 38), ("arc10_ch003", 250),
             ("arc07_ch025", 280), ("arc09_ch001", 129)}
ARMS = ["r1", "r2r", "r2"]

rows = []
for ch, graders in keys.items():
    for who, labels in graders.items():
        f = R2 / "assess" / ch / who / "assessment.json"
        if not f.exists():
            continue
        for it in json.loads(f.read_text())["items"]:
            b = it["block"]
            fid = it.get("input_defect", {}).get("fidelity")
            for L, v in it["versions"].items():
                arm = labels[L]
                rows.append(dict(ch=ch, who=who, block=b, arm=arm, rating=v.get("rating"), note=v.get("note", ""),
                                 fid=fid, changed=b in diffs[ch][arm], canary=(ch, b) in canary))

out = {}
for who in sorted({r["who"] for r in rows}):
    out[who] = {}
    for arm in ARMS:
        rs = [r for r in rows if r["who"] == who and r["arm"] == arm and not r["canary"]]
        defect = [r for r in rs if r["fid"] in ("major", "minor")]
        out[who][arm] = {
            "chapters": sorted({r["ch"] for r in rs}),
            "blocks_changed": sum(r["changed"] for r in rs),
            "defects_in_pool": len(defect),
            "defects_fixed": sum(r["rating"] == "fixes" for r in defect),
            "defects_partial": sum(r["rating"] == "partial" for r in defect),
            "defects_missed": sum(r["rating"] == "misses" for r in defect),
            "improves": sum(r["changed"] and r["rating"] == "improves" for r in rs),
            "neutral_changes": sum(r["changed"] and r["rating"] == "neutral" for r in rs),
            "worse": sum(r["changed"] and r["rating"] == "worse" for r in rs),
            "error": sum(r["changed"] and r["rating"] == "error" for r in rs),
            "bad_blocks": sorted(f'{r["ch"]}:{r["block"]} {r["rating"]}: {r["note"][:160]}'
                                 for r in rs if r["changed"] and r["rating"] in ("worse", "error")),
        }
out["round1_loss_blocks"] = [
    {"block": f"{r['ch']}:{r['block']}", "who": r["who"], "arm": r["arm"], "changed": r["changed"], "rating": r["rating"]}
    for r in rows if (r["ch"], r["block"]) in LOSSES_R1]
(R2 / "results.json").write_text(json.dumps(out, indent=1) + "\n")
for who in [k for k in out if k != "round1_loss_blocks"]:
    print("== grader", who)
    for arm in ARMS:
        d = dict(out[who][arm]); bad = d.pop("bad_blocks")
        print(arm, d)
        for b in bad:
            print("   ", b)
print("round-1 loss blocks:")
for x in out["round1_loss_blocks"]:
    print("  ", x)
