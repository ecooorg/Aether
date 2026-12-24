#!/usr/bin/env python3
"""Generate the four AGENTS.md mirrors from the canonical Aether instruction file."""
from __future__ import annotations

import hashlib
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CANONICAL = ROOT / "AGENTS.md"
TARGETS = {
    "Aether_Genesis": "Aether_Genesis",
    "Aether_Reverse": "Aether_Reverse",
    "Aether_Lab": "Aether_Lab",
    "Aether-data": "Aether-data",
}


def extract(source: str, begin: str, end: str) -> str:
    if source.count(begin) != 1 or source.count(end) != 1:
        raise ValueError(f"Expected exactly one pair of markers: {begin}")
    start = source.index(begin) + len(begin)
    finish = source.index(end)
    if finish < start:
        raise ValueError(f"Reversed markers: {begin}")
    return source[start:finish].strip() + "\n"


def run(*args: str, cwd: Path) -> str:
    return subprocess.check_output(args, cwd=cwd, text=True).strip()


def main() -> None:
    source = CANONICAL.read_text(encoding="utf-8")
    shared = extract(source, "<!-- BEGIN SHARED RULES -->", "<!-- END SHARED RULES -->")
    source_digest = hashlib.sha256(source.encode("utf-8")).hexdigest()
    source_commit = run("git", "rev-parse", "HEAD", cwd=ROOT)

    for directory, section in TARGETS.items():
        project = extract(
            source,
            f"<!-- BEGIN PROJECT: {section} -->",
            f"<!-- END PROJECT: {section} -->",
        )
        target = ROOT / "targets" / directory
        if not (target / ".git").exists():
            raise RuntimeError(f"Missing checkout: {target}")
        if run("git", "branch", "--show-current", cwd=target) != "main":
            raise RuntimeError(f"{directory}: refusing to sync anything except main")
        content = (
            f"# AGENTS.md — ecooorg/{directory}\n\n"
            "> Canonical source: [ecooorg/Aether/AGENTS.md]"
            "(https://github.com/ecooorg/Aether/blob/main/AGENTS.md). "
            "This file is an automatically generated projection. Do not edit it "
            "directly; change the canonical source and let synchronization publish "
            "this repository's shared rules and project-specific section.\n\n"
            f"<!-- Canonical source commit: {source_commit} -->\n"
            f"<!-- Canonical source SHA-256: {source_digest} -->\n\n"
            "## Shared rules\n\n"
            f"{shared}\n"
            f"{project}"
        )
        path = target / "AGENTS.md"
        path.write_text(content, encoding="utf-8")
        changed = subprocess.run(
            ["git", "diff", "--quiet", "--", "AGENTS.md"], cwd=target, check=False
        ).returncode != 0
        if not changed:
            print(f"{directory}: already synchronized")
            continue
        subprocess.run(["git", "add", "AGENTS.md"], cwd=target, check=True)
        subprocess.run(
            ["git", "config", "user.name", "github-actions[bot]"], cwd=target, check=True
        )
        subprocess.run(
            ["git", "config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com"],
            cwd=target,
            check=True,
        )
        subprocess.run(
            ["git", "commit", "-m", "Sync AGENTS.md from canonical Aether instructions"],
            cwd=target,
            check=True,
        )
        subprocess.run(["git", "push", "origin", "HEAD:main"], cwd=target, check=True)
        print(f"{directory}: synchronized")


if __name__ == "__main__":
    main()
