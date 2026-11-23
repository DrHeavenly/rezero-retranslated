"""Freeze and analyze the Neon Tasks extension of the five-model study."""
import argparse
import json
from pathlib import Path
import random
import sys

ROUND = Path(__file__).resolve().parent
ORIGINAL = ROUND.parent
sys.path.insert(0, str(ORIGINAL))
from analyze import analyze, read_json
from build_judge_packets import ROOT, mechanical, run_data, sha, stripped_response, write_json


def freeze(chapter):
    config = read_json(ROUND / "frozen-inputs.json")
    item = config["chapters"][chapter]
    prior = read_json(ORIGINAL / chapter / "candidate-freeze.json")
    source = (ROOT / item["source"]).read_bytes()
    evaluation_run = ROOT / "evals/runs" / f"arc09-six-models-neon-tasks-{chapter}"
    prepared, _ = run_data(evaluation_run)
    case = ROUND / chapter
    prompt = (case / "writer-prompt.txt").read_bytes()
    assert sha(source) == item["source_sha256"] == prepared["source_sha256"]
    assert sha(prompt) == item["prompt_sha256"]
    assert (case / "neon-tasks-prompt.txt").read_bytes().endswith(prompt)

    drafts, evidence = {}, {}
    for model in config["writers"]:
        writer = case / "writers" / model
        response = writer / "response.txt"
        if model == "neon-tasks":
            dispatch = read_json(writer / "dispatch.json")
            assert dispatch["exact_paste"]
            assert any("4 Neon" in line and "(selected)" in line for line in dispatch["selector"])
            assert dispatch["characters"] == len((case / "neon-tasks-prompt.txt").read_text())
        if not response.exists():
            assert model == "neon-tasks"
            blocker = writer / "unavailable.json"
            if not blocker.exists():
                raise SystemExit(f"Waiting for the Task result for {chapter}.")
            drafts[model] = None
            evidence[model] = {"status": "unavailable", "evidence_sha256": sha(blocker.read_bytes())}
            continue
        raw = response.read_bytes()
        candidate, removed = stripped_response(raw)
        assert candidate.strip()
        if model in prior:
            assert sha(raw) == prior[model]["response_sha256"]
            assert sha(candidate) == prior[model]["candidate_sha256"]
        drafts[model] = candidate
        evidence[model] = {
            "response_sha256": sha(raw),
            "candidate_sha256": sha(candidate),
            "outer_fence_removed": removed,
            "mechanical": mechanical(source.decode(), candidate.decode(), Path(prepared["final_path"]).name),
        }

    council = case / "council"
    council.mkdir(exist_ok=False)
    instructions = (ORIGINAL / "judge-instructions.md").read_text()
    instructions += "\nThe requested English heading was `# Chapter N — Title`. Assess the translated title and chapter number under that format.\n"
    key = {}
    for index, judge in enumerate(config["judges"], 1):
        slot = f"slot-{index}"
        rng = random.Random(f"arc09/tasks-extension/{chapter}/{slot}")
        models = list(drafts)
        rng.shuffle(models)
        mapping = dict(zip("ABCDEF", models, strict=True))
        order = list(mapping)
        rng.shuffle(order)
        packet = council / slot
        packet.mkdir()
        packet.joinpath("source.md").write_bytes(source)
        packet.joinpath("instructions.md").write_text(instructions)
        presentation = []
        for label in order:
            draft = drafts[mapping[label]]
            if draft is None:
                presentation.append({"label": label, "status": "unavailable"})
                continue
            filename = f"{label}.md"
            packet.joinpath(filename).write_bytes(draft)
            presentation.append({"label": label, "file": filename})
        write_json(packet / "presentation.json", presentation)
        key[slot] = {"judge": judge, "labels": mapping}
    write_json(case / "candidate-freeze.json", evidence)
    write_json(case / "private-judge-key.json", key)
    print(chapter, {name: record.get("mechanical", {}).get("english_body_units") for name, record in evidence.items()})


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("chapter", choices=["ch007", "ch028", "ch047", "all"])
    args = parser.parse_args()
    if args.chapter == "all":
        data = analyze(ROUND)
        print(json.dumps({name: entry["mean_on_scored_chapters"] for name, entry in data["results"].items()}, indent=2))
    else:
        freeze(args.chapter)
