"""prepare | assess | analyze. December 22 build.py with the saved Opus low review and a new diligent Opus low arm."""
import hashlib, json, random, shutil, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
OLD = HERE.parents[1] / "2026-11-24-final-review-models"
DEC22 = HERE.parents[1] / "2026-12-22-final-review-astra-opus"
CHAPTERS = ["arc07_ch025", "arc09_ch001"]
INPUTS = ["REVIEW_INSTRUCTIONS.md", "aligned.md", "draft.md", "output.md", "references.md", "source_jp.md"]
ARMS = ["sol", "opus-low", "opus-low-diligent"]
NEW = ARMS[2:]
blocks = lambda p: Path(p).read_text(encoding="utf-8").strip("\n").split("\n\n")
load = lambda p: json.loads(Path(p).read_text())
save = lambda p, d: Path(p).write_text(json.dumps(d, indent=1, ensure_ascii=False) + "\n")


def folder(work, prefix):
    while True:
        d = work / f"{prefix}{random.SystemRandom().randint(100, 999)}"
        if not d.exists():
            d.mkdir()
            return d


def prepare(work):
    frozen = load(OLD / "round3/frozen-inputs.json")["chapters"]
    where = {}
    for ch in CHAPTERS:
        for arm in NEW:
            d = folder(work, "r")
            for f in INPUTS:
                data = (OLD / "round3/packets" / ch / "review" / f).read_bytes()
                assert hashlib.sha256(data).hexdigest() == frozen[ch][f], (ch, f)
                (d / f).write_bytes(data)
            where[f"{ch}/{arm}"] = str(d)
    save(HERE / "review-folders.json", where)
    print(json.dumps(where, indent=1))


def versions(ch):
    review = OLD / "round3/packets" / ch / "review"
    draft = blocks(review / "draft.md")
    v = {"sol": blocks(review / "reviewed.md")}
    v["opus-low"] = blocks(DEC22 / "reviews" / ch / "opus" / "reviewed.md")
    v.update({a: blocks(HERE / "reviews" / ch / a / "reviewed.md") for a in NEW})
    assert all(len(x) == len(draft) for x in v.values()), {a: len(x) for a, x in v.items()}
    return blocks(review / "source_jp.md"), draft, v


def changed(a, b):
    return [i for i in range(len(a)) if a[i].strip() != b[i].strip()]


def assess(work):
    keys, where = {}, {}
    (HERE / "private").mkdir(exist_ok=True)
    for name, path in load(HERE / "review-folders.json").items():
        d = HERE / "reviews" / name
        d.mkdir(parents=True, exist_ok=True)
        for f in ("reviewed.md", "review.json"):
            shutil.copy(Path(path) / f, d / f)
    for ch in CHAPTERS:
        jp, draft, v = versions(ch)
        diffs = {a: changed(draft, x) for a, x in v.items()}
        pool = sorted(set().union(*diffs.values()))
        keys[ch] = dict(zip("ABC", random.SystemRandom().sample(ARMS, 3)))
        d = folder(work, "g")
        src = OLD / "round3/packets" / ch / "review"
        for f in ("source_jp.md", "references.md", "output.md"):
            shutil.copy(src / f, d / f)
        shutil.copy(src / "draft.md", d / "input_en.md")
        shutil.copy(OLD / "ASSESSOR_PROFILE.md", d / "ASSESSMENT_INSTRUCTIONS.md")
        out = [f"# Items to assess — {len(pool)} blocks\n"]
        for n, i in enumerate(pool, 1):
            out.append(f"## I{n:03d} — block {i}\n")
            for j in range(max(0, i - 1), min(len(jp), i + 2)):
                out.append(f"{'**JP**' if j == i else f'JP [{j}]'}: {jp[j].strip()}\n")
            out.append(f"**Input EN**: {draft[i].strip()}\n")
            for label, a in keys[ch].items():
                same = " (unchanged)" if i not in diffs[a] else ""
                out.append(f"**{label}**{same}: {v[a][i].strip()}\n")
        (d / "items.md").write_text("\n".join(out), encoding="utf-8")
        where[ch] = str(d)
        print(ch, "blocks", len(draft), {a: len(x) for a, x in diffs.items()}, "pool", len(pool))
    save(HERE / "private/assessment-keys.json", keys)
    save(HERE / "grading-folders.json", where)
    print(json.dumps(where, indent=1))


def analyze():
    plants = {(p["chapter"], p["para"]): p for p in load(OLD / "private/plants.json")["plants"] if p["chapter"] in CHAPTERS}
    keys = load(HERE / "private/assessment-keys.json")
    total = {a: {} for a in ARMS}
    per = {ch: {a: {} for a in ARMS} for ch in CHAPTERS}
    bad, canary, missed = [], [], []
    for ch, path in load(HERE / "grading-folders.json").items():
        dst = HERE / "grading" / ch
        dst.mkdir(parents=True, exist_ok=True)
        for f in ("items.md", "assessment.json"):
            shutil.copy(Path(path) / f, dst / f)
        jp, draft, v = versions(ch)
        diffs = {a: set(changed(draft, x)) for a, x in v.items()}
        data = load(dst / "assessment.json")
        pool = set().union(*diffs.values())
        assert {it["block"] for it in data["items"]} == pool, ch
        for it in data["items"]:
            b = it["block"]
            fid = it["input_defect"]["fidelity"]
            for label, r in it["versions"].items():
                a, rating = keys[ch][label], r["rating"]
                if (ch, b) in plants:
                    continue
                names = []
                if fid in ("major", "minor"):
                    names += ["defects", {"fixes": "fixed", "partial": "partial", "misses": "missed"}.get(rating, "other")]
                    if fid == "major":
                        names += ["major", "major_fixed"] if rating == "fixes" else ["major"]
                if b in diffs[a]:
                    names.append("changed")
                    if rating in ("improves", "neutral", "worse", "error"):
                        names.append("chg_" + rating)
                    if rating in ("worse", "error"):
                        bad.append(dict(ch=ch, block=b, arm=a, rating=rating, note=r.get("note"), jp=jp[b], input=draft[b], out=v[a][b]))
                for n in names:
                    for t in (total[a], per[ch][a]):
                        t[n] = t.get(n, 0) + 1
        for (c, b), p in plants.items():
            if c == ch:
                canary.append(dict(id=p["id"], ch=ch, block=b, jp=jp[b], planted=p["after"], original=p["before"],
                                   **{a: x[b] for a, x in v.items()}, touched=[a for a in ARMS if b in diffs[a]]))
    save(HERE / "results.json", {"total": total, "by_chapter": per, "bad": bad, "planted": canary})
    print(json.dumps({"total": total, "by_chapter": per}, indent=1))
    for x in bad: print("\nBAD", json.dumps(x, ensure_ascii=False))
    for x in canary: print("\nPLANT", json.dumps(x, ensure_ascii=False))


if __name__ == "__main__":
    {"prepare": lambda: prepare(Path(sys.argv[2])), "assess": lambda: assess(Path(sys.argv[2])), "analyze": analyze}[sys.argv[1]]()
