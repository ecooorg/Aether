#!/usr/bin/env python3
"""Audit active Markdown links and documentation-index coverage across repositories.

Private archive trees and immutable twin snapshots are excluded from active-document checks;
the archive manifest and snapshot boundaries are verified by the separate governance audit.
Generated ACE reports and proposal-package Markdown renderings belong in the private archive,
while active technical specifications and machine-readable intake state remain in project roots.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path
from urllib.parse import unquote

SKIP_DIRS = {
    ".git", "node_modules", ".venv", "venv", "__pycache__", ".pytest_cache",
    "dist", "build", "coverage", "archive", "branches", "twin_genesis",
    "twin_revers", "targets", "artifacts", "logs", "slices", "lab", "reverse",
    "siie", "arena", "diagnostics", "chat",
}
LINK_RE = re.compile(r"!?(?:\[[^\]]*\])\(([^)]+)\)")


def markdown_files(root: Path):
    for path in root.rglob("*.md"):
        relative = path.relative_to(root)
        if any(part in SKIP_DIRS for part in relative.parts):
            continue
        if path.is_file():
            yield path


def resolve_link(root: Path, source: Path, raw: str) -> Path | None:
    href = raw.strip().split(None, 1)[0].strip("<>")
    if not href or href.startswith("#") or re.match(r"^[a-z][a-z0-9+.-]*:", href, re.I) or href.startswith("//"):
        return None
    target = unquote(href.split("#", 1)[0].split("?", 1)[0])
    if not target:
        return None
    candidate = (root / target.lstrip("/")) if target.startswith("/") else (source.parent / target)
    resolved = candidate.resolve()
    try:
        resolved.relative_to(root.resolve())
    except ValueError:
        raise ValueError(f"link escapes repository: {raw}")
    return resolved


def main() -> int:
    roots = [Path(value).resolve() for value in sys.argv[1:]]
    if not roots:
        print("usage: audit_markdown_documentation.py REPOSITORY_ROOT [REPOSITORY_ROOT ...]", file=sys.stderr)
        return 2

    total_docs = 0
    total_links = 0
    errors: list[str] = []
    for root in roots:
        if not root.is_dir():
            errors.append(f"{root}: repository root does not exist")
            continue
        docs = list(markdown_files(root))
        total_docs += len(docs)
        for source in docs:
            # Canonical Aether AGENTS.md contains all five project sections; relative
            # links in non-Aether sections are resolved in their owning mirror.
            if root.name == "canonical" and source.relative_to(root).as_posix() == "AGENTS.md":
                continue
            try:
                text = source.read_text(encoding="utf-8")
            except (OSError, UnicodeDecodeError) as exc:
                errors.append(f"{root.name}/{source.relative_to(root)}: cannot read Markdown: {exc}")
                continue
            for match in LINK_RE.finditer(text):
                total_links += 1
                try:
                    target = resolve_link(root, source, match.group(1))
                except ValueError as exc:
                    errors.append(f"{root.name}/{source.relative_to(root)}: {exc}")
                    continue
                if target is not None and not target.exists():
                    errors.append(f"{root.name}/{source.relative_to(root)}: broken link {match.group(1)!r}")

        index = root / "docs" / "INDEX.md"
        if index.is_file():
            index_text = index.read_text(encoding="utf-8")
            for document in sorted((root / "docs").glob("*.md")):
                if document.name != "INDEX.md" and document.name not in index_text:
                    errors.append(f"{root.name}/docs/INDEX.md: unindexed active document docs/{document.name}")

        cognitive_index = root / "cognitive" / "README.md"
        cognitive_docs = root / "cognitive" / "docs"
        if cognitive_index.is_file() and cognitive_docs.is_dir():
            index_text = cognitive_index.read_text(encoding="utf-8")
            for document in sorted(cognitive_docs.glob("*.md")):
                if document.name not in index_text:
                    errors.append(f"{root.name}/cognitive/README.md: unindexed ACE contract {document.relative_to(root)}")

    print(f"Markdown audit: {total_docs} active documents, {total_links} local/remote links scanned, {len(errors)} issues")
    for error in errors:
        print(f"ISSUE: {error}")
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
