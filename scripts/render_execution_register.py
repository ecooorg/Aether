#!/usr/bin/env python3
"""Writes AETHER_EXECUTION_REGISTER.md, the plan and its state for reading, from AETHER_PROGRESS.json. ``--check`` only compares."""
from __future__ import annotations

import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE, MADE = ROOT / "AETHER_PROGRESS.json", ROOT / "AETHER_EXECUTION_REGISTER.md"
STAGES = {"finished": "Finished", "progress": "In progress", "ahead": "Parts written ahead", "not_started": "Not started"}
STEPS = {"done": "Finished", "now": "In progress (current focus)", "next": "Next", "later": "Not yet", "dropped": "Dropped",
         "written": "Written ahead", "progress": "In progress (written ahead)"}


def cell(value) -> str:
    return str(value if value is not None else "").replace("|", r"\|").replace("\n", " ")


def proof(step: dict) -> str:
    return f"[proof]({step['evidence']})" if step.get("evidence") else ""


def render(progress: dict) -> str:
    out = ["# Aether: the plan and its state", "",
           "> Made from `AETHER_PROGRESS.json` by `scripts/render_execution_register.py`; never edited by hand. The",
           "> [Control Center](https://cc.ecooorg.workers.dev) shows the same file. What the stages mean: [development plan](docs/DEVELOPMENT_PLAN.md).",
           "", f"Updated {progress['updated']} (UTC). Now: **stage {progress['phase']}. {progress['title']}**", "",
           "## Stages", "", "| Stage | State | Note |", "|---|---|---|"]
    out += [f"| {p['phase']}. {cell(p['title'])} | **{STAGES[p['state']]}** | {cell(p['text'])} |" for p in progress["overview"]]
    for title, steps in (("Steps", progress["steps"]), ("Written ahead (passes no gate)", progress["ahead"])):
        out += ["", f"## {title}", "", "| Step | State | What | Proof |", "|---|---|---|---|"]
        for step in steps:
            out.append(f"| **{step['id']}** {cell(step['title'])} | **{STEPS[step['state']]}** | {cell(step.get('text'))} | {proof(step)} |")
            out += [f"| &nbsp;&nbsp;- subtask | {STEPS[x['state']]} | {cell(x['text'])} | |" for x in step.get("sub", [])]
    return "\n".join([*out, ""])


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    expected = render(json.loads(SOURCE.read_text(encoding="utf-8")))
    if not parser.parse_args().check:
        MADE.write_text(expected, encoding="utf-8")
    elif not MADE.exists() or MADE.read_text(encoding="utf-8") != expected:
        raise SystemExit("AETHER_EXECUTION_REGISTER.md is older than AETHER_PROGRESS.json: run python scripts/render_execution_register.py")


if __name__ == "__main__":
    main()
