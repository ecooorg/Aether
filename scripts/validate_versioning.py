#!/usr/bin/env python3
"""Validate canonical VERSION files and every known derived version field."""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REPOS = {
    "Aether": ROOT,
    "Aether_Genesis": ROOT / "targets" / "Aether_Genesis",
    "Aether_Reverse": ROOT / "targets" / "Aether_Reverse",
    "Aether_Lab": ROOT / "targets" / "Aether_Lab",
    "Aether-data": ROOT / "targets" / "Aether-data",
}
SEMVER = re.compile(r"^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$")

def fail(message: str) -> None:
    raise SystemExit(f"VERSIONING ERROR: {message}")


def read_version(repo: str, path: Path) -> str:
    file = path / "VERSION"
    if not file.is_file():
        fail(f"{repo}: missing root VERSION")
    raw = file.read_text(encoding="utf-8")
    if raw != raw.strip() + "\n" or not SEMVER.fullmatch(raw.strip()):
        fail(f"{repo}: VERSION must contain exactly one valid SemVer string and newline")
    return raw.strip()


def require_equal(repo: str, expected: str, label: str, actual: object) -> None:
    if actual != expected:
        fail(f"{repo}: VERSION={expected}, but {label}={actual}")


def main() -> None:
    versions: dict[str, str] = {}
    for name, path in REPOS.items():
        if not path.is_dir():
            fail(f"missing checked-out repository: {name}")
        versions[name] = read_version(name, path)

    history_path = ROOT / "VERSION_HISTORY.json"
    try:
        history = json.loads(history_path.read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        fail(f"VERSION_HISTORY.json is invalid: {exc}")
    expected_baselines = {
        "Aether": ("1.0.0", None),
        "Aether_Genesis": ("1.0.0", "0.12.22"),
        "Aether_Reverse": ("5.0.0", "4.177.0"),
        "Aether_Lab": ("1.0.0", "0.14.36"),
        "Aether-data": ("1.0.0", None),
    }
    if history.get("schema_version") != "1.0.0":
        fail("VERSION_HISTORY.json has an unsupported schema version")
    records = {item.get("repository", "").split("/", 1)[-1]: item for item in history.get("repositories", [])}
    if set(records) != set(REPOS):
        fail("VERSION_HISTORY.json must contain exactly the five ecosystem repositories")
    for name, (baseline, legacy) in expected_baselines.items():
        record = records[name]
        if record.get("adoption_version") != baseline or record.get("legacy_last_version") != legacy:
            fail(f"VERSION_HISTORY.json has incorrect adoption/legacy provenance for {name}")

    genesis = REPOS["Aether_Genesis"]
    cycles = json.loads((genesis / "VERSION_CYCLES.json").read_text(encoding="utf-8"))
    if not isinstance(cycles, list) or not cycles:
        fail("Genesis VERSION_CYCLES.json must be a non-empty history array")
    require_equal("Aether_Genesis", versions["Aether_Genesis"], "last VERSION_CYCLES.json record", cycles[-1].get("version"))
    project_text = (genesis / "pyproject.toml").read_text(encoding="utf-8")
    project_match = re.search(r'^version = "([^"]+)"$', project_text, re.MULTILINE)
    if project_match is None:
        fail("Genesis pyproject.toml has no static project version")
    require_equal("Aether_Genesis", versions["Aether_Genesis"], "pyproject.toml", project_match.group(1))
    init_text = (genesis / "src" / "aether_genesis" / "__init__.py").read_text(encoding="utf-8")
    init_match = re.search(r'^__version__ = "([^"]+)"$', init_text, re.MULTILINE)
    if init_match is None:
        fail("Genesis package __version__ is missing")
    require_equal("Aether_Genesis", versions["Aether_Genesis"], "package __version__", init_match.group(1))

    reverse = REPOS["Aether_Reverse"]
    package = json.loads((reverse / "package.json").read_text(encoding="utf-8"))
    lock = json.loads((reverse / "package-lock.json").read_text(encoding="utf-8"))
    server = json.loads((reverse / "server.json").read_text(encoding="utf-8"))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "package.json", package.get("version"))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "package-lock.json", lock.get("version"))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "package-lock root package", lock.get("packages", {}).get("", {}).get("version"))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "server.json", server.get("version"))
    reverse_source = (reverse / "src" / "core-version.ts").read_text(encoding="utf-8")
    if f"VERSION = '{versions['Aether_Reverse']}'" not in reverse_source:
        fail("Aether_Reverse src/core-version.ts does not match root VERSION")

    lab = REPOS["Aether_Lab"]
    lab_source = (lab / "polygon" / "__init__.py").read_text(encoding="utf-8")
    if f'__version__ = "{versions["Aether_Lab"]}"' not in lab_source:
        fail("Aether_Lab polygon.__version__ does not match root VERSION")

    for name, version in versions.items():
        print(f"{name}: {version}")
    print("Versioning validation passed across all five repositories.")


if __name__ == "__main__":
    main()
