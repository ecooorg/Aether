#!/usr/bin/env python3
"""Writes AETHER_STATE.json, the live state of the project for a new conversation, and the part of docs/HANDOVER.md that says where
the work stands, from public sources only.

It is made from AETHER_PROGRESS.json, control-center/goals.json and GitHub, and holds nothing of its own. Run by ``state.yml`` after
every change of the plan, when a run has ended and once an hour; also usable by hand. ``--check``: is it as new as the plan?
"""

from __future__ import annotations

import base64
import datetime
import json
import os
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PATH = ROOT / "AETHER_STATE.json"
HANDOVER = ROOT / "docs" / "HANDOVER.md"
BEGIN, END = "<!-- BEGIN STATE: written by scripts/state.py -->\n", "<!-- END STATE -->\n"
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


def focus() -> dict | str:
    """What to work on now, as the Owner's page shows it (Lab `island/days.json`)."""
    try:
        found = get("repos/ecooorg/Aether_Lab/contents/island/days.json")
        made = json.loads(base64.b64decode(found["content"]))["focus"]
    except (OSError, KeyError, ValueError) as error:
        return f"unread: {error}"
    titles = {g["number"]: g["title"] for g in read("control-center/goals.json")["goals"]}
    for gap in made["gaps"]:
        gap["title"] = titles[gap["goal"]]
    return made


def state() -> dict:
    made = {"schema": "aether-state@2", "read_first": "docs/HANDOVER.md", **of_the_plan(), "focus": focus(), "repositories": {}}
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


def focused(made) -> list[str]:
    if not isinstance(made, dict):
        return []
    agent = made.get("agent", "the agent")
    if not made["gaps"]:
        return [f"**Focus now:** {agent} holds all seven goals on the first island (measured {made['day']}), so the work goes to the step under way.", ""]
    return [
        f"**Focus now** ({agent}, measured {made['day']}; work goes to the first line, and every new candidate names the line it is for):", "",
        *(f"{n}. {g['title']}: {g['short']} islands short ({g['held']} of {g['of']}); best changed copy so far: "
          f"{g.get('best_copy', 'none judged')}." for n, g in enumerate(made["gaps"], 1)),
        "",
    ]


def in_words(made: dict) -> str:
    """Where the work stands, for the first page a new conversation reads."""
    words = {"now": "**under way**", "next": "next", "later": "later"}
    runs = made["island_runs"] if isinstance(made.get("island_runs"), list) else []
    return "\n".join([
        f"Plan of {made['plan_updated']} (UTC). Stage {made['stage']}.", "",
        *focused(made.get("focus")),
        "| Open step | State | What |", "| --- | --- | --- |",
        *(f"| {s['id']} {s['title']} | {words[s['state']]} | {s['text']} |" for s in made["steps_open"]), "",
        "How to go on with each:", "", *(f"- **{s['id']}** {s['how']}" for s in made["steps_open"] if s.get("how")), "",
        "Judged once, under the older every-island rule: " + "; ".join(f"{name.lower()} {', '.join(map(str, held))}" for name, held in made["goals_held"].items()) + ".", "",
        "Last series on the islands:", "", *(f"- {r['started']} [{r['title']}]({r['url']}): {r['status']}" for r in runs[:4]), "",
    ])


def handed_over(text: str, made: dict) -> str:
    head, rest = text.split(BEGIN)
    return head + BEGIN + in_words(made) + END + rest.split(END)[1]


def main() -> int:
    old = json.loads(PATH.read_text(encoding="utf-8")) if PATH.exists() else {}
    if "--check" in sys.argv:
        stale = [key for key, value in of_the_plan().items() if old.get(key) != value]
        text = HANDOVER.read_text(encoding="utf-8")
        stale += [] if stale or text == handed_over(text, old) else ["docs/HANDOVER.md"]
        print(f"Differs from the plan: {stale}" if stale else "AETHER_STATE.json and docs/HANDOVER.md agree with the plan.")
        return bool(stale)
    old.pop("changed_at", None)
    made = state()
    if made != old:
        stamp = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        PATH.write_text(json.dumps({"changed_at": stamp, **made}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    HANDOVER.write_text(handed_over(HANDOVER.read_text(encoding="utf-8"), made), encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
