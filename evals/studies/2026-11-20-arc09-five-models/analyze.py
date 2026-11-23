"""Validate blinded results and compute paired chapter-level comparisons."""
from collections import Counter
import csv
from itertools import combinations
import json
from pathlib import Path
from statistics import mean

from build_judge_packets import sha, stripped_response, write_json

STUDY = Path(__file__).resolve().parent
METRICS = {"fidelity": 0.6, "english": 0.2, "voice": 0.1, "completeness": 0.1}
RANKED = {"translation", "partial", "nontranslation"}


def read_json(path):
    return json.loads(path.read_text())


def comparison(rows, a, b, *, outside_only=False):
    observations = {}
    for row in rows:
        if row["rank"] is None or row["model"] not in (a, b):
            continue
        if outside_only and row["judge"] in (a, b):
            continue
        observations.setdefault((row["chapter"], row["judge"]), {})[row["model"]] = row
    shared = [pair for pair in observations.values() if pair.keys() == {a, b}]
    counts = Counter(a if p[a]["rank"] < p[b]["rank"] else b for p in shared)
    return {
        "models": [a, b],
        "paired_judgments": len(shared),
        "rank_wins": {a: counts[a], b: counts[b]},
        "mean_score_difference_a_minus_b": (
            round(mean(p[a]["overall"] - p[b]["overall"] for p in shared), 4) if shared else None
        ),
    }


def audit(root, config):
    rows, quote_issues, score_rounding = [], [], []
    for chapter, case in config["chapters"].items():
        chapter_dir = root / chapter
        assert sha((chapter_dir / "writer-prompt.txt").read_bytes()) == case["prompt_sha256"]
        frozen = read_json(chapter_dir / "candidate-freeze.json")
        key = read_json(chapter_dir / "private-judge-key.json")
        for slot, entry in key.items():
            packet = chapter_dir / "council" / slot
            source = packet.joinpath("source.md").read_bytes()
            assert sha(source) == case["source_sha256"], (chapter, slot)
            scores = read_json(packet / "scores.json")
            assert scores["full_read"] is True
            assert packet.joinpath("assessment.md").stat().st_size > 0
            candidates = scores["candidates"]
            assert candidates.keys() == entry["labels"].keys()
            ranking = scores["ranking"]
            assert set(ranking) == {label for label, score in candidates.items() if score["status"] in RANKED}
            assert len(ranking) == len(set(ranking))
            for i, label in enumerate(ranking, 1):
                assert candidates[label]["rank"] == i, (chapter, slot, label)
            assert all(
                candidates[first]["overall"] >= candidates[second]["overall"]
                for first, second in zip(ranking, ranking[1:])
            ), (chapter, slot, "rank out of score order")
            for label, model in entry["labels"].items():
                record = frozen[model]
                score = candidates[label]
                location = (chapter, slot, label)
                status = score["status"]
                assert status in RANKED | {"unavailable"}, location
                if status == "unavailable":
                    assert record["status"] == "unavailable", location
                    assert all(score.get(metric) is None for metric in (*METRICS, "overall", "rank")), location
                    derived = None
                else:
                    raw = chapter_dir / "writers" / model / "response.txt"
                    assert sha(raw.read_bytes()) == record["response_sha256"], location
                    draft = packet.joinpath(f"{label}.md").read_bytes()
                    assert sha(draft) == record["candidate_sha256"], location
                    assert stripped_response(raw.read_bytes())[0] == draft, location
                    assert all(0 <= score[metric] <= 10 for metric in (*METRICS, "overall")), location
                    derived = round(sum(score[metric] * weight for metric, weight in METRICS.items()), 2)
                    if score["overall"] != derived:
                        score_rounding.append({
                            "location": "/".join(location), "model": model,
                            "reported": score["overall"], "computed": derived,
                            "rounding_compatible": abs(score["overall"] - derived) <= 0.05001,
                        })
                    if status == "nontranslation":
                        assert derived == 0, location
                    else:
                        assert len(score["observations"]) >= 3, location
                        for observation in score["observations"]:
                            assert observation["kind"] in {"defect", "defensible", "uncertain", "preference", "strength"}
                            for side, text in (("jp", source.decode()), ("en", draft.decode())):
                                if not observation[side] or observation[side] not in text:
                                    quote_issues.append({
                                        "location": "/".join(location), "model": model, "side": side,
                                        "kind": observation["kind"], "quote": observation[side],
                                    })
                rows.append({
                    "chapter": chapter, "judge": entry["judge"], "model": model, "label": label,
                    "status": status, "rank": score.get("rank"),
                    **{metric: score.get(metric) for metric in METRICS},
                    "overall": derived, "judge_reported_overall": score.get("overall"),
                })
    return rows, quote_issues, score_rounding


def analyze(root=STUDY):
    config = read_json(root / "frozen-inputs.json")
    rows, quote_issues, score_rounding = audit(root, config)
    results = {}
    for model in config["writers"]:
        model_rows = [row for row in rows if row["model"] == model and row["overall"] is not None]
        chapters = {}
        for name in config["chapters"]:
            chapter_rows = [row for row in model_rows if row["chapter"] == name]
            if len(chapter_rows) == len(config["judges"]):
                chapters[name] = {
                    metric: round(mean(row[metric] for row in chapter_rows), 4)
                    for metric in (*METRICS, "overall", "rank")
                }
        metrics = {
            metric: round(mean(values[metric] for values in chapters.values()), 4)
            for metric in (*METRICS, "overall", "rank")
        } if chapters else None
        results[model] = {
            "chapters_scored": len(chapters), "chapter_means": chapters, "mean_on_scored_chapters": metrics,
            "full_sample_mean": metrics if len(chapters) == len(config["chapters"]) else None,
            "status_counts": dict(Counter(row["status"] for row in rows if row["model"] == model)),
        }

    judge_means = {}
    for judge in config["judges"]:
        judge_means[judge] = {}
        for model in config["writers"]:
            observed = [
                row for row in rows
                if row["judge"] == judge and row["model"] == model and row["overall"] is not None
            ]
            judge_means[judge][model] = {
                "scored": len(observed),
                "overall": round(mean(row["overall"] for row in observed), 4) if observed else None,
                "firsts": sum(row["rank"] == 1 for row in observed),
            }

    pairs = list(combinations(config["writers"], 2))
    payload = {
        "chapter_count": len(config["chapters"]), "judges": config["judges"], "results": results,
        "judge_means": judge_means,
        "head_to_head": [comparison(rows, a, b) for a, b in pairs],
        "head_to_head_outside_models_only": [comparison(rows, a, b, outside_only=True) for a, b in pairs],
        "nonverbatim_quotes": quote_issues,
        "reported_score_differences": score_rounding,
    }
    write_json(root / "results.json", payload)
    with (root / "scores.csv").open("w", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
    return payload


if __name__ == "__main__":
    result = analyze()
    for model, value in result["results"].items():
        print(model, value["chapters_scored"], value["mean_on_scored_chapters"])
    print("Exact-quotation mismatches:", len(result["nonverbatim_quotes"]))
    print("Score differences beyond rounding:", sum(not v["rounding_compatible"] for v in result["reported_score_differences"]))
