"""Prepare, freeze and analyze the new-model comparison. Reuses the November 20 tooling."""
import json, random, shutil, sys
from itertools import combinations
from pathlib import Path
from statistics import mean

ROUND = Path(__file__).resolve().parent
ORIGINAL = ROUND.parent / "2026-11-20-arc09-five-models"
sys.path.insert(0, str(ORIGINAL))
import csv
from analyze import METRICS, audit, read_json
from build_judge_packets import ROOT, mechanical, sha, stripped_response, write_json

CHAPTERS = ["ch007", "ch028", "ch047"]
BASE = "sol-6-2-high"
WRITERS = [BASE, "astra-6-3-low", "opus-5-6-low", "sonnet-5-6-medium"]
JUDGES = ["astra-6-3-medium", "opus-5-6-medium", "sol-6-2-high"]
MODEL = {n: n.rsplit("-", 1)[0] for n in WRITERS + JUDGES}


def use_round_two():
    """Switch to the five-way round: round 1 drafts byte for byte plus Gemini Helium."""
    global ROUND, WRITERS
    first = ROUND
    ROUND = first / "five-way"
    WRITERS = [*WRITERS, "helium-high"]
    MODEL["helium-high"] = "helium"
    if ROUND.exists():
        return
    config = read_json(first / "frozen-inputs.json")
    config["writers"] = WRITERS
    folders = read_json(first / "writer-folders-helium.json")
    for ch in CHAPTERS:
        for m in WRITERS:
            target = ROUND / ch / "writers" / m
            target.mkdir(parents=True)
            if m == "helium-high":
                shutil.copyfile(Path(folders[f"{ch}/{m}"]) / "response.txt", target / "response.txt")
            else:
                raw = (first / ch / "writers" / m / "response.txt").read_bytes()
                assert sha(raw) == read_json(first / ch / "candidate-freeze.json")[m]["response_sha256"]
                (target / "response.txt").write_bytes(raw)
        shutil.copyfile(first / ch / "writer-prompt.txt", ROUND / ch / "writer-prompt.txt")
    write_json(ROUND / "frozen-inputs.json", config)


def prepare(work):
    old = read_json(ORIGINAL / "frozen-inputs.json")["chapters"]
    config = {"chapters": {}, "writers": WRITERS, "judges": JUDGES}
    folders = {}
    names = [f"w{n}" for n in random.SystemRandom().sample(range(100, 999), 9)]
    for ch in CHAPTERS:
        case = ROUND / ch
        prompt = (ORIGINAL / ch / "writer-prompt.txt").read_bytes()
        assert sha(prompt) == old[ch]["prompt_sha256"]
        assert sha((ROOT / old[ch]["source"]).read_bytes()) == old[ch]["source_sha256"]
        config["chapters"][ch] = old[ch]
        for m in WRITERS:
            (case / "writers" / m).mkdir(parents=True)
        case.joinpath("writer-prompt.txt").write_bytes(prompt)
        raw = (ORIGINAL / ch / "writers" / BASE / "response.txt").read_bytes()
        assert sha(raw) == read_json(ORIGINAL / ch / "candidate-freeze.json")[BASE]["response_sha256"]
        (case / "writers" / BASE / "response.txt").write_bytes(raw)
        for m in WRITERS[1:]:
            d = work / names.pop()
            d.mkdir()
            d.joinpath("prompt.txt").write_bytes(prompt)
            folders[f"{ch}/{m}"] = str(d)
    write_json(ROUND / "frozen-inputs.json", config)
    write_json(ROUND / "writer-folders.json", folders)
    print(json.dumps(folders, indent=1))


def freeze(work):
    captured = ROUND.name == "five-way"
    folders = {} if captured else read_json(ROUND / "writer-folders.json")
    config = read_json(ROUND / "frozen-inputs.json")
    instructions = (ORIGINAL / "judge-instructions.md").read_text() + (
        "\nThe requested English heading was `# Chapter N — Title`. "
        "Assess the translated title and chapter number under that format.\n")
    ROUND.joinpath("judge-instructions.md").write_text(instructions)
    names = [f"j{n}" for n in random.SystemRandom().sample(
        [n for n in range(100, 999) if not (work / f"j{n}").exists()], 9)]
    judge_folders = {}
    for ch in CHAPTERS:
        case = ROUND / ch
        source = (ROOT / config["chapters"][ch]["source"]).read_bytes()
        assert sha(source) == config["chapters"][ch]["source_sha256"]
        drafts, records = {}, {}
        for m in WRITERS:
            target = case / "writers" / m / "response.txt"
            if m != BASE and not captured:
                shutil.copyfile(Path(folders[f"{ch}/{m}"]) / "response.txt", target)
            raw = target.read_bytes()
            drafts[m], fence = stripped_response(raw)
            assert drafts[m].strip()
            records[m] = {
                "response_sha256": sha(raw), "candidate_sha256": sha(drafts[m]), "outer_fence_removed": fence,
                "mechanical": mechanical(source.decode(), drafts[m].decode(), f"arc09_{ch}_final.md")}
        key = {}
        for i, judge in enumerate(JUDGES, 1):
            slot = f"slot-{i}"
            rng = random.SystemRandom()
            shuffled = rng.sample(WRITERS, len(WRITERS))
            labels = dict(zip("ABCDE", shuffled))
            packet = work / names.pop()
            packet.mkdir()
            packet.joinpath("source.md").write_bytes(source)
            packet.joinpath("instructions.md").write_text(instructions)
            for label, m in labels.items():
                packet.joinpath(f"{label}.md").write_bytes(drafts[m])
            write_json(packet / "presentation.json",
                       [{"label": x, "file": f"{x}.md"} for x in rng.sample(list(labels), len(labels))])
            key[slot] = {"judge": judge, "labels": labels}
            judge_folders[f"{ch}/{slot}"] = {"judge": judge, "folder": str(packet)}
        write_json(case / "candidate-freeze.json", records)
        write_json(case / "private-judge-key.json", key)
        for m, r in records.items():
            c = r["mechanical"]
            print(ch, m, f'{c["english_body_units"]}/{c["source_body_units"]}', "fence" if r["outer_fence_removed"] else "",
                  len(drafts[m].decode().split()), "words", {e["check"] for e in c["errors"]})
    write_json(ROUND / "judge-folders.json", judge_folders)
    print(json.dumps(judge_folders, indent=1))


def collect():
    for name, entry in read_json(ROUND / "judge-folders.json").items():
        ch, slot = name.split("/")
        shutil.copytree(entry["folder"], ROUND / ch / "council" / slot)


def compare(rows, a, b, judges):
    cells = {}
    for r in rows:
        if r["model"] in (a, b) and r["judge"] in judges:
            cells.setdefault((r["chapter"], r["judge"]), {})[r["model"]] = r
    diffs = {f"{c}/{j}": round(p[a]["overall"] - p[b]["overall"], 2) for (c, j), p in cells.items()}
    return {"judges": judges, "wins": {a: sum(p[a]["rank"] < p[b]["rank"] for p in cells.values()),
                                       b: sum(p[b]["rank"] < p[a]["rank"] for p in cells.values())},
            "mean_difference": round(mean(diffs.values()), 3), "differences": diffs}


def analyze():
    config = read_json(ROUND / "frozen-inputs.json")
    rows, quotes, rounding = audit(ROUND, config)
    avg = lambda key, **f: round(mean(r[key] for r in rows if all(r[k] == v for k, v in f.items())), 3)
    keys = [*METRICS, "overall", "rank"]
    results = {m: {"mean": {k: avg(k, model=m) for k in keys},
                   "by_chapter": {c: avg("overall", model=m, chapter=c) for c in CHAPTERS},
                   "by_judge": {j: avg("overall", model=m, judge=j) for j in JUDGES},
                   "rank_by_judge": {j: avg("rank", model=m, judge=j) for j in JUDGES},
                   "firsts": sum(r["rank"] == 1 for r in rows if r["model"] == m)} for m in WRITERS}
    pairs = {}
    for a, b in combinations(WRITERS, 2):
        outside = [j for j in JUDGES if MODEL[j] not in (MODEL[a], MODEL[b])]
        pairs[f"{b} vs {a}"] = {"all": compare(rows, b, a, JUDGES), "outside_models_only": compare(rows, b, a, outside),
                                "per_judge": {j: compare(rows, b, a, [j])["mean_difference"] for j in JUDGES}}
    write_json(ROUND / "results.json", {"results": results, "pairs": pairs, "nonverbatim_quotes": quotes,
                                        "reported_score_differences": rounding})
    with (ROUND / "scores.csv").open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]))
        w.writeheader()
        w.writerows(rows)
    print(json.dumps({"results": results, "pairs": pairs, "quote_issues": len(quotes),
                      "rounding": rounding}, indent=1, ensure_ascii=False))


if __name__ == "__main__":
    command = sys.argv[1]
    if sys.argv[-1] == "--five-way":
        use_round_two()
    {"prepare": lambda: prepare(Path(sys.argv[2])), "freeze": lambda: freeze(Path(sys.argv[2])),
     "collect": collect, "analyze": analyze}[command]()
