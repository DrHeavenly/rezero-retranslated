"""Round 2 builders. `python3 build.py check` makes checker packets; `python3 build.py assess` makes grading packets."""
import json, random, shutil, sys
from pathlib import Path

R2 = Path(__file__).resolve().parent
STUDY = R2.parent
CHAPTERS = ["arc07_ch025", "arc08_ch044", "arc09_ch001", "arc10_ch003"]
B = lambda p: Path(p).read_text(encoding="utf-8").strip("\n").split("\n\n")


def changed(a, b):
    return [i for i in range(len(a)) if a[i].strip() != b[i].strip()]


def check(chs=None):
    for ch in chs or CHAPTERS:
        src = R2 / "packets" / ch / "review"
        d = R2 / "packets" / ch / "check"
        d.mkdir(parents=True, exist_ok=True)
        jp, dr, rv = B(src / "source_jp.md"), B(src / "draft.md"), B(src / "reviewed.md")
        assert len(rv) == len(dr), ch
        for f in ["source_jp.md", "reviewed.md", "references.md", "output.md"]:
            shutil.copy(src / f, d / f)
        shutil.copy(src / "draft.md", d / "input_en.md")
        shutil.copy(R2 / "CHECKER_PROFILE_v3.md", d / "CHECK_INSTRUCTIONS.md")
        idx = changed(dr, rv)
        out = [f"# Changed blocks — {len(idx)}\n"]
        for i in idx:
            out.append(f"## Block {i}\n")
            for j in range(max(0, i - 1), min(len(jp), i + 2)):
                out.append(f"{'**JP**' if j == i else f'JP [{j}]'}: {jp[j].strip()}\n")
            out.append(f"**Input EN**: {dr[i].strip()}\n\n**Reviewed EN**: {rv[i].strip()}\n")
        (d / "changes.md").write_text("\n".join(out), encoding="utf-8")
        print(ch, len(idx))


def assess(chs=None, graders=("opus", "sol")):
    kf = R2 / "private" / "assessment-keys.json"; df = R2 / "diffs.json"
    keys = json.loads(kf.read_text()) if kf.exists() else {}
    diffs = json.loads(df.read_text()) if df.exists() else {}
    for ch in chs or CHAPTERS:
        p1 = STUDY / "packets" / ch / "sol"
        jp, dr = B(p1 / "source_jp.md"), B(p1 / "draft.md")
        v = {"r1": B(p1 / "reviewed.md"), "r2": B(R2 / "packets" / ch / "check" / "final.md"),
             "r2r": B(R2 / "packets" / ch / "review" / "reviewed.md")}
        assert all(len(x) == len(dr) for x in v.values()), ch
        diffs[ch] = {k: changed(dr, x) for k, x in v.items()}
        pool = sorted(set().union(*diffs[ch].values()))
        rng = random.Random(f"r3-{ch}")
        keys.setdefault(ch, {})
        for who in graders:
            arms = ["r1", "r2", "r2r"]
            rng.shuffle(arms)
            labels = {chr(65 + i): a for i, a in enumerate(arms)}
            keys[ch][who] = labels
            d = R2 / "assess" / ch / who
            if d.exists():
                shutil.rmtree(d)
            d.mkdir(parents=True)
            for f in ["source_jp.md", "references.md", "output.md"]:
                shutil.copy(p1 / f, d / f)
            shutil.copy(p1 / "draft.md", d / "input_en.md")
            shutil.copy(STUDY / "ASSESSOR_PROFILE.md", d / "ASSESSMENT_INSTRUCTIONS.md")
            out = [f"# Items to assess — {len(pool)} blocks\n"]
            for n, i in enumerate(pool, 1):
                out.append(f"## I{n:03d} — block {i}\n")
                for j in range(max(0, i - 1), min(len(jp), i + 2)):
                    out.append(f"{'**JP**' if j == i else f'JP [{j}]'}: {jp[j].strip()}\n")
                out.append(f"**Input EN**: {dr[i].strip()}\n")
                for lab, a in labels.items():
                    t = v[a][i]
                    out.append(f"**{lab}**{' (unchanged)' if t.strip() == dr[i].strip() else ''}: {t.strip()}\n")
                out.append("")
            (d / "items.md").write_text("\n".join(out), encoding="utf-8")
        print(ch, {k: len(x) for k, x in diffs[ch].items()}, "pool", len(pool))
    (R2 / "private").mkdir(exist_ok=True)
    (R2 / "private" / "assessment-keys.json").write_text(json.dumps(keys, indent=1))
    (R2 / "diffs.json").write_text(json.dumps(diffs, indent=1))


{"check": lambda: check(sys.argv[2:]), "assess": lambda: assess(sys.argv[2:], ("opus",))}[sys.argv[1]]()
