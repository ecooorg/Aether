#!/usr/bin/env python3
"""Validate the Aether Roadmap/Register/NEXT ownership and traceability contract."""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REGISTER_PATH = ROOT / "AETHER_EXECUTION_REGISTER.json"
ROADMAP_PATH = ROOT / "AETHER_DEVELOPMENT_ROADMAP.md"
PROJECTS = {
    "Aether_Genesis": "targets/Aether_Genesis/NEXT.md",
    "Aether_Reverse": "targets/Aether_Reverse/NEXT.md",
    "Aether_Lab": "targets/Aether_Lab/NEXT.md",
}
ROADMAP_URL = "https://github.com/ecooorg/Aether/blob/main/AETHER_DEVELOPMENT_ROADMAP.md"
REGISTER_URL = "https://github.com/ecooorg/Aether/blob/main/AETHER_EXECUTION_REGISTER.json"


def fail(message: str) -> None:
    raise SystemExit(f"ERROR: {message}")


def main() -> None:
    register = json.loads(REGISTER_PATH.read_text(encoding="utf-8"))
    roadmap = ROADMAP_PATH.read_text(encoding="utf-8")
    if register.get("canonical") != {
        "repository": "ecooorg/Aether",
        "path": "AETHER_EXECUTION_REGISTER.json",
    }:
        fail("register canonical pointer is incorrect")
    if not isinstance(register.get("items"), list):
        fail("register items must be an array")

    ids: set[str] = set()
    roadmap_ids = set(re.findall(r"`(RM-[A-Z0-9-]+)`", roadmap))
    counts = {key: 0 for key in register.get("statuses", {})}
    for item in register["items"]:
        item_id = item.get("id")
        if not isinstance(item_id, str) or not item_id:
            fail("every register item must have a stable non-empty ID")
        if item_id in ids:
            fail(f"duplicate register ID: {item_id}")
        ids.add(item_id)
        owner = item.get("owner")
        if owner not in register.get("projects", {}):
            fail(f"{item_id}: unknown owner {owner!r}")
        status = item.get("status")
        if status not in counts:
            fail(f"{item_id}: unsupported status {status!r}")
        counts[status] += 1
        if not isinstance(item.get("depends_on", []), list):
            fail(f"{item_id}: depends_on must be an array")
        if not isinstance(item.get("evidence", []), list):
            fail(f"{item_id}: evidence must be an array")
        parents = item.get("roadmap_milestones")
        if not isinstance(parents, list) or not parents:
            fail(f"{item_id}: every coordinated item needs roadmap_milestones")
        unknown_parents = sorted(set(parents) - roadmap_ids)
        if unknown_parents:
            fail(f"{item_id}: unknown Roadmap milestone IDs {unknown_parents}")
        local_queue = item.get("local_queue")
        if owner in {"Aether_Genesis", "Aether_Reverse", "Aether_Lab"}:
            if not isinstance(local_queue, dict) or local_queue.get("repository") != f"ecooorg/{owner}" or local_queue.get("path") != "NEXT.md" or not local_queue.get("package"):
                fail(f"{item_id}: local_queue must identify its owning NEXT package")
        elif local_queue is not None:
            fail(f"{item_id}: only project-owned queue tasks may define local_queue")
        for dependency in item.get("depends_on", []):
            if dependency == item_id:
                fail(f"{item_id}: self-dependency")
            if dependency not in ids and dependency not in {
                later.get("id") for later in register["items"]
            }:
                fail(f"{item_id}: unknown dependency {dependency}")

    expected = {key: counts.get(key, 0) for key in register.get("statuses", {})}
    if register.get("counts") != {**expected, "total": len(register["items"])}:
        fail("register counts do not match item statuses")
    if not roadmap_ids:
        fail("Roadmap must define stable RM-* milestone identifiers")
    if "AETHER_EXECUTION_REGISTER.json" not in roadmap:
        fail("Roadmap must name the canonical JSON register")
    if "AETHER_EXECUTION_REGISTER.md" not in roadmap:
        fail("Roadmap must explicitly identify the Markdown register as historical")

    for project, relative_path in PROJECTS.items():
        path = ROOT / relative_path
        if not path.is_file():
            fail(f"missing local execution queue: {project}/{relative_path}")
        text = path.read_text(encoding="utf-8")
        if REGISTER_URL not in text:
            fail(f"{project}/NEXT.md must link to the canonical JSON register")
        if ROADMAP_URL not in text:
            fail(f"{project}/NEXT.md must link to the canonical Roadmap")
        if re.search(r"AETHER_EXECUTION_REGISTER\.md", text):
            fail(f"{project}/NEXT.md contains a stale link to the legacy Markdown register")

    print(
        "Execution architecture valid: "
        f"{len(ids)} unique register items; {len(roadmap_ids)} Roadmap milestones; "
        + ", ".join(f"{key}={value}" for key, value in counts.items())
        + f"; {len(PROJECTS)} local queues linked."
    )


if __name__ == "__main__":
    main()
