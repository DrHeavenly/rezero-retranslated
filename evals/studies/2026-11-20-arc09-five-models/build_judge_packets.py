"""Freeze candidate bytes and create independently shuffled judge packets."""
from pathlib import Path
import argparse
import hashlib
import json
import random
import re
import sys

STUDY = Path(__file__).resolve().parent
ROOT = STUDY.parents[2]
sys.path.insert(0, str(ROOT / "tools"))
from translation import mechanical, run_data


def sha(data):
    return hashlib.sha256(data).hexdigest()


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")


def stripped_response(data):
    text = data.decode("utf-8").strip()
    wrapped = re.fullmatch(r"```[^\n]*\n([\s\S]*?)\n```", text)
    result = wrapped[1] if wrapped else text
    return result.encode("utf-8") + b"\n", bool(wrapped)


def freeze(chapter):
    config = json.loads((STUDY / "frozen-inputs.json").read_text())
    case = config["chapters"][chapter]
    case_dir = STUDY / chapter
    source = (ROOT / case["source"]).read_bytes()
    run, _ = run_data(ROOT / case["evaluation_run"])
    assert sha(source) == case["source_sha256"] == run["source_sha256"]
    assert sha((case_dir / "writer-prompt.txt").read_bytes()) == case["prompt_sha256"]

    drafts = {}
    freeze_records = {}
    for name in config["writers"]:
        writer = case_dir / "writers" / name
        path = writer / "response.txt"
        if not path.is_file():
            blocker = writer / "unavailable.json"
            if not blocker.is_file():
                raise SystemExit(f"Awaiting response or recorded blocker: {chapter}/{name}")
            drafts[name] = None
            freeze_records[name] = {"status": "unavailable", "evidence_sha256": sha(blocker.read_bytes())}
            continue
        original = path.read_bytes()
        candidate, wrapper_removed = stripped_response(original)
        if not candidate.strip():
            raise ValueError(f"Empty capture: {chapter}/{name}")
        drafts[name] = candidate
        checks = mechanical(source.decode(), candidate.decode(), Path(run["final_path"]).name)
        freeze_records[name] = {
            "response_sha256": sha(original),
            "candidate_sha256": sha(candidate),
            "outer_fence_removed": wrapper_removed,
            "mechanical": checks,
        }

    destination = case_dir / "council"
    destination.mkdir(exist_ok=False)
    key = {}
    for slot, judge in enumerate(config["judges"], 1):
        rng = random.Random(f"2026-11-20-arc09-five-models/{chapter}/{slot}")
        names = list(drafts)
        rng.shuffle(names)
        labels = dict(zip("ABCDE", names, strict=True))
        order = list(labels)
        rng.shuffle(order)
        packet = destination / f"slot-{slot}"
        packet.mkdir()
        packet.joinpath("source.md").write_bytes(source)
        packet.joinpath("instructions.md").write_bytes((STUDY / "judge-instructions.md").read_bytes())
        presentation = []
        for label in order:
            draft = drafts[labels[label]]
            if draft is None:
                presentation.append({"label": label, "status": "unavailable"})
                continue
            file = f"{label}.md"
            packet.joinpath(file).write_bytes(draft)
            presentation.append({"label": label, "file": file})
        write_json(packet / "presentation.json", presentation)
        key[f"slot-{slot}"] = {"judge": judge, "labels": labels}
    write_json(case_dir / "candidate-freeze.json", freeze_records)
    write_json(case_dir / "private-judge-key.json", key)
    print(chapter, {name: rec.get("mechanical", {}).get("english_body_units") for name, rec in freeze_records.items()})


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("chapter", choices=["ch007", "ch028", "ch047"])
    freeze(parser.parse_args().chapter)
