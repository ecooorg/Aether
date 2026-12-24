#!/usr/bin/env python3
"""Validate the five canonical VERSION files and VERSION-only contracts."""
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


def read_version(name: str, root: Path) -> str:
    path = root / "VERSION"
    if not path.is_file():
        fail(f"{name}: missing root VERSION")
    raw = path.read_text(encoding="utf-8")
    if raw != raw.strip() + "\n" or not SEMVER.fullmatch(raw.strip()):
        fail(f"{name}: VERSION must contain exactly one SemVer value and trailing newline")
    return raw.strip()


def main() -> None:
    versions: dict[str, str] = {}
    for name, root in REPOS.items():
        if not root.is_dir():
            fail(f"missing checked-out repository: {name}")
        versions[name] = read_version(name, root)

    history_path = ROOT / "VERSION_HISTORY.json"
    try:
        history = json.loads(history_path.read_text(encoding="utf-8"))
        records = {item.get("repository", "").split("/", 1)[-1]: item for item in history["repositories"]}
    except (OSError, ValueError, KeyError, TypeError) as exc:
        fail(f"VERSION_HISTORY.json is invalid: {exc}")
    expected_baselines = {
        "Aether": ("1.0.0", None),
        "Aether_Genesis": ("1.0.0", "0.12.22"),
        "Aether_Reverse": ("5.0.0", "4.177.0"),
        "Aether_Lab": ("1.0.0", "0.14.36"),
        "Aether-data": ("1.0.0", None),
    }
    if history.get("schema_version") != "1.0.0" or set(records) != set(REPOS):
        fail("VERSION_HISTORY.json must preserve exactly the five adoption provenance records")
    for name, expected in expected_baselines.items():
        record = records[name]
        if (record.get("adoption_version"), record.get("legacy_last_version")) != expected:
            fail(f"VERSION_HISTORY.json has invalid migration provenance for {name}")

    genesis = REPOS["Aether_Genesis"]
    if any((genesis / path).exists() for path in (
        "VERSION_CYCLE", "VERSION_CYCLES.json", "scripts/release_version.py",
        ".github/workflows/version-cycle.yml",
    )):
        fail("Genesis legacy cycle-based versioning is still active")
    genesis_project = (genesis / "pyproject.toml").read_text(encoding="utf-8")
    if 'dynamic = ["version"]' not in genesis_project or '[tool.hatch.version]\npath = "VERSION"' not in genesis_project:
        fail("Genesis package metadata must derive directly from root VERSION")
    if "__version__" in (genesis / "src/aether_genesis/__init__.py").read_text(encoding="utf-8"):
        fail("Genesis source must not define a duplicate __version__")

    reverse = REPOS["Aether_Reverse"]
    package = json.loads((reverse / "package.json").read_text(encoding="utf-8"))
    lock = json.loads((reverse / "package-lock.json").read_text(encoding="utf-8"))
    server = json.loads((reverse / "server.json").read_text(encoding="utf-8"))
    if "version" in package or "version" in lock or "version" in lock.get("packages", {}).get("", {}) or "version" in server:
        fail("Reverse package/lock/server manifests must not define a product version")
    if (reverse / "src/core-version.ts").exists():
        fail("Reverse src/core-version.ts is retired")
    runtime_version = (reverse / "src/version.ts").read_text(encoding="utf-8")
    if "VERSION" not in runtime_version or "readFileSync" not in runtime_version:
        fail("Reverse runtime version accessor must read root VERSION")

    lab = REPOS["Aether_Lab"]
    lab_project = (lab / "pyproject.toml").read_text(encoding="utf-8")
    if 'version = {file = ["VERSION"]}' not in lab_project:
        fail("Lab package metadata must read root VERSION directly")
    polygon_init = (lab / "polygon/__init__.py").read_text(encoding="utf-8")
    if 'parents[1] / "VERSION"' not in polygon_init:
        fail("Lab polygon runtime version must read root VERSION directly")
    ace_init = (lab / "cognitive/ace/__init__.py").read_text(encoding="utf-8")
    if "parents[2] / \"VERSION\"" not in ace_init:
        fail("Lab ACE runtime version must read repository root VERSION")

    for name, version in versions.items():
        print(f"{name}: {version}")
    print("VERSION-only validation passed across all five repositories.")


if __name__ == "__main__":
    main()
