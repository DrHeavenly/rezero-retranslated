"""Diff each arm's reviewed.md against draft.md and build blind assessor packets.

Usage: python3 build_assessment.py
Writes diffs.json, private/assessment-keys.json and assess/<chapter>/<assessor>/.
"""
import hashlib, json, random, shutil
from pathlib import Path

STUDY = Path(__file__).resolve().parent
CHAPTERS = ["arc07_ch025", "arc08_ch044", "arc09_ch001", "arc10_ch003"]
ARMS = ["neon", "sol", "opus"]
ASSESSORS = ["neon", "sol", "opus"]
SEED = 20261124


def blocks(p):
    return p.read_text(encoding="utf-8").strip("\n").split("\n\n")


def norm(s):
    return s.strip()


diffs, keys = {}, {}
plants = json.loads((STUDY / "private/plants.json").read_text())["plants"]
for ch in CHAPTERS:
    base = STUDY / "packets" / ch
    draft = blocks(base / "neon" / "draft.md")
    jp = blocks(base / "neon" / "source_jp.md")
    versions, rec = {}, {}
    for arm in ARMS:
        r = base / arm / "reviewed.md"
        if not r.exists():
            rec[arm] = {"status": "missing"}
            continue
        rb = blocks(r)
        rec[arm] = {"status": "ok" if len(rb) == len(draft) else "block-count-mismatch",
                    "blocks": len(rb), "sha256": hashlib.sha256(r.read_bytes()).hexdigest()}
        if len(rb) != len(draft):
            continue
        versions[arm] = rb
        rec[arm]["changed"] = [i for i in range(len(draft)) if norm(rb[i]) != norm(draft[i])]
    changed = sorted({i for a in versions for i in rec[a]["changed"]})
    rec["pooled_blocks"] = changed
    rec["canaries"] = {}
    for k in [p for p in plants if p["chapter"] == ch]:
        rec["canaries"][k["id"]] = {a: (norm(versions[a][k["para"]]) != norm(draft[k["para"]])) for a in versions}
    diffs[ch] = rec

    rng = random.Random(f"{SEED}-{ch}")
    keys[ch] = {}
    for who in ASSESSORS:
        arms = list(versions)
        rng.shuffle(arms)
        labels = {chr(65 + i): a for i, a in enumerate(arms)}
        keys[ch][who] = labels
        out = STUDY / "assess" / ch / who
        if out.exists():
            shutil.rmtree(out)
        out.mkdir(parents=True)
        for f in ["source_jp.md", "references.md", "output.md"]:
            shutil.copy(base / "neon" / f, out / f)
        shutil.copy(base / "neon" / "draft.md", out / "input_en.md")
        shutil.copy(STUDY / "ASSESSOR_PROFILE.md", out / "ASSESSMENT_INSTRUCTIONS.md")
        lines = [f"# Items to assess — {len(changed)} blocks\n"]
        for n, i in enumerate(changed, 1):
            lines.append(f"## I{n:03d} — block {i}\n")
            for j in range(max(0, i - 1), min(len(jp), i + 2)):
                tag = "**JP**" if j == i else f"JP [{j}]"
                lines.append(f"{tag}: {jp[j].strip()}\n")
            lines.append(f"**Input EN**: {draft[i].strip()}\n")
            for lab, a in labels.items():
                v = versions[a][i]
                mark = " (unchanged)" if norm(v) == norm(draft[i]) else ""
                lines.append(f"**{lab}**{mark}: {v.strip()}\n")
            lines.append("")
        (out / "items.md").write_text("\n".join(lines), encoding="utf-8")

(STUDY / "diffs.json").write_text(json.dumps(diffs, indent=1) + "\n")
(STUDY / "private/assessment-keys.json").write_text(json.dumps(keys, indent=1) + "\n")
for ch, r in diffs.items():
    print(ch, {a: (r[a]["status"], len(r[a].get("changed", []))) for a in ARMS}, "pooled", len(r["pooled_blocks"]))
