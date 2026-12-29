#!/usr/bin/env python3
"""Writes AETHER_STATE.json: the live state of the project for a new conversation, from public sources only.

Run by ``scoreboard.yml`` every hour; also usable by hand: ``python3 scripts/handover_state.py``.
"""

from __future__ import annotations

import datetime
import json
import os
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REPOSITORIES = ("Aether", "Aether_Lab", "Aether_Genesis", "Aether_Reverse")


def get(path: str):
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "aether-handover"}
    if os.environ.get("GH_TOKEN"):
        headers["Authorization"] = f"Bearer {os.environ['GH_TOKEN']}"
    with urllib.request.urlopen(urllib.request.Request(f"https://api.github.com/{path}", headers=headers), timeout=30) as r:
        return json.load(r)


def read(name: str):
    return json.loads((ROOT / name).read_text(encoding="utf-8"))


def state() -> dict:
    progress, scoreboard = read("AETHER_PROGRESS.json"), read("AETHER_SCOREBOARD.json")
    made = {
        "schema": "aether-state@1",
        "read_first": "docs/HANDOVER.md",
        "phase": progress["phase"],
        "phase_title": progress["title"],
        "steps_open": [s for s in progress["steps"] if s.get("state") != "done"],
        "waiting_and_outside_github": read("control-center/board.json"),
        "research": scoreboard.get("research"),
        "last_points": scoreboard.get("points", [])[-5:],
        "repositories": {},
    }
    for name in REPOSITORIES:
        try:
            commits = get(f"repos/ecooorg/{name}/commits?per_page=30")
            lines = [
                f"{c['commit']['committer']['date']} {c['sha'][:7]} {c['commit']['message'].splitlines()[0]}"
                for c in commits
                if not c["commit"]["message"].startswith(("Update the scoreboard", "Publish canonical"))
            ]
            made["repositories"][name] = {"recent_commits": lines[:12]}
        except OSError as error:
            made["repositories"][name] = {"unread": str(error)}
    try:
        runs = get("repos/ecooorg/Aether_Lab/actions/runs?per_page=15")["workflow_runs"]
        made["lab_runs"] = [
            {"title": r["display_title"], "status": r["status"], "result": r["conclusion"], "url": r["html_url"]}
            for r in runs
        ]
    except OSError as error:
        made["lab_runs"] = str(error)
    return made


def main() -> int:
    path = ROOT / "AETHER_STATE.json"
    made = state()
    old = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    old.pop("changed_at", None)
    if made != old:
        stamp = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        path.write_text(json.dumps({"changed_at": stamp, **made}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
