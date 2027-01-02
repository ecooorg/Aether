#!/usr/bin/env python3
"""Does the Owner's page show what the repositories say? Asks the page itself (`/health`), from outside.

Compared: the agent of `agent/passport.json` with the one the page names and the one its numbers belong to; the commits the page was
made from with the newest ones of Aether and Aether_Lab; the plan; and the code of the page with the newest commit that changed it.
A page that is a little behind is asked again for some minutes. Run by `state.yml`; a red run means that the page is wrong.
"""

from __future__ import annotations

import calendar
import json
import sys
import time
import urllib.request

from state import get

PAGE = "https://cc.ecooorg.workers.dev/health"
FILE = "https://raw.githubusercontent.com/ecooorg/{}/{}/{}"
SILENT = 40 * 60  # seconds: the scheduler gives a sign of life at least every 15 minutes


def load(url: str) -> dict:
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "aether-page-check"}), timeout=30) as answer:
        return json.load(answer)


def differences(page: dict, truth: dict, now: float | None = None) -> list[str]:
    """What the page shows otherwise than the repositories say; nothing when it is right."""
    found, passport = [], truth["passport"]
    sources, agent, shown = page.get("sources") or {}, page.get("agent") or {}, page.get("shown") or {}
    if agent.get("learner") != passport["learner"] or agent.get("name") != passport["core"]:
        found.append(f"the page names {agent.get('name')}, the passport {passport['core']}")
    if shown.get("learner") != passport["learner"]:
        found.append(f"the numbers belong to {shown.get('name')}, the agent is {passport['core']}")
    elif not shown.get("from"):
        found.append(f"{passport['core']} has no numbers")
    for name in ("aether", "lab"):
        if sources.get(name) != truth[name]:
            found.append(f"made from {name} {str(sources.get(name))[:7]}, the newest is {truth[name][:7]}")
    if page.get("commit") not in truth["page_code"]:
        found.append(f"the page runs the code of {str(page.get('commit'))[:7]}, the newest is {truth['page_code'][0][:7]}")
    if now is not None and page.get("tick_at"):
        behind = now - calendar.timegm(time.strptime(page["tick_at"][:19], "%Y-%m-%dT%H:%M:%S"))
        if behind > SILENT:
            found.append(f"the scheduler has been silent for {behind / 60:.0f} minutes")
    if page.get("trouble"):
        found.append(f"trouble: {page['trouble']}")
    return found


def truth() -> dict:
    lab = get("repos/ecooorg/Aether_Lab/commits/main")["sha"]
    changes = get("repos/ecooorg/Aether/commits?path=control-center&per_page=10")
    since = get(f"repos/ecooorg/Aether/compare/{changes[0]['sha']}...main")
    code = [changes[0]["sha"], *(c["sha"] for c in since["commits"])]
    # a deployment waits for a free machine: for an hour the code before the change is no fault
    for newer, older in zip(changes, changes[1:]):
        if time.time() - calendar.timegm(time.strptime(newer["commit"]["committer"]["date"], "%Y-%m-%dT%H:%M:%SZ")) > 3600:
            break
        code.append(older["sha"])
    return {"aether": get("repos/ecooorg/Aether/commits/main")["sha"], "lab": lab,
            "passport": load(FILE.format("Aether_Lab", lab, "agent/passport.json")),
            "page_code": code}


def main(tries: int = 12, pause: int = 30) -> int:
    found: list[str] = []
    for attempt in range(tries):
        if attempt:
            time.sleep(pause)
        try:
            found = differences(load(PAGE), truth(), time.time())
        except OSError as error:
            found = [f"unread: {error}"]
        if not found:
            print("The page shows what the repositories say.")
            return 0
    for line in found:
        print(f"::error::Control Center: {line}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
