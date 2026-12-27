#!/usr/bin/env python3
"""Build and validate presentation-only speaker maps for Dialogue Attribution.

The maps never alter chapter Markdown. Each label is pinned to its own dialogue
paragraph by a key derived from that paragraph's text (`paragraph_key`, which
must match `paragraphKey` in lib/dialogueAssist.ts), so an edit to one paragraph
drops only that paragraph's label. A second identical dialogue paragraph gets
the key suffix `~2`, a third `~3`, and so on.

Workflow: `packet` prints the numbered dialogue with context; write a JSON array
with one label per numbered line, in order; `write` turns it into the keyed map;
`validate` checks it against the current final. The label "Narration" marks a
paragraph that opens with a quoted word but is not dialogue; it is stored as null,
and the site shows no label there.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
from pathlib import Path


HERE = Path(__file__).resolve().parent
ROOT = HERE.parent  # repo root; the instruments live in tools/
HEADING_RE = re.compile(r"^#\s+.*(?:\n|$)")
MARKER_RE = re.compile(r"^(?:>\s*)?(?:[-*+]\s+)?")


from jptext import paragraphs as split_paragraphs  # noqa: E402  (same directory)


def body_text(text: str) -> str:
    """Match the data layer: remove only the first non-empty H1."""
    lines = text.splitlines()
    first = next((i for i, line in enumerate(lines) if line.strip()), None)
    if first is not None and lines[first].startswith("# "):
        lines = lines[first + 1 :]
    while lines and not lines[0].strip():
        lines.pop(0)
    return "\n".join(lines)


def paragraphs(markdown: str) -> list[str]:
    return split_paragraphs(markdown)


def is_dialogue(paragraph: str) -> bool:
    visible = MARKER_RE.sub("", paragraph.lstrip(), count=1).lstrip()
    visible = visible.lstrip("*_")
    return visible.startswith(("“", '"'))


def dialogue_paragraphs(final_path: Path) -> list[tuple[int, str]]:
    body = body_text(final_path.read_text(encoding="utf-8"))
    return [(index, para) for index, para in enumerate(paragraphs(body)) if is_dialogue(para)]


def paragraph_key(paragraph: str) -> str:
    """First 16 hex of the SHA-256 of the paragraph, markers removed and whitespace collapsed."""
    lines = [re.sub(r"^[-*+]\s+", "", re.sub(r"^\s*(?:>\s?)*", "", line)) for line in paragraph.split("\n")]
    normalized = re.sub(r"\s+", " ", " ".join(lines)).strip()
    return hashlib.sha256(normalized.encode("utf-8")).hexdigest()[:16]


def dialogue_keys(final_path: Path) -> list[str]:
    """One key per dialogue paragraph, in document order, with ~n for repeats."""
    seen: dict[str, int] = {}
    keys = []
    for _, para in dialogue_paragraphs(final_path):
        key = paragraph_key(para)
        seen[key] = seen.get(key, 0) + 1
        keys.append(key if seen[key] == 1 else f"{key}~{seen[key]}")
    return keys


def map_path(final_path: Path) -> Path:
    relative = final_path.resolve().relative_to(ROOT)
    if relative.parts[0] == "final_chapters":
        return ROOT / "dialogue_speakers" / relative.parts[1] / f"{final_path.stem}.json"
    if relative.parts[0] == "final_if_routes":
        return ROOT / "dialogue_speakers" / "if" / f"{final_path.stem}.json"
    raise ValueError(f"Unsupported final path: {relative}")


def packet(final_path: Path) -> None:
    items = dialogue_paragraphs(final_path)
    keys = dialogue_keys(final_path)
    all_paras = paragraphs(body_text(final_path.read_text(encoding="utf-8")))
    print(f"FINAL\t{final_path.resolve().relative_to(ROOT)}")
    print(f"DIALOGUE_COUNT\t{len(items)}")
    for number, ((para_index, para), key) in enumerate(zip(items, keys), 1):
        previous = all_paras[para_index - 1] if para_index else ""
        following = all_paras[para_index + 1] if para_index + 1 < len(all_paras) else ""
        compact = lambda value: re.sub(r"\s+", " ", value)
        print(f"\nD{number:04d}\tparagraph={para_index + 1}\tkey={key}")
        print(f"PREV\t{compact(previous)}")
        print(f"LINE\t{compact(para)}")
        print(f"NEXT\t{compact(following)}")


def label_problem(speaker: object) -> str | None:
    if not isinstance(speaker, str) or not speaker.strip():
        return "is empty or not a string"
    if speaker != speaker.strip() or speaker.endswith(":"):
        return "must be a bare, trimmed label"
    return None


def write(final_path: Path, speakers_path: Path) -> int:
    """Write the keyed map from a JSON array of labels in packet order."""
    speakers = json.loads(speakers_path.read_text(encoding="utf-8"))
    keys = dialogue_keys(final_path)
    if not isinstance(speakers, list) or len(speakers) != len(keys):
        count = len(speakers) if isinstance(speakers, list) else "no"
        print(f"FAIL: {count} labels for {len(keys)} dialogue paragraphs")
        return 1
    problems = [f"D{i:04d} {problem}" for i, s in enumerate(speakers, 1) if (problem := label_problem(s))]
    if problems:
        print(f"FAIL: {'; '.join(problems)}")
        return 1
    speakers = [None if speaker == "Narration" else speaker for speaker in speakers]
    destination = map_path(final_path)
    destination.parent.mkdir(parents=True, exist_ok=True)
    data = {"schema": 2, "final": final_path.resolve().relative_to(ROOT).as_posix(), "labels": dict(zip(keys, speakers))}
    destination.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"WROTE {destination.relative_to(ROOT)}: {len(keys)} labels")
    return 0


def validate(final_path: Path, quiet: bool = False) -> bool:
    destination = map_path(final_path)
    relative = final_path.resolve().relative_to(ROOT).as_posix()
    problems: list[str] = []
    try:
        data = json.loads(destination.read_text(encoding="utf-8"))
    except FileNotFoundError:
        problems.append(f"missing {destination.relative_to(ROOT)}")
        data = {}
    except json.JSONDecodeError as exc:
        problems.append(f"invalid JSON: {exc}")
        data = {}

    labels = data.get("labels")
    keys = dialogue_keys(final_path)
    if data and data.get("schema") != 2:
        problems.append("schema must be 2 (rebuild maps made for whole-file pins)")
    if data and data.get("final") != relative:
        problems.append(f"final path must be {relative!r}")
    if data and not isinstance(labels, dict):
        problems.append("labels must be an object")
    elif isinstance(labels, dict):
        for key, speaker in labels.items():
            if speaker is not None and (problem := label_problem(speaker)):
                problems.append(f"{key} {problem}")
        stale = [key for key in labels if key not in set(keys)]
        unlabelled = [key for key in keys if key not in labels]
        if stale or unlabelled:
            problems.append(f"{len(stale)} stale and {len(unlabelled)} unlabelled dialogue paragraphs; relabel the edited lines")

    if problems:
        print(f"FAIL {relative}: {'; '.join(problems)}")
        return False
    if not quiet:
        print(f"OK   {relative}: {len(keys)} dialogue labels")
    return True


def main() -> int:
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest="command", required=True)
    packet_parser = sub.add_parser("packet", help="print numbered dialogue with local context and keys")
    packet_parser.add_argument("final", type=Path)
    write_parser = sub.add_parser("write", help="write the keyed map from a JSON array of labels in packet order")
    write_parser.add_argument("final", type=Path)
    write_parser.add_argument("speakers", type=Path)
    validate_parser = sub.add_parser("validate", help="validate one final's map, or every map on disk")
    validate_parser.add_argument("final", nargs="?", type=Path)
    args = parser.parse_args()
    resolve = lambda path: path if path.is_absolute() else (ROOT / path).resolve()

    if args.command == "packet":
        packet(resolve(args.final))
        return 0
    if args.command == "write":
        return write(resolve(args.final), args.speakers)

    if args.final:
        return 0 if validate(resolve(args.final)) else 1
    # Every map on disk, against the final it names. Finals without a map are
    # fine: the site simply offers no Dialogue Attribution for them.
    ok = True
    maps = sorted((ROOT / "dialogue_speakers").rglob("*.json"))
    for path in maps:
        try:
            final = ROOT / json.loads(path.read_text(encoding="utf-8"))["final"]
        except (OSError, ValueError, KeyError, TypeError):
            print(f"FAIL {path.relative_to(ROOT)}: unreadable map")
            ok = False
            continue
        ok = validate(final) and ok
    print(f"{len(maps)} maps checked")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
