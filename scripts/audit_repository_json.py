#!/usr/bin/env python3
"""Audit every tracked-style JSON document in the supplied repository roots.

The audit deliberately includes tests, examples, generated evidence and pinned snapshots.
JSONL files are separate append-only record formats and are not parsed as single JSON documents.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

SKIP_DIRS = {".git", "node_modules", ".venv", "venv", "__pycache__", ".pytest_cache", "dist", "build", "coverage"}


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"duplicate object key: {key!r}")
        result[key] = value
    return result


def reject_constant(value: str):
    raise ValueError(f"non-standard JSON constant: {value}")


def json_files(root: Path):
    for path in root.rglob("*.json"):
        if any(part in SKIP_DIRS for part in path.relative_to(root).parts):
            continue
        if path.is_file():
            yield path


def jsonl_files(root: Path):
    for path in root.rglob("*.jsonl"):
        if any(part in SKIP_DIRS for part in path.relative_to(root).parts):
            continue
        if path.is_file():
            yield path


def main() -> int:
    roots = [Path(value).resolve() for value in sys.argv[1:]]
    if not roots:
        print("usage: audit_repository_json.py REPOSITORY_ROOT [REPOSITORY_ROOT ...]", file=sys.stderr)
        return 2

    total_files = 0
    total_bytes = 0
    total_jsonl_files = 0
    total_jsonl_rows = 0
    errors: list[str] = []
    for root in roots:
        if not root.is_dir():
            errors.append(f"{root}: repository root does not exist")
            continue
        for path in json_files(root):
            total_files += 1
            try:
                raw = path.read_bytes()
                total_bytes += len(raw)
                text = raw.decode("utf-8")
                json.loads(text, object_pairs_hook=unique_object, parse_constant=reject_constant)
            except (OSError, UnicodeDecodeError, json.JSONDecodeError, ValueError) as exc:
                errors.append(f"{root.name}/{path.relative_to(root).as_posix()}: {exc}")

        for path in jsonl_files(root):
            total_jsonl_files += 1
            try:
                raw = path.read_bytes()
                total_bytes += len(raw)
                text = raw.decode("utf-8")
                for line_number, line in enumerate(text.splitlines(), start=1):
                    if not line.strip():
                        continue
                    total_jsonl_rows += 1
                    try:
                        json.loads(line, object_pairs_hook=unique_object, parse_constant=reject_constant)
                    except (json.JSONDecodeError, ValueError) as exc:
                        errors.append(f"{root.name}/{path.relative_to(root).as_posix()}:{line_number}: {exc}")
            except (OSError, UnicodeDecodeError) as exc:
                errors.append(f"{root.name}/{path.relative_to(root).as_posix()}: cannot read JSONL: {exc}")

    print(
        f"JSON audit: {total_files} JSON files, {total_jsonl_rows} JSONL rows "
        f"in {total_jsonl_files} files, {total_bytes} bytes, {len(errors)} invalid records"
    )
    for error in errors:
        print(f"INVALID: {error}")
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
