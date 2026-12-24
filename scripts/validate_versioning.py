#!/usr/bin/env python3
"""Validate the ecosystem's canonical VERSION files and derived metadata."""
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
SEMVER = re.compile(
    r"^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)"
    r"(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?"
    r"(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$"
)


def fail(message: str) -> None:
    raise SystemExit(f"VERSIONING ERROR: {message}")


def read_version(repo: str, path: Path) -> str:
    version_file = path / "VERSION"
    if not version_file.is_file():
        fail(f"{repo}: missing root VERSION")
    raw = version_file.read_text(encoding="utf-8")
    if raw != raw.strip() + "\n" or not SEMVER.fullmatch(raw.strip()):
        fail(f"{repo}: VERSION must contain exactly one valid SemVer string and newline")
    return raw.strip()


def json_version(path: Path, key: str = "version") -> str:
    try:
        return str(json.loads(path.read_text(encoding="utf-8"))[key])
    except (OSError, ValueError, KeyError, TypeError) as exc:
        fail(f"cannot read {path.relative_to(ROOT)} version: {exc}")


def require_equal(repo: str, version: str, label: str, actual: str) -> None:
    if actual != version:
        fail(f"{repo}: VERSION={version}, but {label}={actual}")


def main() -> None:
    versions: dict[str, str] = {}
    for name, path in REPOS.items():
        if not path.is_dir():
            fail(f"missing checked-out repository: {name}")
        versions[name] = read_version(name, path)

    genesis = REPOS["Aether_Genesis"] / "VERSION_CYCLES.json"
    try:
        cycles = json.loads(genesis.read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        fail(f"Genesis VERSION_CYCLES.json is invalid: {exc}")
    if not isinstance(cycles, list) or not cycles:
        fail("Genesis VERSION_CYCLES.json must be a non-empty legacy/history array")
    require_equal("Aether_Genesis", versions["Aether_Genesis"], "last VERSION_CYCLES.json record", str(cycles[-1].get("version")))
    genesis_project = REPOS["Aether_Genesis"] / "pyproject.toml"
    project_text = genesis_project.read_text(encoding="utf-8")
    project_match = re.search(r'^version = "([^"]+)"
    reverse = REPOS["Aether_Reverse"]
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "package.json", json_version(reverse / "package.json"))
    lock = json.loads((reverse / "package-lock.json").read_text(encoding="utf-8"))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "package-lock.json root", str(lock.get("version")))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "package-lock.json packages['']", str(lock.get("packages", {}).get("", {}).get("version")))
    server = json.loads((reverse / "server.json").read_text(encoding="utf-8"))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "server.json", str(server.get("version")))
    source = (reverse / "src" / "core-version.ts").read_text(encoding="utf-8")
    if f"VERSION = '{versions['Aether_Reverse']}'" not in source:
        fail("Aether_Reverse: src/core-version.ts does not match root VERSION")

    lab_init = REPOS["Aether_Lab"] / "polygon" / "__init__.py"
    lab_source = lab_init.read_text(encoding="utf-8")
    if f'__version__ = "{versions["Aether_Lab"]}"' not in lab_source:
        fail("Aether_Lab: polygon/__init__.py does not match root VERSION")

    for name, version in versions.items():
        print(f"{name}: {version}")
    print("Versioning validation passed; root VERSION is canonical in all five repositories.")


if __name__ == "__main__":
    main()
, project_text, re.MULTILINE)
    if project_match is None:
        fail("Aether_Genesis: pyproject.toml has no static project version")
    require_equal("Aether_Genesis", versions["Aether_Genesis"], "pyproject.toml", project_match.group(1))
    genesis_init = REPOS["Aether_Genesis"] / "src" / "aether_genesis" / "__init__.py"
    init_text = genesis_init.read_text(encoding="utf-8")
    init_match = re.search(r'^__version__ = "([^"]+)"
    reverse = REPOS["Aether_Reverse"]
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "package.json", json_version(reverse / "package.json"))
    lock = json.loads((reverse / "package-lock.json").read_text(encoding="utf-8"))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "package-lock.json root", str(lock.get("version")))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "package-lock.json packages['']", str(lock.get("packages", {}).get("", {}).get("version")))
    server = json.loads((reverse / "server.json").read_text(encoding="utf-8"))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "server.json", str(server.get("version")))
    source = (reverse / "src" / "core-version.ts").read_text(encoding="utf-8")
    if f"VERSION = '{versions['Aether_Reverse']}'" not in source:
        fail("Aether_Reverse: src/core-version.ts does not match root VERSION")

    lab_init = REPOS["Aether_Lab"] / "polygon" / "__init__.py"
    lab_source = lab_init.read_text(encoding="utf-8")
    if f'__version__ = "{versions["Aether_Lab"]}"' not in lab_source:
        fail("Aether_Lab: polygon/__init__.py does not match root VERSION")

    for name, version in versions.items():
        print(f"{name}: {version}")
    print("Versioning validation passed; root VERSION is canonical in all five repositories.")


if __name__ == "__main__":
    main()
, init_text, re.MULTILINE)
    if init_match is None:
        fail("Aether_Genesis: package __version__ is missing")
    require_equal("Aether_Genesis", versions["Aether_Genesis"], "src/aether_genesis/__init__.py", init_match.group(1))

    reverse = REPOS["Aether_Reverse"]
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "package.json", json_version(reverse / "package.json"))
    lock = json.loads((reverse / "package-lock.json").read_text(encoding="utf-8"))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "package-lock.json root", str(lock.get("version")))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "package-lock.json packages['']", str(lock.get("packages", {}).get("", {}).get("version")))
    server = json.loads((reverse / "server.json").read_text(encoding="utf-8"))
    require_equal("Aether_Reverse", versions["Aether_Reverse"], "server.json", str(server.get("version")))
    source = (reverse / "src" / "core-version.ts").read_text(encoding="utf-8")
    if f"VERSION = '{versions['Aether_Reverse']}'" not in source:
        fail("Aether_Reverse: src/core-version.ts does not match root VERSION")

    lab_init = REPOS["Aether_Lab"] / "polygon" / "__init__.py"
    lab_source = lab_init.read_text(encoding="utf-8")
    if f'__version__ = "{versions["Aether_Lab"]}"' not in lab_source:
        fail("Aether_Lab: polygon/__init__.py does not match root VERSION")

    for name, version in versions.items():
        print(f"{name}: {version}")
    print("Versioning validation passed; root VERSION is canonical in all five repositories.")


if __name__ == "__main__":
    main()
