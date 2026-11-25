"""Unblind assessments and compute per-arm results. Writes results.json and prints tables."""
import json
from collections import Counter, defaultdict
from pathlib import Path

STUDY = Path(__file__).resolve().parent
CHAPTERS = ["arc07_ch025", "arc08_ch044", "arc09_ch001", "arc10_ch003"]
ARMS = ["neon", "sol", "opus"]
ASSESSORS = ["neon", "sol", "opus"]
GOOD = {"fixes", "partial", "improves"}
BAD = {"worse", "error"}

keys = json.loads((STUDY / "private/assessment-keys.json").read_text())
diffs = json.loads((STUDY / "diffs.json").read_text())
plants = json.loads((STUDY / "private/plants.json").read_text())["plants"]
canary_blocks = {(p["chapter"], p["para"]) for p in plants}

# rows: (chapter, block, assessor, arm, changed, rating, input_fidelity, input_english)
rows, coverage = [], {}
for ch in CHAPTERS:
    for who in ASSESSORS:
        f = STUDY / "assess" / ch / who / "assessment.json"
        if not f.exists():
            coverage[f"{ch}/{who}"] = "missing"
            continue
        a = json.loads(f.read_text())
        coverage[f"{ch}/{who}"] = a.get("coverage")
        lab = keys[ch][who]
        for it in a["items"]:
            b = it["block"]
            d = it.get("input_defect", {})
            for L, v in it.get("versions", {}).items():
                arm = lab.get(L)
                if not arm:
                    continue
                changed = b in diffs[ch][arm]["changed"]
                rows.append(dict(ch=ch, block=b, who=who, arm=arm, changed=changed, rating=v.get("rating"),
                                 fid=d.get("fidelity"), eng=bool(d.get("english")),
                                 canary=(ch, b) in canary_blocks))


def per_assessor(filter_fn=lambda r: True):
    out = defaultdict(lambda: defaultdict(Counter))
    for r in rows:
        if filter_fn(r):
            out[r["who"]][r["arm"]][r["rating"]] += 1
    return out


def majority(arm, pred, exclude_self=False, natural_only=True):
    """Blocks where a majority of (eligible) assessors' ratings of `arm` satisfy pred."""
    by = defaultdict(list)
    for r in rows:
        if r["arm"] != arm or (natural_only and r["canary"]):
            continue
        if exclude_self and r["who"] == arm:
            continue
        by[(r["ch"], r["block"])].append(r)
    hits = []
    for k, rs in by.items():
        n = len(rs)
        if n and sum(pred(r) for r in rs) * 2 > n:
            hits.append(k)
    return hits


def defect_blocks(exclude=None, natural_only=True):
    """Blocks a majority of assessors (optionally excluding one) judge to have an input fidelity defect."""
    by = defaultdict(dict)
    for r in rows:
        if exclude and r["who"] == exclude:
            continue
        if natural_only and r["canary"]:
            continue
        by[(r["ch"], r["block"])][r["who"]] = r["fid"] in ("major", "minor")
    return {k for k, v in by.items() if v and sum(v.values()) * 2 > len(v)}


results = {"coverage": coverage, "arms": {}}
for arm in ARMS:
    res = {}
    for excl in (False, True):
        tag = "excluding_self" if excl else "all_assessors"
        dset = defect_blocks(exclude=arm if excl else None)
        fixed = set(majority(arm, lambda r: r["rating"] in ("fixes", "partial"), excl))
        full = set(majority(arm, lambda r: r["rating"] == "fixes", excl))
        improves = set(majority(arm, lambda r: r["changed"] and r["rating"] == "improves", excl))
        harm = set(majority(arm, lambda r: r["changed"] and r["rating"] == "error", excl, natural_only=False))
        worse = set(majority(arm, lambda r: r["changed"] and r["rating"] in BAD, excl, natural_only=False))
        neutral = set(majority(arm, lambda r: r["changed"] and r["rating"] == "neutral", excl))
        changed_nat = {(ch, b) for ch in CHAPTERS for b in diffs[ch][arm]["changed"] if (ch, b) not in canary_blocks}
        res[tag] = {
            "natural_defect_blocks_in_pool": len(dset),
            "defects_fixed_or_partial": len(fixed & dset),
            "defects_fully_fixed": len(full & dset),
            "english_improved": len(improves),
            "introduced_error": len(harm),
            "worse_or_error": len(worse),
            "neutral_changes": len(neutral & changed_nat),
            "blocks_changed_noncanary": len(changed_nat),
            "error_blocks": sorted(f"{c}:{b}" for c, b in harm),
        }
    res["per_chapter_changed"] = {ch: len(diffs[ch][arm]["changed"]) for ch in CHAPTERS}
    results["arms"][arm] = res

# raw rating counts on changed blocks, per assessor
results["per_assessor_changed"] = {w: {a: dict(c) for a, c in d.items()}
                                   for w, d in per_assessor(lambda r: r["changed"] and not r["canary"]).items()}
results["per_assessor_misses"] = {w: {a: c.get("misses", 0) for a, c in d.items()}
                                  for w, d in per_assessor(lambda r: not r["canary"]).items()}
# self-family check: defects fixed per chapter
results["per_chapter_fixed"] = {arm: {ch: len([k for k in set(majority(arm, lambda r: r["rating"] in ("fixes", "partial")))
                                               & defect_blocks() if k[0] == ch]) for ch in CHAPTERS} for arm in ARMS}
results["per_chapter_defects"] = {ch: len([k for k in defect_blocks() if k[0] == ch]) for ch in CHAPTERS}
(STUDY / "results.json").write_text(json.dumps(results, indent=1) + "\n")

for tag in ("all_assessors", "excluding_self"):
    print(f"\n== {tag}")
    hdr = ["natural_defect_blocks_in_pool", "defects_fixed_or_partial", "defects_fully_fixed", "english_improved",
           "neutral_changes", "worse_or_error", "introduced_error", "blocks_changed_noncanary"]
    print("arm  " + " | ".join(h[:18] for h in hdr))
    for arm in ARMS:
        print(arm.ljust(5), " | ".join(str(results["arms"][arm][tag][h]).rjust(18) for h in hdr))
print("\nper-chapter defects:", results["per_chapter_defects"])
print("per-chapter fixed:", results["per_chapter_fixed"])
print("coverage:", json.dumps(coverage))
print("per-assessor ratings of changed blocks:", json.dumps(results["per_assessor_changed"], indent=0))
print("per-assessor misses:", results["per_assessor_misses"])
