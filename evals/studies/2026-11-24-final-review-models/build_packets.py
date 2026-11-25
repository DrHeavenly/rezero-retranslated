"""Build frozen reviewer packets: planted English, Japanese, aligned aid, profiles."""
import hashlib, json, shutil
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]
STUDY = Path(__file__).resolve().parent
CHAPTERS = {"arc07_ch025": "7", "arc08_ch044": "8", "arc09_ch001": "9", "arc10_ch003": "10"}
ARMS = ["neon", "sol", "opus"]
sha = lambda p: hashlib.sha256(Path(p).read_bytes()).hexdigest()
plants = json.loads((STUDY / "private/plants.json").read_text())["plants"]
frozen = {"reviewer_profile": sha(STUDY / "REVIEWER_PROFILE.md"), "plants": sha(STUDY / "private/plants.json"), "chapters": {}}
for ch, arc in CHAPTERS.items():
    src = ROOT / f"raws_jp/arc_{arc}/{ch}_jp.md"
    fin = ROOT / f"final_chapters/arc_{arc}/{ch}_final.md"
    run = ROOT / f"evals/runs/R20261124-review-{ch}"
    en = fin.read_text(encoding="utf-8").split("\n\n")
    jp = src.read_text(encoding="utf-8").split("\n\n")
    assert len(en) == len(jp), ch
    for k in [p for p in plants if p["chapter"] == ch]:
        b = en[k["para"]]
        assert b.count(k["before"]) == 1, (k["id"], b)
        en[k["para"]] = b.replace(k["before"], k["after"])
    planted = "\n\n".join(en)
    aligned = "\n\n".join(f"[{i}] JP: {j.strip()}\n[{i}] EN: {e.strip()}" for i, (j, e) in enumerate(zip(jp, en))) + "\n"
    rec = {"source": str(src.relative_to(ROOT)), "source_sha256": sha(src), "final": str(fin.relative_to(ROOT)),
           "final_sha256": sha(fin), "run": str(run.relative_to(ROOT)), "blocks": len(jp), "packets": {}}
    for arm in ARMS:
        d = STUDY / "packets" / ch / arm
        if d.exists(): shutil.rmtree(d)
        d.mkdir(parents=True)
        shutil.copy(src, d / "source_jp.md")
        (d / "draft.md").write_text(planted, encoding="utf-8")
        (d / "aligned.md").write_text(aligned, encoding="utf-8")
        shutil.copy(run / "references.md", d / "references.md")
        shutil.copy(run / "profiles/output.md", d / "output.md")
        shutil.copy(STUDY / "REVIEWER_PROFILE.md", d / "REVIEW_INSTRUCTIONS.md")
        rec["packets"][arm] = {f.name: sha(f) for f in sorted(d.iterdir())}
    frozen["chapters"][ch] = rec
(STUDY / "frozen-inputs.json").write_text(json.dumps(frozen, indent=1) + "\n")
print("ok")
