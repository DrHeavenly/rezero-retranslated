"""Diff Hydrogen's reviewed.md against draft.md and build blind side-by-side assessor packets
(Hydrogen vs round-1 Sol, labels shuffled per chapter and assessor), using the round-1 ASSESSOR_PROFILE.

Usage: python3 hydrogen/build_assessment.py   (from the study folder)
Writes hydrogen/diffs.json, hydrogen/private/assessment-keys.json and hydrogen/assess/<chapter>/<assessor>/.
"""
import hashlib, json, random, shutil
from pathlib import Path

H = Path(__file__).resolve().parent
STUDY = H.parent
CHAPTERS = ["arc07_ch025", "arc08_ch044", "arc09_ch001", "arc10_ch003"]
ARMS = ["hydrogen", "sol"]
ASSESSORS = ["opus", "hydrogen"]
SEED = 20261125
blocks = lambda p: p.read_text(encoding="utf-8").strip("\n").split("\n\n")
plants = json.loads((STUDY / "private/plants.json").read_text())["plants"]
diffs, keys = {}, {}
for ch in CHAPTERS:
    base = STUDY / "packets" / ch
    draft, jp = blocks(base / "hydrogen" / "draft.md"), blocks(base / "hydrogen" / "source_jp.md")
    versions, rec = {}, {}
    for arm in ARMS:
        r = base / arm / "reviewed.md"
        rb = blocks(r)
        assert len(rb) == len(draft), (ch, arm, len(rb), len(draft))
        versions[arm] = rb
        rec[arm] = {"sha256": hashlib.sha256(r.read_bytes()).hexdigest(),
                    "changed": [i for i in range(len(draft)) if rb[i].strip() != draft[i].strip()]}
    rec["hydrogen"]["canaries"] = {k["id"]: {"para": k["para"],
        "changed": versions["hydrogen"][k["para"]].strip() != draft[k["para"]].strip(),
        "reviewed": versions["hydrogen"][k["para"]].strip()} for k in plants if k["chapter"] == ch}
    pooled = sorted(set(rec["hydrogen"]["changed"]) | set(rec["sol"]["changed"]))
    rec["pooled_blocks"] = pooled
    diffs[ch] = rec
    rng = random.Random(f"{SEED}-{ch}")
    keys[ch] = {}
    for who in ASSESSORS:
        arms = ARMS[:]; rng.shuffle(arms)
        labels = {chr(65 + i): a for i, a in enumerate(arms)}
        keys[ch][who] = labels
        out = H / "assess" / ch / who
        if out.exists(): shutil.rmtree(out)
        out.mkdir(parents=True)
        for f in ["source_jp.md", "references.md", "output.md"]:
            shutil.copy(base / "hydrogen" / f, out / f)
        shutil.copy(base / "hydrogen" / "draft.md", out / "input_en.md")
        shutil.copy(STUDY / "ASSESSOR_PROFILE.md", out / "ASSESSMENT_INSTRUCTIONS.md")
        lines = [f"# Items to assess — {len(pooled)} blocks\n"]
        for n, i in enumerate(pooled, 1):
            lines.append(f"## I{n:03d} — block {i}\n")
            for j in range(max(0, i - 1), min(len(jp), i + 2)):
                lines.append(f"{'**JP**' if j == i else f'JP [{j}]'}: {jp[j].strip()}\n")
            lines.append(f"**Input EN**: {draft[i].strip()}\n")
            for lab, a in labels.items():
                v = versions[a][i]
                mark = " (unchanged)" if v.strip() == draft[i].strip() else ""
                lines.append(f"**{lab}**{mark}: {v.strip()}\n")
            lines.append("")
        (out / "items.md").write_text("\n".join(lines), encoding="utf-8")
(H / "diffs.json").write_text(json.dumps(diffs, indent=1, ensure_ascii=False) + "\n")
(H / "private").mkdir(exist_ok=True)
(H / "private/assessment-keys.json").write_text(json.dumps(keys, indent=1) + "\n")
for ch, r in diffs.items():
    print(ch, "hydrogen", len(r["hydrogen"]["changed"]), "sol", len(r["sol"]["changed"]), "pooled", len(r["pooled_blocks"]),
          "canaries touched", sum(v["changed"] for v in r["hydrogen"]["canaries"].values()))
