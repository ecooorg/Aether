#!/usr/bin/env python3
"""Reconcile evidence-backed project updates into the canonical ecosystem register."""
from __future__ import annotations

import argparse
import copy
import hashlib
import json
import os
import subprocess
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
REGISTER_PATH = ROOT / "AETHER_EXECUTION_REGISTER.json"
UI_PATH = ROOT / "control-center" / "ui" / "execution-register.json"
STATUS_KEYS = ("queued", "in_progress", "blocked", "review_required", "completed", "retired")
TARGETS = {
    "ecooorg/Aether_Genesis": {
        "directory": ROOT / "targets" / "Aether_Genesis",
        "project": "Aether_Genesis",
        "view_path": "execution-register.json",
        "accepts_updates": True,
    },
    "ecooorg/Aether_Reverse": {
        "directory": ROOT / "targets" / "Aether_Reverse",
        "project": "Aether_Reverse",
        "view_path": "aether-ui/execution-register.json",
        "accepts_updates": True,
    },
    "ecooorg/Aether_Lab": {
        "directory": ROOT / "targets" / "Aether_Lab",
        "project": "Aether_Lab",
        "view_path": "execution-register.json",
        "accepts_updates": True,
    },
    "ecooorg/Aether-data": {
        "directory": ROOT / "targets" / "Aether-data",
        "project": "Aether-data",
        "view_path": "EXECUTION_REGISTER_VIEW.json",
        "accepts_updates": False,
    },
}
REPOSITORY_DIRECTORIES = {
    "ecooorg/Aether": ROOT,
    **{name: item["directory"] for name, item in TARGETS.items()},
}


def utc_now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def git(cwd: Path, *args: str, check: bool = True) -> str:
    result = subprocess.run(
        ["git", *args], cwd=cwd, text=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE
    )
    if check and result.returncode:
        raise RuntimeError(f"git {' '.join(args)} failed in {cwd}: {result.stderr.strip()}")
    return result.stdout.strip()


def git_bytes(cwd: Path, *args: str) -> bytes:
    result = subprocess.run(
        ["git", *args], cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.PIPE
    )
    if result.returncode:
        raise RuntimeError(result.stderr.decode("utf-8", errors="replace").strip())
    return result.stdout


def status_counts(items: list[dict[str, Any]]) -> dict[str, int]:
    counts = {key: 0 for key in STATUS_KEYS}
    for item in items:
        status = item.get("status")
        if status not in counts:
            raise ValueError(f"Unsupported task status: {status}")
        counts[status] += 1
    counts["total"] = len(items)
    return counts


def validate_register(register: dict[str, Any]) -> None:
    if not isinstance(register, dict):
        raise ValueError("Canonical register root must be a JSON object")
    required = {
        "schemaVersion", "registerVersion", "canonical", "statuses",
        "projects", "counts", "items", "intakeReceipts", "processedUpdates",
    }
    missing = sorted(required - register.keys())
    if missing:
        raise ValueError(f"Canonical register is missing fields: {missing}")
    if register["schemaVersion"] != "aether-execution-register@1":
        raise ValueError("Unsupported canonical register schemaVersion")
    if not isinstance(register["items"], list):
        raise ValueError("items must be an array")
    ids: set[str] = set()
    project_ids: set[str] = set()
    task_indexes: set[str] = set()
    for item in register["items"]:
        for field in ("id", "task_index", "projectId", "owner", "projects", "task", "status", "evidence", "depends_on", "initial_status_provenance"):
            if field not in item:
                raise ValueError(f"Task record is missing {field}: {item.get('id')}")
        if item["id"] in ids or item["projectId"] in project_ids:
            raise ValueError(f"Duplicate task identifier: {item['id']}")
        ids.add(item["id"])
        project_ids.add(item["projectId"])
        task_index = item["task_index"]
        if not isinstance(task_index, str) or len(task_index) != 5 or task_index[1] != "-":
            raise ValueError(f"Invalid task_index for {item['id']}: {task_index}")
        if task_index in task_indexes:
            raise ValueError(f"Duplicate task_index: {task_index}")
        task_indexes.add(task_index)
        prefix = "P" if len(item["projects"]) > 1 else {"Aether": "A", "Aether_Genesis": "G", "Aether_Reverse": "R", "Aether_Lab": "L", "Aether-data": "D"}.get(item["owner"])
        if task_index[0] != prefix or not task_index[2:].isdigit():
            raise ValueError(f"Task index prefix/sequence mismatch for {item['id']}: {task_index}")
        if item["status"] not in STATUS_KEYS:
            raise ValueError(f"Invalid status for {item['id']}: {item['status']}")
        if not isinstance(item["projects"], list) or not item["projects"]:
            raise ValueError(f"Task projects must be a non-empty array: {item['id']}")
        if not isinstance(item["evidence"], list):
            raise ValueError(f"Task evidence must be an array: {item['id']}")
    for item in register["items"]:
        for dependency in item["depends_on"]:
            if dependency not in ids or dependency == item["id"]:
                raise ValueError(f"Invalid dependency for {item['id']}: {dependency}")
        provenance = item["initial_status_provenance"]
        if provenance.get("kind") == "owner_decision":
            # a task added later: it says who decided and when, and cannot arrive already completed
            if not provenance.get("decided_at") or (item["status"] == "completed" and not item["evidence"]):
                raise ValueError(f"Invalid status provenance for {item['id']}")
        elif provenance.get("kind") != "legacy_snapshot" or not isinstance(provenance.get("revalidated_by_current_intake_gate"), bool):
            raise ValueError(f"Invalid status provenance for {item['id']}")
    expected = status_counts(register["items"])
    if register["counts"] != expected:
        raise ValueError(f"Register counts do not match items: expected {expected}, got {register['counts']}")
    if not isinstance(register["intakeReceipts"], list) or not isinstance(register["processedUpdates"], list):
        raise ValueError("Intake receipt collections must be arrays")


def build_view(register: dict[str, Any], repository: str, canonical_revision: str) -> dict[str, Any]:
    project = TARGETS[repository]["project"]
    if repository == "ecooorg/Aether-data":
        selected = [item for item in register["items"] if item["owner"] == "Aether-data"]
        scope = "private-operational-summary"
    else:
        selected = [
            item for item in register["items"]
            if project in item["projects"] or item["owner"] == project
        ]
        scope = "project-and-shared"
    items = copy.deepcopy(selected)
    return {
        "schemaVersion": register["schemaVersion"],
        "title": register["title"],
        "canonicalRepository": "ecooorg/Aether",
        "canonicalPath": "AETHER_EXECUTION_REGISTER.json",
        "canonicalRevision": canonical_revision,
        "viewRepository": repository,
        "viewScope": scope,
        "snapshotDate": register["snapshotDate"],
        "statuses": register["statuses"],
        "projects": register["projects"],
        "counts": status_counts(items),
        "items": items,
    }


def api_get_run(repository: str, run_id: int, token: str) -> dict[str, Any]:
    url = f"https://api.github.com/repos/{repository}/actions/runs/{run_id}"
    request = urllib.request.Request(url, headers={
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        **({"Authorization": f"Bearer {token}"} if token else {}),
    })
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            return json.loads(response.read().decode("utf-8"))
    except (urllib.error.URLError, urllib.error.HTTPError) as exc:
        raise ValueError(f"Unable to verify workflow run {run_id}: {exc}") from exc


def verify_ancestor(directory: Path, commit_sha: str) -> None:
    if not isinstance(commit_sha, str) or len(commit_sha) != 40 or any(char not in "0123456789abcdef" for char in commit_sha):
        raise ValueError("source SHA must be a full 40-character commit SHA")
    git(directory, "cat-file", "-e", f"{commit_sha}^{{commit}}")
    result = subprocess.run(
        ["git", "merge-base", "--is-ancestor", commit_sha, "HEAD"], cwd=directory
    )
    if result.returncode:
        raise ValueError("Evidence commit is not an ancestor of the checked-out main")


def verify_independent_report(
    report: dict[str, Any], source_repository: str, source_sha: str, task_id: str
) -> dict[str, Any]:
    repository = report.get("repository")
    if not isinstance(repository, str) or repository == source_repository:
        raise ValueError("Independent validation must come from a different repository")
    if repository not in REPOSITORY_DIRECTORIES:
        raise ValueError(f"Unsupported independent validation repository: {repository}")
    directory = REPOSITORY_DIRECTORIES[repository]
    commit_sha = report.get("commit_sha")
    verify_ancestor(directory, commit_sha)
    path = report.get("path")
    if not isinstance(path, str) or not path or Path(path).is_absolute() or ".." in Path(path).parts:
        raise ValueError("Independent validation path is unsafe")
    payload = git_bytes(directory, "show", f"{commit_sha}:{path}")
    digest = hashlib.sha256(payload).hexdigest()
    if digest != report.get("sha256"):
        raise ValueError("Independent validation report digest mismatch")
    try:
        document = json.loads(payload.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise ValueError("Independent validation report must be UTF-8 JSON") from exc
    expected = {
        "verdict": "accepted",
        "source_repository": source_repository,
        "source_sha": source_sha,
        "task_id": task_id,
    }
    for key, value in expected.items():
        if document.get(key) != value:
            raise ValueError(f"Independent validation report has invalid {key}")
    return {
        "repository": repository,
        "commit_sha": commit_sha,
        "path": path,
        "sha256": digest,
        "verdict": "accepted",
    }


def validate_proposal(
    proposal: dict[str, Any], source_repository: str, directory: Path,
    register: dict[str, Any], token: str,
) -> tuple[dict[str, Any], dict[str, Any]]:
    required = {
        "update_id", "task_id", "expected_previous_status", "requested_status",
        "source_repository", "source_sha", "created_at",
    }
    missing = sorted(required - proposal.keys())
    if missing:
        raise ValueError(f"Proposal is missing fields: {missing}")
    if proposal["source_repository"] != source_repository:
        raise ValueError("Proposal source_repository does not match its containing repository")
    if proposal["requested_status"] not in STATUS_KEYS:
        raise ValueError("Proposal requested_status is unsupported")
    try:
        datetime.fromisoformat(proposal["created_at"].replace("Z", "+00:00"))
    except (AttributeError, ValueError) as exc:
        raise ValueError("created_at must be an ISO-8601 timestamp") from exc
    verify_ancestor(directory, proposal["source_sha"])
    item = next((entry for entry in register["items"] if entry["id"] == proposal["task_id"]), None)
    if item is None:
        raise ValueError(f"Unknown task_id: {proposal['task_id']}")
    project = TARGETS[source_repository]["project"]
    if project not in item["projects"] and item["owner"] != project:
        raise ValueError("Source repository is not an authorized project for this task")
    if proposal["expected_previous_status"] != item["status"]:
        raise ValueError("expected_previous_status does not match the canonical status")
    requested = proposal["requested_status"]
    if item["status"] == "completed" and requested != "completed" and not proposal.get("reopen_reason"):
        raise ValueError("Reopening a completed task requires reopen_reason")
    evidence = proposal.get("evidence", [])
    if not isinstance(evidence, list):
        raise ValueError("evidence must be an array")
    independent = None
    workflow_run = None
    if requested == "completed":
        run_id = proposal.get("workflow_run_id")
        if not isinstance(run_id, int) or isinstance(run_id, bool):
            raise ValueError("completed proposals require workflow_run_id")
        workflow_run = api_get_run(source_repository, run_id, token)
        if (
            workflow_run.get("head_sha") != proposal["source_sha"]
            or workflow_run.get("head_branch") != "main"
            or workflow_run.get("status") != "completed"
            or workflow_run.get("conclusion") != "success"
        ):
            raise ValueError("Workflow evidence is not a successful run on the exact source SHA on main")
        independent = verify_independent_report(
            proposal.get("independent_validation", {}),
            source_repository,
            proposal["source_sha"],
            proposal["task_id"],
        )
    accepted = {
        "update_id": proposal["update_id"],
        "task_id": proposal["task_id"],
        "requested_status": requested,
        "source_repository": source_repository,
        "source_sha": proposal["source_sha"],
        "workflow_run_id": proposal.get("workflow_run_id"),
        "independent_validation": independent,
        "evidence": evidence,
    }
    return item, accepted


def reconcile_updates(register: dict[str, Any], token: str) -> bool:
    processed = set(register["processedUpdates"])
    seen_update_ids = {receipt.get("update_id") for receipt in register["intakeReceipts"]}
    changed = False
    for repository, config in TARGETS.items():
        if not config["accepts_updates"]:
            continue
        directory = config["directory"]
        inbox = directory / ".execution-register" / "updates"
        if not inbox.exists():
            continue
        for path in sorted(inbox.glob("*.json")):
            payload = path.read_bytes()
            digest = hashlib.sha256(payload).hexdigest()
            key = f"{repository}:{path.name}:{digest}"
            if key in processed:
                continue
            now = utc_now()
            receipt: dict[str, Any] = {
                "proposal_path": f".execution-register/updates/{path.name}",
                "proposal_sha256": digest,
                "source_repository": repository,
                "processed_at": now,
            }
            try:
                proposal = json.loads(payload.decode("utf-8"))
                if not isinstance(proposal, dict):
                    raise ValueError("Proposal root must be a JSON object")
                if proposal.get("update_id") in seen_update_ids:
                    raise ValueError("Duplicate update_id")
                item, accepted = validate_proposal(proposal, repository, directory, register, token)
                item["status"] = accepted["requested_status"]
                item["updated_at"] = proposal["created_at"]
                item["updated_by"] = repository
                item["evidence"].append({
                    "kind": "execution_register_update",
                    "proposal_sha256": digest,
                    **accepted,
                })
                receipt.update({
                    "update_id": proposal["update_id"],
                    "task_id": proposal["task_id"],
                    "decision": "accepted",
                    "resulting_status": accepted["requested_status"],
                })
                seen_update_ids.add(proposal["update_id"])
                print(f"Accepted {repository} update {proposal['update_id']} for {proposal['task_id']}")
            except (UnicodeDecodeError, json.JSONDecodeError, ValueError, RuntimeError, TypeError, KeyError, AttributeError) as exc:
                receipt.update({
                    "update_id": None,
                    "decision": "rejected",
                    "reason": str(exc),
                })
                print(f"Rejected {repository} proposal {path.name}: {exc}")
            register["processedUpdates"].append(key)
            register["intakeReceipts"].append(receipt)
            processed.add(key)
            changed = True
    if changed:
        register["counts"] = status_counts(register["items"])
        register["lastReconciledAt"] = utc_now()
    return changed


PUSH_ATTEMPTS = 5


def commit_and_push(
    directory: Path, paths: list[str], message: str, ignored_paths: tuple[str, ...] = (), rebase_on_reject: bool = False
) -> str:
    status_result = subprocess.run(
        ["git", "status", "--porcelain"], cwd=directory, text=True,
        stdout=subprocess.PIPE, stderr=subprocess.PIPE,
    )
    if status_result.returncode:
        raise RuntimeError(f"Unable to inspect git status in {directory}: {status_result.stderr.strip()}")
    status = [
        line for line in status_result.stdout.splitlines()
        if not any(
            line[3:].strip() == ignored.rstrip("/")
            or line[3:].strip().startswith(ignored.rstrip("/") + "/")
            for ignored in ignored_paths
        )
    ]
    allowed = set(paths)
    unexpected = [
        line for line in status
        if line[3:].strip() not in allowed
        and not any(line[3:].strip().startswith(path.rstrip("/") + "/") for path in allowed)
        and not any(line[3:].strip() == ignored or line[3:].strip().startswith(ignored.rstrip("/") + "/") for ignored in ignored_paths)
    ]
    if unexpected:
        raise RuntimeError(f"Refusing to commit unrelated changes in {directory}: {unexpected}")
    if not status:
        return git(directory, "rev-parse", "HEAD")
    git(directory, "add", "--", *paths)
    git(directory, "config", "user.name", "github-actions[bot]")
    git(directory, "config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com")
    git(directory, "commit", "-m", message)
    for attempt in range(1, PUSH_ATTEMPTS + 1):
        try:
            git(directory, "push", "origin", "HEAD:main")
            break
        except RuntimeError:
            if not rebase_on_reject or attempt == PUSH_ATTEMPTS:
                raise
            git(directory, "pull", "--rebase", "--autostash", "origin", "main")
    return git(directory, "rev-parse", "HEAD")


def register_revision() -> str:
    """Last commit that changed the register, so unrelated canonical commits do not churn the views."""
    if git(ROOT, "rev-parse", "--is-shallow-repository") == "true":
        raise RuntimeError("Canonical checkout needs full history (fetch-depth: 0)")
    return git(ROOT, "log", "-1", "--format=%H", "--", REGISTER_PATH.relative_to(ROOT).as_posix())


def write_json(path: Path, document: dict[str, Any]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(document, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def data_manifest_for_tree(directory: Path, stored: dict[str, Any]) -> dict[str, Any]:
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


def refresh_data_manifest(directory: Path) -> None:
    manifest_path = directory / "MANIFEST.json"
    stored = json.loads(manifest_path.read_text(encoding="utf-8"))
    updated = data_manifest_for_tree(directory, stored)
    manifest_path.write_text(json.dumps(updated, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def sync() -> None:
    if git(ROOT, "branch", "--show-current") != "main":
        raise RuntimeError("Canonical checkout must be on main")
    for repository, config in TARGETS.items():
        if git(config["directory"], "branch", "--show-current") != "main":
            raise RuntimeError(f"{repository} checkout must be on main")
    register = json.loads(REGISTER_PATH.read_text(encoding="utf-8"))
    validate_register(register)
    token = os.environ.get("GH_TOKEN", "")
    changed = reconcile_updates(register, token)
    canonical_text = json.dumps(register, ensure_ascii=False, indent=2) + "\n"
    ui_text = canonical_text
    if changed or REGISTER_PATH.read_text(encoding="utf-8") != canonical_text or not UI_PATH.exists() or UI_PATH.read_text(encoding="utf-8") != ui_text or not (ROOT / "AETHER_EXECUTION_REGISTER.md").exists():
        REGISTER_PATH.write_text(canonical_text, encoding="utf-8")
        UI_PATH.parent.mkdir(parents=True, exist_ok=True)
        UI_PATH.write_text(ui_text, encoding="utf-8")
        subprocess.run([sys.executable, str(ROOT / "scripts" / "render_execution_register.py")], cwd=ROOT, check=True)
        commit_and_push(
            ROOT,
            ["AETHER_EXECUTION_REGISTER.json", "AETHER_EXECUTION_REGISTER.md", "control-center/ui/execution-register.json"],
            "Reconcile canonical ecosystem execution register",
            ignored_paths=("targets", "scripts/__pycache__"),
            rebase_on_reject=True,
        )
    else:
        subprocess.run([sys.executable, str(ROOT / "scripts" / "render_execution_register.py")], cwd=ROOT, check=True)
        commit_and_push(ROOT, ["AETHER_EXECUTION_REGISTER.md"], "Refresh owner-facing Markdown execution register",
                        ignored_paths=("targets", "scripts/__pycache__"), rebase_on_reject=True)
    subprocess.run([sys.executable, str(ROOT / "scripts" / "render_execution_register.py"), "--check"], cwd=ROOT, check=True)
    canonical_revision = register_revision()
    for repository, config in TARGETS.items():
        print(f"{repository}: view synchronized at {publish_view(register, repository, config, canonical_revision)}")
    print(f"Canonical revision: {canonical_revision}")


def publish_view(register: dict[str, Any], repository: str, config: dict[str, Any], canonical_revision: str) -> str:
    """Regenerate the view on the newest mirror head until the push is accepted."""
    directory = config["directory"]
    for attempt in range(1, PUSH_ATTEMPTS + 1):
        git(directory, "fetch", "--depth=1", "origin", "main")
        git(directory, "reset", "--hard", "FETCH_HEAD")
        exact = False
        if repository == "ecooorg/Aether-data":
            stored = json.loads((directory / "MANIFEST.json").read_text(encoding="utf-8"))
            exact = data_manifest_for_tree(directory, stored) == stored
        view_path = directory / config["view_path"]
        view = build_view(register, repository, canonical_revision)
        write_json(view_path, view)
        paths = [config["view_path"]]
        if config["accepts_updates"]:
            marker = directory / ".execution-register" / "updates" / ".gitkeep"
            marker.parent.mkdir(parents=True, exist_ok=True)
            if not marker.exists():
                marker.write_text("", encoding="utf-8")
            paths.append(".execution-register")
        # A manifest already drifted by live writers stays with its own writer: refreshing it
        # here would carry stale jsonl_rows.
        if exact and git(directory, "status", "--porcelain"):
            refresh_data_manifest(directory)
            paths.append("MANIFEST.json")
        try:
            return commit_and_push(directory, paths, "Sync project execution register view from Aether")
        except RuntimeError:
            if attempt == PUSH_ATTEMPTS:
                raise
    raise AssertionError("unreachable")


def verify() -> None:
    register = json.loads(REGISTER_PATH.read_text(encoding="utf-8"))
    validate_register(register)
    canonical_text = json.dumps(register, ensure_ascii=False, indent=2) + "\n"
    if UI_PATH.read_text(encoding="utf-8") != canonical_text:
        raise RuntimeError("Aether Control Center register is not identical to the canonical JSON")
    canonical_revision = register_revision()
    for repository, config in TARGETS.items():
        expected = build_view(register, repository, canonical_revision)
        path = config["directory"] / config["view_path"]
        actual = json.loads(path.read_text(encoding="utf-8"))
        if actual != expected:
            raise RuntimeError(f"{repository} projection does not match the canonical register")
        if config["accepts_updates"] and not (
            config["directory"] / ".execution-register" / "updates" / ".gitkeep"
        ).exists():
            raise RuntimeError(f"{repository} update inbox is missing")
    print("Canonical register and all four repository projections verified.")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--verify", action="store_true")
    parser.add_argument("--check-canonical", action="store_true")
    args = parser.parse_args()
    try:
        register = json.loads(REGISTER_PATH.read_text(encoding="utf-8"))
        validate_register(register)
        if args.check_canonical:
            print("Canonical register validation passed.")
            return 0
        if args.verify:
            verify()
            return 0
        sync()
        verify()
        return 0
    except (OSError, json.JSONDecodeError, ValueError, RuntimeError) as exc:
        print(f"Execution register synchronization failed closed: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
