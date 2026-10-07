"""Local experiment helper: no production writes or prose on stdout."""
from pathlib import Path
import argparse
import datetime
import hashlib
import json
import os
import re
import shutil
import subprocess

RUN = Path(__file__).resolve().parent
ROOT = RUN.parents[2]


def sha(data):
    return hashlib.sha256(data).hexdigest()


def safe(directory, name):
    if Path(name).name != name or name in {".", ".."}:
        raise ValueError("Artifact must be a basename inside the experimental run")
    return RUN / directory / name


def blocks(path):
    return [p.strip() for p in re.split(r"\n\s*\n", path.read_text().strip()) if p.strip()]


def positions(parts):
    body = [i for i, p in enumerate(parts) if not p.startswith("#") and p != "***"]
    header = next((i for i, p in enumerate(parts) if p.startswith("# ")), None)
    return {**({0: header} if header is not None else {}), **{n: i for n, i in enumerate(body, 1)}}


def gate(names, normalize=False):
    dest = RUN / "scores/mechanical.json"
    rows = json.loads(dest.read_text()) if dest.exists() else {}
    for name in names:
        cand = safe("candidates", name)
        item = cand.stem.split("-")[-1]
        source = RUN / "items" / item / "source.md"
        initial = RUN / "initial" / name
        if not initial.exists():
            shutil.copyfile(cand, initial)
        row = rows.setdefault(name, {})
        for phase in ["initial", "final"]:
            if phase == "initial" and "initial" in row:
                continue
            if phase == "final" and normalize:
                text = cand.read_text()
                changed, count = re.subn(r"(?<=\w)'(?=\w)", "’", text)
                if count:
                    cand.write_text(changed)
                row["word_internal_apostrophes_normalized"] = row.get("word_internal_apostrophes_normalized", 0) + count
            check_path = initial if phase == "initial" else cand
            result = {}
            for label, args in [
                ("structure", ["tools/structure_gate.py", str(source), str(check_path)]),
                ("contract", ["tools/contract.py", str(source), "--check", str(check_path)]),
            ]:
                proc = subprocess.run(["python3", *args], cwd=ROOT, text=True, capture_output=True)
                (RUN / "notes" / f"{cand.stem}-{phase}-{label}.txt").write_text(proc.stdout + proc.stderr)
                result[label] = proc.returncode
            row[phase] = result
        row["initial_sha256"] = sha(initial.read_bytes())
        row["final_sha256"] = sha(cand.read_bytes())
        row["body_paragraphs"] = len(positions(blocks(cand))) - 1
        rows[name] = row
        print(json.dumps({"candidate": name, **row}))
    dest.write_text(json.dumps(rows, indent=2) + "\n")


def patch(base_name, patch_name, output_name):
    base = safe("candidates", base_name)
    data = json.loads(safe("notes", patch_name).read_text())
    if data.get("full_source_comparison_completed") is not True:
        raise ValueError("Patch audit did not attest complete source comparison")
    parts = blocks(base)
    indexes = positions(parts)
    if data.get("body_paragraphs_reviewed") != len(indexes) - 1:
        raise ValueError("Patch audit coverage count mismatch")
    seen = set()
    for change in data["patches"]:
        n = change.get("paragraph", change.get("body_paragraph"))
        if n not in indexes or n in seen:
            raise ValueError("Unknown or duplicate paragraph")
        i = indexes[n]
        if sha(parts[i].encode()) != change["expected_original_sha256"]:
            raise ValueError(f"Original paragraph hash mismatch at {n}")
        replacement = change["replacement"].strip()
        if not replacement or re.search(r"\n\s*\n", replacement):
            raise ValueError("Replacement must remain exactly one paragraph")
        if n == 0 and not replacement.startswith("# "):
            raise ValueError("Heading replacement is not H1")
        if n != 0 and (replacement.startswith("#") or replacement == "***"):
            raise ValueError("Body replacement changed structural kind")
        seen.add(n)
    for change in data["patches"]:
        n = change.get("paragraph", change.get("body_paragraph"))
        parts[indexes[n]] = change["replacement"].strip()
    output = safe("candidates", output_name)
    if not data["patches"]:
        shutil.copyfile(base, output)
    else:
        output.write_text("\n\n".join(parts) + "\n")
    print(json.dumps({"candidate": output_name, "patches_applied": len(seen), "base_sha256": sha(base.read_bytes()), "output_sha256": sha(output.read_bytes())}))


def telemetry(prefix):
    home = Path(os.environ.get("CODEX_HOME", str(Path.home() / ".codex"))) / "sessions"
    rows = []
    manifest = json.loads((RUN / "manifest.json").read_text())
    parent_id = manifest.get("parent_thread_id")
    for file in home.rglob("*.jsonl"):
        with file.open() as stream:
            first = stream.readline()
        try:
            meta_record = json.loads(first)
        except ValueError:
            continue
        if meta_record.get("type") != "session_meta":
            continue
        meta = meta_record.get("payload", {})
        source = meta.get("source", {})
        if not isinstance(source, dict):
            continue
        spawn = source.get("subagent", {}).get("thread_spawn", {})
        if parent_id and spawn.get("parent_thread_id") != parent_id:
            continue
        agent = spawn.get("agent_path", "")
        if not agent.startswith(prefix):
            continue
        events, last, end, models, responses = 0, None, None, [], set()
        for line in file.open():
            try:
                record = json.loads(line)
            except ValueError:
                continue
            payload = record.get("payload", {})
            if record.get("type") == "turn_context":
                models.append({k: payload[k] for k in ["model", "effort"] if k in payload})
            if record.get("type") == "token_usage_record":
                responses.add(payload.get("response_id") or record.get("ordinal"))
            if record.get("type") == "event_msg" and payload.get("type") == "token_count" and payload.get("info"):
                last = payload["info"].get("total_token_usage")
                end = record.get("timestamp")
                events += 1
        if not last:
            continue
        start = meta.get("timestamp")
        elapsed = None
        if start and end:
            elapsed = (datetime.datetime.fromisoformat(end.replace("Z", "+00:00")) - datetime.datetime.fromisoformat(start.replace("Z", "+00:00"))).total_seconds()
        rows.append({"agent_path": agent, "session_id": meta.get("id"), "models": models, "started_utc": start, "last_usage_utc": end, "elapsed_seconds": elapsed, "token_events": events, "model_response_records": len(responses), "input_tokens": last.get("input_tokens"), "cached_input_tokens": last.get("cached_input_tokens"), "uncached_input_tokens": last.get("input_tokens", 0) - last.get("cached_input_tokens", 0), "output_tokens": last.get("output_tokens"), "reasoning_output_tokens_subset": last.get("reasoning_output_tokens"), "total_tokens": last.get("total_tokens"), "cache_write_input_tokens": last.get("cache_write_input_tokens", 0)})
    rows.sort(key=lambda x: x["agent_path"])
    target = RUN / "telemetry" / ("prior-pilot.json" if prefix != "/root/s2_" else "agents.json")
    target.write_text(json.dumps({"measurement": "Recorded local rollout cumulative token metadata; cached input is a subset of input, reasoning output a subset of output; not billed dollars", "agents": rows}, indent=2) + "\n")
    print(json.dumps({"agents_captured": len(rows), "output": str(target)}))


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    subs = parser.add_subparsers(dest="mode", required=True)
    g = subs.add_parser("gate")
    g.add_argument("names", nargs="+")
    g.add_argument("--normalize", action="store_true")
    p = subs.add_parser("patch")
    p.add_argument("base")
    p.add_argument("patch")
    p.add_argument("output")
    t = subs.add_parser("telemetry")
    t.add_argument("--prefix", default="/root/s2_")
    args = parser.parse_args()
    if args.mode == "gate":
        gate(args.names, args.normalize)
    elif args.mode == "patch":
        patch(args.base, args.patch, args.output)
    else:
        telemetry(args.prefix)
