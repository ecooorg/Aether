#!/usr/bin/env python3
"""Read-only integrity check of the private archive, independent from document publication.

Usage: verify_data_archive.py DATA_CHECKOUT LAB_CHECKOUT GENESIS_CHECKOUT REVERSE_CHECKOUT
DATA_CHECKOUT needs enough history to reach the last commit that wrote MANIFEST.json.

The manifest is a snapshot taken by its writer; live stores keep changing afterwards. It is therefore
checked exactly against the commit that wrote it, with the writer's own algorithm
(Aether_Lab ops/data-archive/manifest.py), and must not be older than MAX_AGE_HOURS.
"""
from __future__ import annotations

import importlib.util
import json
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from urllib.parse import unquote

MAX_AGE_HOURS = 24
ARCHIVE = "archive/documentation-cleanup/"
REQUIRED_ARCHIVED = [
    "ecooorg/Aether_Genesis/docs/ROADMAP.md",
    "ecooorg/Aether_Lab/cognitive/docs/ACE_ROADMAP.md",
    "ecooorg/Aether_Lab/cognitive/Aether_Cognitive_Engine_Project_Proposal.md",
] + [
    f"ecooorg/Aether_Reverse/docs/{name}.md"
    for name in ("ARCHITECTURE", "CAPABILITIES", "MCP", "AETHER_ARCHITECTURE", "AETHER_EVOLUTION",
                 "ITERATION_READINESS", "AETHER_COGNITIVE_DEVELOPMENT")
]


def git(cwd: Path, *args: str) -> str:
    return subprocess.check_output(["git", *args], cwd=cwd, text=True)


def tree(cwd: Path, revision: str = "HEAD") -> dict[str, tuple[str, int]]:
    entries = {}
    for record in git(cwd, "ls-tree", "-r", "-l", "-z", revision).split("\0"):
        if record:
            meta, path = record.split("\t", 1)
            _, kind, sha, size = meta.split()
            if kind == "blob":
                entries[path] = (sha, int(size))
    return entries


def broken_links(path: str, text: str, entries: dict) -> list[str]:
    problems = []
    for href in re.findall(r"!?\[[^\]]*\]\(([^)]+)\)", text):
        href = href.strip().strip("<>")
        if not href or href.startswith("#") or re.match(r"^(?:[a-z][a-z0-9+.-]*:|//)", href, re.I):
            continue
        target = re.split(r"[?#]", href)[0]
        segments = [] if target.startswith("/") else path.split("/")[:-1]
        for part in target.split("/"):
            part = unquote(part)
            if part == "..":
                segments = segments[:-1]
            elif part not in ("", "."):
                segments.append(part)
        resolved = "/".join(segments)
        if resolved not in entries and not any(name.startswith(resolved + "/") for name in entries):
            problems.append(f"{path}: broken local Markdown link {href}")
    return problems


def check_boundaries(data: Path, public: dict[str, Path]) -> list[str]:
    entries = tree(data)
    problems: list[str] = []
    texts = {}
    for path in ("AGENTS.md", "branches/README.md", ARCHIVE + "README.md", "docs/INDEX.md"):
        texts[path] = (data / path).read_text(encoding="utf-8")
        problems += broken_links(path, texts[path], entries)
    agents, archive_readme = texts["AGENTS.md"], texts[ARCHIVE + "README.md"]
    if not all(word in agents for word in ("historical", "non-authoritative", "branches/<repo>/<branch>")):
        problems.append("AGENTS.md: branch snapshots are not marked historical and non-authoritative")
    if "Nothing under `branches/` is authoritative." not in texts["branches/README.md"]:
        problems.append("branches/README.md: missing non-authoritative snapshot warning")
    if "AETHER_PROGRESS.json" not in agents or "MUST NOT gain a root `NEXT.md`" not in agents:
        problems.append("AGENTS.md: missing the one source of the state of work and the no-local-queue boundary")
    if "ecooorg/Aether/AETHER_PROGRESS.json" not in archive_readme or "root `NEXT.md`" not in archive_readme:
        problems.append(ARCHIVE + "README.md: stale planning authority guidance")
    if {"NEXT.md", "ROADMAP.md", "AETHER_DEVELOPMENT_ROADMAP.md"} & set(entries):
        problems.append("Aether-data must not own a roadmap or execution queue")

    records = json.loads((data / ARCHIVE / "MANIFEST.json").read_text(encoding="utf-8")).get("entries", [])
    by_source = {record.get("source"): record for record in records}
    if len(by_source) != len(records):
        problems.append("archive manifest contains duplicate sources")
    if len({record.get("archive") for record in records}) != len(records):
        problems.append("archive manifest contains duplicate archive paths")
    for record in records:
        if not all(record.get(key) for key in ("source", "source_blob_sha", "archive", "reason")) \
                or not isinstance(record.get("bytes"), int):
            problems.append(f"archive manifest: incomplete entry {record.get('source')}")
        elif entries.get(record["archive"]) != (record["source_blob_sha"], record["bytes"]):
            problems.append(f"archive manifest entry does not match its preserved blob: {record['archive']}")
    public_trees = {name: tree(path) for name, path in public.items()}
    for source in REQUIRED_ARCHIVED:
        record = by_source.get(source)
        if not record or record.get("archived_at") != "2026-12-23":
            problems.append(f"archive manifest is missing the 2026-12-23 entry for {source}")
            continue
        owner, name, path = source.split("/", 2)
        current = public_trees.get(f"{owner}/{name}", {}).get(path)
        if current and current[0] == record["source_blob_sha"]:
            problems.append(f"{source}: archived historical blob remains unchanged in the active repository")
    return problems


def check_manifest(data: Path, lab: Path) -> list[str]:
    revision = git(data, "log", "-1", "--format=%H %ct", "--", "MANIFEST.json").split()
    if not revision:
        return ["MANIFEST.json: no commit found in the fetched history"]
    commit, written = revision[0], int(revision[1])
    shallow = data / ".git" / "shallow"
    if shallow.is_file() and commit in shallow.read_text():
        return ["history is too shallow to identify the commit that wrote MANIFEST.json"]
    spec = importlib.util.spec_from_file_location("data_manifest", lab / "ops/data-archive/manifest.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    problems = []
    with tempfile.TemporaryDirectory() as temporary:
        snapshot = Path(temporary) / "snapshot"
        git(data, "worktree", "add", "--quiet", "--detach", str(snapshot), commit)
        try:
            (snapshot / ".git").unlink()
            problems = [f"MANIFEST.json at {commit[:12]}: {item}" for item in module.check(snapshot, snapshot / "MANIFEST.json")]
        finally:
            subprocess.run(["git", "worktree", "prune"], cwd=data, check=True)
    age = (time.time() - written) / 3600
    changed = git(data, "diff", "--name-only", commit, "HEAD").split()
    if changed and age > MAX_AGE_HOURS:  # the publisher writes it daily; the manifest of a tree that did not change is not old
        problems.append(f"MANIFEST.json is {age:.0f} h old (limit {MAX_AGE_HOURS} h)")
    print(f"Manifest snapshot {commit[:12]}, {age:.1f} h old; {len(changed)} files changed since.")
    return problems


def main() -> int:
    if len(sys.argv) != 5:
        print(__doc__, file=sys.stderr)
        return 2
    data, lab, genesis, reverse = (Path(value).resolve() for value in sys.argv[1:])
    public = {"ecooorg/Aether_Lab": lab, "ecooorg/Aether_Genesis": genesis, "ecooorg/Aether_Reverse": reverse}
    # (.git is removed from the temporary worktree so that only data files are counted.)
    problems = check_boundaries(data, public) + check_manifest(data, lab)
    for problem in problems:
        print(f"Aether-data: {problem}", file=sys.stderr)
    print("Private archive integrity: " + ("FAILED" if problems else "OK"))
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
