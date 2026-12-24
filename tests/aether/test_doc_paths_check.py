"""The published document check finds dead paths and accepts lines that make no claim about this checkout."""
import importlib.util
import subprocess
from pathlib import Path

SOURCE = Path(__file__).resolve().parents[2] / "mirror-assets/doc_paths_check.py"
spec = importlib.util.spec_from_file_location("doc_paths_check", SOURCE)
check = importlib.util.module_from_spec(spec)
spec.loader.exec_module(check)


def _repo(tmp_path: Path, files: dict[str, str]) -> Path:
    for name, text in files.items():
        path = tmp_path / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")
    subprocess.run(["git", "init", "-q", str(tmp_path)], check=True)
    subprocess.run(["git", "-C", str(tmp_path), "add", "-A"], check=True)
    return tmp_path


def test_dead_links_and_paths_are_reported(tmp_path: Path) -> None:
    root = _repo(tmp_path, {
        "scripts/tool.py": "", "docs/A.md": "[b](B.md)\nRun `scripts/gone.py`.\nRun `scripts/tool.py`.\n",
    })
    assert check.findings(root) == [
        "docs/A.md:1: broken link B.md", "docs/A.md:2: no such file scripts/gone.py",
    ]


def test_lines_about_other_places_are_not_claims(tmp_path: Path) -> None:
    root = _repo(tmp_path, {
        "scripts/tool.py": "", "sub/scripts/own.py": "",
        "sub/docs/A.md": "Run `scripts/own.py`.\n",
        "docs/A.md": "The retired `scripts/gone.py`.\nLab's `scripts/lab.py`.\nSee `scripts/publish.py`.\n",
        "twin_genesis/docs/A.md": "Run `scripts/gone.py`.\n",
    })
    assert check.findings(root) == []
