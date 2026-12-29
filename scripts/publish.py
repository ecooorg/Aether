#!/usr/bin/env python3
"""The single publisher of canonical Aether files to the four mirrors.

Commands:
  render   write Aether's own AGENTS.md from agents/
  check    compare canon and mirror checkouts, write nothing (--evidence records a successful result)
  publish  write the managed files into mirror checkouts (--push commits and pushes them)

Every managed file is produced whole from canonical sources; mirror content is never patched.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

MANIFEST = "docs/SELF_IMPROVEMENT_SYNC.json"
LOCK = "AETHER_SYNC_LOCK.json"
CHECKER = ".github/scripts/agents-core-check.mjs"
DATA = "ecooorg/Aether-data"
# one tool, one source: three copies had drifted apart and every fix was made three times
HEALTH_CHECK = {
    "ecooorg/Aether_Genesis": ("scripts/health_check.py",),
    "ecooorg/Aether_Reverse": ("scripts/health_check.py",),
    "ecooorg/Aether_Lab": ("scripts/health_check.py",),
}
DOC_PATHS = ".github/scripts/doc_paths_check.py"  # code repositories only: Aether-data runs no checks
WORLD_SCHEMAS = "schemas/world"  # formats of the united agent; the Lab checks messages against its mirror of them
HALVES = {"ecooorg/Aether_Genesis", "ecooorg/Aether_Reverse"}  # both record sessions with the same tool
FIXED_INPUTS = ["agents", "mirror-assets", WORLD_SCHEMAS, "aether_shared_outcomes.py", "scripts/publish.py"]
CORE_RE = re.compile(r"<!-- BEGIN SHARED CORE (v\d+) -->.*?<!-- END SHARED CORE \1 -->\n", re.S)
ATTEMPTS = 5


def data_manifest_for_tree(directory: Path, stored: dict) -> dict:
    """The manifest of the private archive for the tree as it is: names and sizes only, no payload is read."""
    depth = int(stored["depth"])
    excluded = set(stored.get("exclude", [])) | {".git"}
    old_groups = stored.get("groups", {})
    groups: dict[str, dict[str, int]] = {}
    listing = hashlib.sha256()
    total_files = 0
    total_bytes = 0
    for path in sorted(item for item in directory.rglob("*") if item.is_file()):
        relative = path.relative_to(directory)
        if path.name == "MANIFEST.json" or any(part in excluded for part in relative.parts):
            continue
        size = path.stat().st_size
        key = "/".join(relative.parts[:depth]) if len(relative.parts) > depth else "/".join(relative.parts[:-1]) or "."
        group = groups.setdefault(key, {
            "files": 0,
            "bytes": 0,
            "jsonl_rows": int(old_groups.get(key, {}).get("jsonl_rows", 0)),
        })
        group["files"] += 1
        group["bytes"] += size
        listing.update(f"{relative.as_posix()} {size}\n".encode("utf-8"))
        total_files += 1
        total_bytes += size
    return {
        "schema": stored["schema"],
        "depth": depth,
        "exclude": sorted(stored.get("exclude", [])),
        "total": {
            "files": total_files,
            "bytes": total_bytes,
            "jsonl_rows": int(stored["total"]["jsonl_rows"]),
        },
        "listing_sha256": listing.hexdigest(),
        "groups": dict(sorted(groups.items())),
    }


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def git(cwd: Path, *args: str) -> str:
    return subprocess.check_output(["git", *args], cwd=cwd, text=True).strip()


def manifest() -> dict:
    return json.loads((ROOT / MANIFEST).read_text(encoding="utf-8"))


def read(relative: str) -> str:
    return (ROOT / relative).read_text(encoding="utf-8")


def shared_core() -> tuple[str, str]:
    """Return (version, digest) and refuse a Core the manifest does not pin."""
    matches = list(CORE_RE.finditer(read("agents/core.md")))
    if len(matches) != 1:
        raise ValueError("agents/core.md must contain exactly one marked Shared Core")
    version, digest = matches[0].group(1), sha256(matches[0].group(0).encode())
    contract = read("agents/core.md")
    heading = "## AI-only development and documentation contract"
    if contract.count(heading) != 1 or sha256((contract[contract.index(heading):].rstrip() + "\n").encode()) != \
            manifest()["ai_only_contract"]["sha256"]:
        raise ValueError(f"AI-only contract is not the pinned one; an Owner-approved change updates {MANIFEST}")
    pinned = manifest()["shared_core"]
    if (pinned["version"], pinned["sha256"]) != (version, digest):
        raise ValueError(f"Shared Core {version} {digest} is not the pinned one; an Owner-approved change updates {MANIFEST}")
    return version, digest


def agents_document(repository: str) -> str:
    name = repository.split("/")[1]
    header = read("agents/header-aether.md" if name == "Aether" else "agents/header-mirror.md")
    return header.replace("{repository}", name) + read("agents/core.md") + "\n" + read(f"agents/projects/{name}.md")


def managed_files(repository: str) -> dict[str, bytes]:
    shared_core()
    data = manifest()
    files = {"AGENTS.md": agents_document(repository).encode()}
    for path in data["shared_files"]:
        files[path] = (ROOT / path).read_bytes()
    files[CHECKER] = (ROOT / "mirror-assets" / "agents-core-check.mjs").read_bytes()
    if repository in HEALTH_CHECK:
        files[DOC_PATHS] = (ROOT / "mirror-assets" / "doc_paths_check.py").read_bytes()
    for path in HEALTH_CHECK.get(repository, ()):
        files[path] = (ROOT / "mirror-assets" / "health_check.py").read_bytes()
    if repository in HALVES:
        files["scripts/world_record.py"] = (ROOT / "mirror-assets" / "world_record.py").read_bytes()
    if repository == "ecooorg/Aether_Lab":
        for path in sorted((ROOT / WORLD_SCHEMAS).glob("*.schema.json")):
            files[f"world/schemas/{path.name}"] = path.read_bytes()
    for contract in data["shared_code_contracts"]:
        source = (ROOT / contract["canonical_path"]).read_bytes()
        files[contract["canonical_path"]] = source
        files[contract["runtime_paths"][repository]] = source
    return files


def inputs() -> list[str]:
    """What can change a mirror. Other documents are linked, not copied: a change to them must not touch four repositories."""
    return [*FIXED_INPUTS, *manifest()["shared_files"]]


def canonical_revision() -> str:
    """Last commit that changed a publication input, so unrelated commits do not churn mirrors."""
    if git(ROOT, "rev-parse", "--is-shallow-repository") == "true":
        raise RuntimeError("Canonical checkout needs full history (fetch-depth: 0)")
    return git(ROOT, "log", "-1", "--format=%H", "--", *inputs())


def lock_document(files: dict[str, bytes]) -> bytes:
    version, digest = shared_core()
    document = {
        "schema": "aether.sync-lock/1",
        "canonical_repository": "ecooorg/Aether",
        "canonical_revision": canonical_revision(),
        "shared_core": {"version": version, "sha256": digest},
        "ai_only_contract": manifest()["ai_only_contract"],
        "files": {path: sha256(content) for path, content in sorted(files.items())},
    }
    return (json.dumps(document, indent=2) + "\n").encode()


def expected(repository: str) -> dict[str, bytes]:
    files = managed_files(repository)
    return {**files, LOCK: lock_document(files)}


def differences(repository: str, directory: Path) -> list[str]:
    return [
        f"{repository}/{path}: missing or differs from canon"
        for path, content in expected(repository).items()
        if not (directory / path).is_file() or (directory / path).read_bytes() != content
    ]


def write_mirror(repository: str, directory: Path) -> list[str]:
    """Write changed managed files. An exact data manifest stays exact; a drifted one is left for its writer."""
    manifest_path = directory / "MANIFEST.json"
    exact = False
    if repository == DATA:
        stored = json.loads(manifest_path.read_text(encoding="utf-8"))
        exact = data_manifest_for_tree(directory, stored) == stored
    changed = []
    for path, content in expected(repository).items():
        target = directory / path
        if target.is_file() and target.read_bytes() == content:
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(content)
        changed.append(path)
    if changed and exact:
        updated = data_manifest_for_tree(directory, stored)
        manifest_path.write_text(json.dumps(updated, indent=2, sort_keys=True) + "\n", encoding="utf-8")
        changed.append("MANIFEST.json")
    return changed


def publish_and_push(repository: str, directory: Path) -> str:
    """For disposable CI checkouts only: regenerate on the newest head until the push is accepted."""
    for attempt in range(1, ATTEMPTS + 1):
        git(directory, "fetch", "--depth=1", "origin", "main")
        git(directory, "reset", "--hard", "FETCH_HEAD")
        changed = write_mirror(repository, directory)
        if not changed:
            return "already synchronized"
        git(directory, "add", "--", *changed)
        git(directory, "-c", "user.name=github-actions[bot]",
            "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com",
            "commit", "-m", f"Publish canonical files from Aether {canonical_revision()[:12]}")
        if subprocess.run(["git", "push", "origin", "HEAD:main"], cwd=directory).returncode == 0:
            return f"published {git(directory, 'rev-parse', 'HEAD')}"
        print(f"{repository}: push rejected (attempt {attempt}/{ATTEMPTS})", file=sys.stderr)
    raise RuntimeError(f"{repository}: publication failed after {ATTEMPTS} attempts")


def write_evidence(path: Path, targets: dict[str, Path]) -> bool:
    """Record a successful full check; rewrite only when the published content changed."""
    version, digest = shared_core()
    document = {
        "schema_version": "2.0.0",
        "status": "verified",
        "canonical_revision": canonical_revision(),
        "shared_core": {"version": version, "sha256": digest},
        "mirrors": {
            repository: {
                "revision": git(directory, "rev-parse", "HEAD"),
                "files": {name: sha256(content) for name, content in sorted(managed_files(repository).items())},
            }
            for repository, directory in targets.items()
        },
        "workflow_run_id": os.environ.get("GITHUB_RUN_ID"),
    }

    def published(value: dict) -> tuple:
        files = {name: item.get("files") for name, item in value.get("mirrors", {}).items()}
        return value.get("schema_version"), value.get("canonical_revision"), files

    if path.is_file() and published(json.loads(path.read_text(encoding="utf-8"))) == published(document):
        return False
    path.write_text(json.dumps(document, indent=2) + "\n", encoding="utf-8")
    return True


def parse_targets(values: list[str], public_only: bool) -> dict[str, Path]:
    required = [name for name in manifest()["repositories"] if not (public_only and name == DATA)]
    base = ROOT / "targets"
    targets = {name: base / name.split("/")[1] for name in manifest()["repositories"]}
    for value in values:
        name, _, directory = value.partition("=")
        targets[f"ecooorg/{name}"] = Path(directory).resolve()
    return {name: targets[name] for name in required}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=["render", "check", "publish"])
    parser.add_argument("--target", action="append", default=[], metavar="NAME=DIR")
    parser.add_argument("--public-only", action="store_true")
    parser.add_argument("--push", action="store_true")
    parser.add_argument("--evidence", type=Path)
    args = parser.parse_args()
    try:
        own = agents_document("ecooorg/Aether")
        shared_core()
        if args.command == "render":
            (ROOT / "AGENTS.md").write_text(own, encoding="utf-8")
            return 0
        if read("AGENTS.md") != own:
            raise ValueError("AGENTS.md differs from agents/; run: python scripts/publish.py render")
        targets = parse_targets(args.target, args.public_only)
        if args.command == "publish":
            for repository, directory in targets.items():
                if args.push:
                    print(f"{repository}: {publish_and_push(repository, directory)}")
                else:
                    print(f"{repository}: {write_mirror(repository, directory) or 'already synchronized'}")
            return 0
        problems = [problem for repository, directory in targets.items() for problem in differences(repository, directory)]
        for problem in problems:
            print(problem, file=sys.stderr)
        if problems:
            return 1
        print(f"Verified {len(targets)} mirrors against canon.")
        if args.evidence:
            if args.public_only:
                raise ValueError("Evidence requires all four mirrors")
            print("Evidence updated." if write_evidence(args.evidence, targets) else "Evidence unchanged.")
        return 0
    except (OSError, ValueError, RuntimeError, KeyError, subprocess.CalledProcessError) as exc:
        print(f"Publication failed closed: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
