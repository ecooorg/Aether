"""Recording a verified session in a half: once, in order, and never from a changed bundle."""

from __future__ import annotations

import hashlib
import importlib.util
import json
import subprocess
from pathlib import Path

import pytest

SOURCE = Path(__file__).resolve().parents[2] / "mirror-assets" / "world_record.py"
SPEC = importlib.util.spec_from_file_location("world_record", SOURCE)
tool = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(tool)


def git(root: Path, *args: str) -> str:
    return subprocess.check_output(
        ["git", "-C", str(root), "-c", "user.name=t", "-c", "user.email=t@example.com", *args], text=True).strip()


@pytest.fixture
def root(tmp_path):
    root = tmp_path / "repo"
    (root / "champion").mkdir(parents=True)
    (root / "champion" / "__init__.py").write_text("VERSION = 1\n")
    git(root, "init", "-q")
    git(root, "add", ".")
    git(root, "commit", "-qm", "first")
    return root


def sealed(where: Path, root: Path, session: int, value: int = 0) -> Path:
    where = where / str(len(list(where.iterdir())))
    folder = where / f"sealed-{session}-{value}"
    row = {"session": session, "half": "genesis", "commits": {"genesis": git(root, "rev-parse", "HEAD")}, "v": value}
    (folder / "genesis" / "memory").mkdir(parents=True)
    (folder / "genesis" / "row.json").write_text(json.dumps(row))
    (folder / "genesis" / "memory" / "state.json").write_text(json.dumps({"session": session}))
    files = {p.relative_to(folder).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest()
             for p in folder.rglob("*") if p.is_file()}
    (folder / "seal.json").write_text(json.dumps({"session": session, "files": files}))
    return folder


def test_sessions_follow_each_other_and_a_repeat_changes_nothing(tmp_path, root):
    first = sealed(tmp_path, root, 1)
    assert tool.record("genesis", first, root) == "recorded"
    before = (root / "journal" / "sessions.jsonl").read_text()
    assert tool.record("genesis", first, root) == "already recorded"
    assert (root / "journal" / "sessions.jsonl").read_text() == before
    git(root, "add", ".")
    git(root, "commit", "-qm", "session 1")  # memory and journal do not count as a change of the version
    assert tool.record("genesis", sealed(tmp_path, root, 2), root) == "recorded"
    assert [row["session"] for row in tool.rows(root)] == [1, 2]
    assert json.loads((root / "champion" / "memory" / "state.json").read_text()) == {"session": 2}


def test_what_does_not_fit_is_refused(tmp_path, root):
    with pytest.raises(tool.Refused):
        tool.record("genesis", sealed(tmp_path, root, 2), root)
    changed = sealed(tmp_path, root, 1)
    (changed / "genesis" / "memory" / "state.json").write_text("{}")
    with pytest.raises(tool.Refused):
        tool.record("genesis", changed, root)
    good = sealed(tmp_path, root, 1, value=1)
    tool.record("genesis", good, root)
    with pytest.raises(tool.Refused):
        tool.record("genesis", sealed(tmp_path, root, 1, value=2), root)
    later = sealed(tmp_path, root, 2)
    (root / "champion" / "__init__.py").write_text("VERSION = 2\n")
    with pytest.raises(tool.Refused):
        tool.record("genesis", later, root)
