#!/usr/bin/env python3
"""Build and validate presentation-only speaker maps for Dialogue Assist.

The maps never alter chapter Markdown. Each one is tied to the exact SHA-256 of
its final and contains one label for every standalone dialogue paragraph, in
document order.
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


def digest(final_path: Path) -> str:
    return hashlib.sha256(final_path.read_bytes()).hexdigest()


def map_path(final_path: Path) -> Path:
    relative = final_path.resolve().relative_to(ROOT)
    if relative.parts[0] == "final_chapters":
        return ROOT / "dialogue_speakers" / relative.parts[1] / f"{final_path.stem}.json"
    if relative.parts[0] == "final_if_routes":
        return ROOT / "dialogue_speakers" / "if" / f"{final_path.stem}.json"
    raise ValueError(f"Unsupported final path: {relative}")


def packet(final_path: Path) -> None:
    items = dialogue_paragraphs(final_path)
    all_paras = paragraphs(body_text(final_path.read_text(encoding="utf-8")))
    print(f"FINAL\t{final_path.resolve().relative_to(ROOT)}")
    print(f"SHA256\t{digest(final_path)}")
    print(f"DIALOGUE_COUNT\t{len(items)}")
    for number, (para_index, para) in enumerate(items, 1):
        previous = all_paras[para_index - 1] if para_index else ""
        following = all_paras[para_index + 1] if para_index + 1 < len(all_paras) else ""
        compact = lambda value: re.sub(r"\s+", " ", value)
        print(f"\nD{number:04d}\tparagraph={para_index + 1}")
        print(f"PREV\t{compact(previous)}")
        print(f"LINE\t{compact(para)}")
        print(f"NEXT\t{compact(following)}")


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

    speakers = data.get("speakers")
    expected_count = len(dialogue_paragraphs(final_path))
    if data.get("final") != relative:
        problems.append(f"final path must be {relative!r}")
    if data.get("sha256") != digest(final_path):
        problems.append("final hash is stale or missing")
    if not isinstance(speakers, list):
        problems.append("speakers must be an array")
    else:
        if len(speakers) != expected_count:
            problems.append(f"speaker count {len(speakers)} != dialogue count {expected_count}")
        for index, speaker in enumerate(speakers, 1):
            if not isinstance(speaker, str) or not speaker.strip():
                problems.append(f"D{index:04d} has an empty/non-string speaker")
            elif speaker != speaker.strip() or speaker.endswith(":"):
                problems.append(f"D{index:04d} must be a bare, trimmed label")

    if problems:
        print(f"FAIL {relative}: {'; '.join(problems)}")
        return False
    if not quiet:
        print(f"OK   {relative}: {expected_count} dialogue labels")
    return True


def ledger_finals() -> list[Path]:
    finals: list[Path] = []
    ledger = ROOT / "reviews" / "ledger.tsv"
    for line in ledger.read_text(encoding="utf-8").splitlines():
        if not line or line.startswith("#"):
            continue
        relative = line.split("\t", 1)[0]
        path = ROOT / relative
        if path.is_file():
            finals.append(path)
    return sorted(set(finals))


def main() -> int:
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest="command", required=True)
    packet_parser = sub.add_parser("packet", help="print numbered dialogue with local context")
    packet_parser.add_argument("final", type=Path)
    validate_parser = sub.add_parser("validate", help="validate one map, or every gated final")
    validate_parser.add_argument("final", nargs="?", type=Path)
    args = parser.parse_args()

    if args.command == "packet":
        packet((ROOT / args.final).resolve() if not args.final.is_absolute() else args.final)
        return 0

    paths = [args.final] if args.final else ledger_finals()
    resolved = [(ROOT / path).resolve() if not path.is_absolute() else path for path in paths]
    ok = True
    for path in resolved:
        if not validate(path):
            ok = False
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
