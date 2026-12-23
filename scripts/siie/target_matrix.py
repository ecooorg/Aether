"""Expand one shared strategic package into the four independent evolution lanes.

Each executor receives every injection against both pinned project twins. This module
only creates deterministic work descriptors; it does not invoke agents, edit trees,
execute candidates, or grant promotion authority.
"""
from __future__ import annotations

import hashlib
import json
import re
from typing import Any

SCHEMA = "siie-four-lane-matrix@1"
LANES = (
    ("genesis", "twin_genesis", "ecooorg/Aether_Genesis"),
    ("genesis", "twin_revers", "ecooorg/Aether_Reverse"),
    ("reverse", "twin_genesis", "ecooorg/Aether_Genesis"),
    ("reverse", "twin_revers", "ecooorg/Aether_Reverse"),
)
ID_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._:-]{2,127}$")


class MatrixError(ValueError):
    pass


def expand_package(package: dict[str, Any]) -> list[dict[str, Any]]:
    if not isinstance(package, dict) or not isinstance(package.get("manifest"), dict):
        raise MatrixError("package_manifest_missing")
    package_id = package["manifest"].get("package_id")
    if not isinstance(package_id, str) or not ID_RE.fullmatch(package_id):
        raise MatrixError("invalid_package_id")
    items = package.get("items")
    if not isinstance(items, list) or not items:
        raise MatrixError("package_items_missing")
    seen: set[str] = set()
    rows: list[dict[str, Any]] = []
    for item in items:
        if not isinstance(item, dict):
            raise MatrixError("item_must_be_object")
        task_id = item.get("id")
        if not isinstance(task_id, str) or not ID_RE.fullmatch(task_id) or task_id in seen:
            raise MatrixError("invalid_or_duplicate_task_id")
        seen.add(task_id)
        declared_target = item.get("target")
        if declared_target not in {"genesis", "reverse", "both"}:
            raise MatrixError(f"unsupported_target:{task_id}")
        # Both target classes are deliberately run for each executor. A
        # target-specific task may be adapted, but not silently omitted.
        for executor, twin, target_repository in LANES:
            if declared_target not in {"both", twin.removeprefix("twin_")}:
                continue
            execution_id = f"{package_id}:{executor}:{twin}:{task_id}"
            rows.append({
                "schema": SCHEMA,
                "execution_id": execution_id,
                "package_id": package_id,
                "task_id": task_id,
                "executor": executor,
                "twin": twin,
                "target_repository": target_repository,
                "target_path": twin,
                "item": item,
                "candidate_execution_allowed": False,
                "promotion_allowed": False,
                "live_source_write_allowed": False,
                "independent_lab_evaluation_required": True,
            })
    expected = sum(4 if item.get("target") == "both" else 2 for item in items)
    if len(rows) != expected:
        raise MatrixError("lane_expansion_incomplete")
    return rows


def matrix_digest(rows: list[dict[str, Any]]) -> str:
    encoded = json.dumps(rows, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    return hashlib.sha256(encoded.encode("utf-8")).hexdigest()
