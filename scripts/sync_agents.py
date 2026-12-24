#!/usr/bin/env python3
"""Synchronize shared and repository-specific AGENTS sections from Aether."""
# The workflow uses the existing AGENTS_SYNC_TOKEN repository secret.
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
CORE_BEGIN = "<!-- BEGIN SHARED CORE v8 -->"
CORE_END = "<!-- END SHARED CORE v8 -->"
AI_BEGIN = "## AI-only development and documentation contract"


def extract(source: str, begin: str, end: str, *, include_markers: bool = False) -> str:
    if source.count(begin) != 1 or source.count(end) != 1:
        raise ValueError(f"Expected exactly one marker pair: {begin}")
    start = source.index(begin)
    finish = source.index(end, start)
    if finish < start:
        raise ValueError(f"Reversed markers: {begin}")
    if include_markers:
        finish += len(end)
    return source[start:finish].strip() + "\n"


def replace_region(
    text: str, begin: str, end: str, replacement: str, *, include_end: bool = False
) -> str:
    if text.count(begin) != 1 or text.count(end) != 1:
        raise ValueError(f"Target is missing or duplicates markers: {begin}")
    start = text.index(begin)
    finish = text.index(end, start)
    if include_end:
        finish += len(end)
    if finish < start:
        raise ValueError(f"Reversed target markers: {begin}")
    return text[:start] + replacement.strip() + "\n\n" + text[finish:]


def git(*args: str, cwd: Path) -> str:
    return subprocess.check_output(["git", *args], cwd=cwd, text=True).strip()


def main() -> None:
    source = CANONICAL.read_text(encoding="utf-8")
    core = extract(source, CORE_BEGIN, CORE_END, include_markers=True)
    ai_end = source.index("<!-- END SHARED RULES -->")
    ai = source[source.index(AI_BEGIN):ai_end].strip() + "\n"
    source_digest = hashlib.sha256(source.encode("utf-8")).hexdigest()
    source_commit = git("rev-parse", "HEAD", cwd=ROOT)

    for directory, section in TARGETS.items():
        project_begin = f"<!-- BEGIN PROJECT: {section} -->"
        project_end = f"<!-- END PROJECT: {section} -->"
        project = source[source.index(project_begin) + len(project_begin):source.index(project_end)].strip() + "\n"
        project_heading = project.splitlines()[0]
        target = ROOT / "targets" / directory
        if not (target / ".git").exists():
            raise RuntimeError(f"Missing checkout: {target}")
        if git("branch", "--show-current", cwd=target) != "main":
            raise RuntimeError(f"{directory}: refusing to sync anything except main")

        path = target / "AGENTS.md"
        content = path.read_text(encoding="utf-8")
        canonical_note = (
            "> Canonical source: [ecooorg/Aether/AGENTS.md]"
            "(https://github.com/ecooorg/Aether/blob/main/AGENTS.md) is the combined "
            "canonical source of truth. This local file retains only the shared rules "
            "and the project-specific section for this repository; do not edit it directly."
        )
        if "https://github.com/ecooorg/Aether/blob/main/AGENTS.md" not in content:
            if CORE_BEGIN not in content:
                raise RuntimeError(f"{directory}: cannot locate insertion point for canonical note")
            content = content.replace(CORE_BEGIN, canonical_note + "\n\n" + CORE_BEGIN, 1)

        content = replace_region(content, CORE_BEGIN, CORE_END, core, include_end=True)
        content = replace_region(content, AI_BEGIN, project_heading, ai)
        # Replace the complete project-specific tail, preserving the file preamble above it.
        project_start = content.index(project_heading)
        content = content[:project_start] + project
        if extract(content, CORE_BEGIN, CORE_END, include_markers=True) != core:
            raise RuntimeError(f"{directory}: generated Shared Core does not match canonical")
        local_ai_start = content.index(AI_BEGIN)
        local_project_start = content.index(project_heading, local_ai_start)
        if content[local_ai_start:local_project_start].strip() != ai.strip():
            raise RuntimeError(f"{directory}: generated AI contract does not match canonical")
        if content[local_project_start:].strip() != project.strip():
            raise RuntimeError(f"{directory}: generated project section does not match canonical")
        path.write_text(content, encoding="utf-8")

        status = git("status", "--porcelain", cwd=target).splitlines()
        unexpected = [line for line in status if not line.endswith("AGENTS.md")]
        if unexpected:
            raise RuntimeError(f"{directory}: refusing to commit unrelated changes: {unexpected}")
        if not status:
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

    print(f"Canonical source commit: {source_commit}")
    print(f"Canonical AGENTS.md SHA-256: {source_digest}")


if __name__ == "__main__":
    main()
