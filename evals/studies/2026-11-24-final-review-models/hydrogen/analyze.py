"""Score Hydrogen vs Sol on the side-by-side blind assessments (Opus and Hydrogen graders).
Writes hydrogen/results.json."""
import json
from collections import Counter
from pathlib import Path

H = Path(__file__).resolve().parent
STUDY = H.parent
CHAPTERS = ["arc07_ch025", "arc08_ch044", "arc09_ch001", "arc10_ch003"]
ARMS, ASSESSORS = ["hydrogen", "sol"], ["opus", "hydrogen"]
DEF, FIX = ("major", "minor"), ("fixes", "partial")
plants = json.loads((STUDY / "private/plants.json").read_text())["plants"]
canary = {(p["chapter"], p["para"]) for p in plants}
keys = json.loads((H / "private/assessment-keys.json").read_text())
diffs = json.loads((H / "diffs.json").read_text())

R = {}   # (who, ch, block) -> {"def": fid, "arm": rating}
cov = {}
for ch in CHAPTERS:
    for who in ASSESSORS:
        a = json.loads((H / "assess" / ch / who / "assessment.json").read_text())
        cov[f"{ch}/{who}"] = a.get("coverage")
        for it in a["items"]:
            d = {"def": it["input_defect"].get("fidelity")}
            for L, v in it["versions"].items():
                if L in keys[ch][who]:
                    d[keys[ch][who][L]] = v.get("rating")
            R[(who, ch, it["block"])] = d

pool = [(ch, b) for ch in CHAPTERS for b in diffs[ch]["pooled_blocks"] if (ch, b) not in canary]
changed = {arm: {(ch, b) for ch in CHAPTERS for b in diffs[ch][arm]["changed"]} for arm in ARMS}
res = {"coverage": cov, "pooled_noncanary_blocks": len(pool), "by_grader": {}, "both_graders": {}}
for who in ASSESSORS:
    defects = {k for k in pool if R.get((who, *k), {}).get("def") in DEF}
    g = {"defects_in_pool": len(defects)}
    for arm in ARMS:
        ch_nat = [k for k in pool if k in changed[arm]]
        c = Counter(R[(who, *k)].get(arm) for k in ch_nat)
        g[arm] = {"blocks_changed_noncanary": len(ch_nat),
                  "defects_fixed_or_partial": len([k for k in defects if R[(who, *k)].get(arm) in FIX]),
                  "fully_fixed": len([k for k in defects if R[(who, *k)].get(arm) == "fixes"]),
                  "improves": c["improves"], "neutral": c["neutral"], "worse": c["worse"], "error": c["error"],
                  "flagged": sorted(f"{a}:{b}={R[(who, a, b)].get(arm)}" for a, b in ch_nat
                                    if R[(who, a, b)].get(arm) in ("worse", "error"))}
    res["by_grader"][who] = g
both_def = {k for k in pool if all(R.get((w, *k), {}).get("def") in DEF for w in ASSESSORS)}
res["both_graders"]["defects"] = len(both_def)
for arm in ARMS:
    res["both_graders"][arm] = {
        "defects_fixed": len([k for k in both_def if all(R[(w, *k)].get(arm) in FIX for w in ASSESSORS)]),
        "improves": len([k for k in pool if k in changed[arm] and all(R[(w, *k)].get(arm) == "improves" for w in ASSESSORS)]),
        "error_or_worse": len([k for k in pool if k in changed[arm] and all(R[(w, *k)].get(arm) in ("worse", "error") for w in ASSESSORS)])}
res["per_chapter"] = {ch: {w: {arm: len([b for b in diffs[ch]["pooled_blocks"] if (ch, b) not in canary
                                         and R[(w, ch, b)].get("def") in DEF and R[(w, ch, b)].get(arm) in FIX])
                               for arm in ARMS} for w in ASSESSORS} for ch in CHAPTERS}
res["canaries_touched"] = {ch: {k: v["changed"] for k, v in diffs[ch]["hydrogen"]["canaries"].items()} for ch in CHAPTERS}
(H / "results.json").write_text(json.dumps(res, indent=1) + "\n")
print(json.dumps(res, indent=1))
