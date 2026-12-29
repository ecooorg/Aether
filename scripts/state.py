#!/usr/bin/env python3
"""Writes AETHER_STATE.json: the live state of the project for a new conversation, from public sources only.

It is made from AETHER_PROGRESS.json, control-center/goals.json and GitHub, and holds nothing of its own. Run by ``state.yml`` after
every change of the plan, when a run has ended and once an hour; also usable by hand. ``--check``: is it as new as the plan?
"""

from __future__ import annotations

import datetime
import json
import os
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PATH = ROOT / "AETHER_STATE.json"
REPOSITORIES = ("Aether", "Aether_Lab", "Aether_Genesis", "Aether_Reverse")
OWN = ("Update the live state", "Update the scoreboard", "Publish canonical", "Record verified publication")


def get(path: str):
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "aether-state"}
    if os.environ.get("GH_TOKEN"):
        headers["Authorization"] = f"Bearer {os.environ['GH_TOKEN']}"
    with urllib.request.urlopen(urllib.request.Request(f"https://api.github.com/{path}", headers=headers), timeout=30) as r:
        return json.load(r)


def read(name: str):
    return json.loads((ROOT / name).read_text(encoding="utf-8"))


def of_the_plan() -> dict:
    """The part that must agree with the plan at any moment."""
    progress = read("AETHER_PROGRESS.json")
    return {
        "plan_updated": progress["updated"],
        "stage": f"{progress['phase']}. {progress['title']}",
        "stages": {str(p["phase"]): p["state"] for p in progress["overview"]},
        "steps_open": [s for s in progress["steps"] if s["state"] not in ("done", "dropped")],
        "goals_held": {a["name"]: a["passed"] for a in read("control-center/goals.json")["agents"]},
    }


def state() -> dict:
    made = {"schema": "aether-state@2", "read_first": "docs/HANDOVER.md", **of_the_plan(), "repositories": {}}
    for name in REPOSITORIES:
        try:
            made["repositories"][name] = [
                f"{c['commit']['committer']['date']} {c['sha'][:7]} {c['commit']['message'].splitlines()[0]}"
                for c in get(f"repos/ecooorg/{name}/commits?per_page=30")
                if not c["commit"]["message"].startswith(OWN)
            ][:8]
        except OSError as error:
            made["repositories"][name] = [f"unread: {error}"]
    try:
        made["island_runs"] = [
            {"title": r["display_title"], "started": r["run_started_at"], "status": r["conclusion"] or r["status"], "url": r["html_url"]}
            for r in get("repos/ecooorg/Aether_Lab/actions/workflows/island.yml/runs?per_page=10")["workflow_runs"]
        ]
    except OSError as error:
        made["island_runs"] = f"unread: {error}"
    return made


def main() -> int:
    old = json.loads(PATH.read_text(encoding="utf-8")) if PATH.exists() else {}
    if "--check" in sys.argv:
        stale = [key for key, value in of_the_plan().items() if old.get(key) != value]
        print(f"AETHER_STATE.json differs from the plan in {stale}" if stale else "AETHER_STATE.json agrees with the plan.")
        return bool(stale)
    old.pop("changed_at", None)
    made = state()
    if made != old:
        stamp = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        PATH.write_text(json.dumps({"changed_at": stamp, **made}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
