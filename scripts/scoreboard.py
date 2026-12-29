#!/usr/bin/env python3
"""Builds AETHER_SCOREBOARD.json, the numbers of the Control Center, from the outcomes of the tournament.

Only totals leave the private repository: no sequence, no answer and no program. The rules by which a prototype stays in
are those of tournament/README.md in Aether_Lab.

    python scripts/scoreboard.py --data <checkout of Aether-data>
"""
from __future__ import annotations

import argparse
import json
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TITLES = {
    "team": "Team of three ideas", "team2": "Team of six ideas", "compose": "Composed programs", "breeding": "Breeding library", "chooser": "Own choice", "knower": "Knows what it can", "aimer": "Goals by its forecast", "sifter": "Leaving the hopeless", "team3": "Team with goals", "renewer": "Library that renews itself", "pruner": "Pruning the longest", "gardener": "Goals with pruning", "orchard": "Pruning at the full size", "thinner": "Pruning leaning to the long", "frontier": "Goals at the edge", "team4": "One goal for the team",
    "kin": "Forecast by kin", "relatives": "Forecast by relatives", "doubter": "Doubting its answers",
    "granary": "Base of 1.2 million", "granary3": "Base of 3 million", "granary5": "Base of 5 million",
    "handbook": "Handbook from experience", "advised": "Handbook from a teacher", "tutored": "Teacher and experience",
    "seeker": "Goals of its own", "library": "Library from experience", "neighbours": "Experience that resembles", "descent": "Descent to the simpler",
    "lists": "Language with lists", "networks": "Three networks", "rewrite": "Learns to rewrite", "double": "Two solutions",
    "laws": "Conjecture and sceptic", "rules": "Rules that spare work", "language": "Growing language",
    "network": "Small quick network", "repair": "Repair by the error", "play": "Teacher and pupil",
    "archive": "Archive of the unlike", "experimenter": "Experimenter", "analogy": "Analogy", "chance": "Chance (control)",
}
MOST_FALSE = 1 / 3


def mean(values: list[float]) -> float:
    return round(sum(values) / len(values), 1)


def stays(full: dict[int, dict], without: dict[int, dict], seeds: int) -> bool:
    """Rule 2: for every seed memory helps, the mechanism helps, and at most one sure answer in three is false."""
    if len(full) < seeds or set(full) - set(without):
        return False
    for seed, life in full.items():
        m, other = life["measures"], without[seed]["measures"]
        if not m or not other or not (m["value_of_memory"] > 0 and m["right"] > other["right"] and m["false_share"] <= MOST_FALSE):
            return False
    return True


def corrected(lives: list[dict], again: list[dict]) -> list[dict]:
    """Rule 5: after a mistake in its code all lives of a participant are repeated, and the new ones count."""
    names = {life["participant"] for life in again}
    return [life for life in lives if life["participant"] not in names] + again


def one_round(folder: Path, repeats: list[Path] = ()) -> dict:
    lives = json.loads((folder / "outcome.json").read_text(encoding="utf-8"))
    label, _, run = folder.name.rpartition("-")
    for other in repeats:
        lives = corrected(lives, json.loads((other / "outcome.json").read_text(encoding="utf-8")))
    groups: dict[tuple[str, str], dict[str, dict[int, dict]]] = defaultdict(lambda: defaultdict(dict))
    for life in lives:
        groups[life["participant"], life["world"]][life["arm"]][life["seed"]] = life
    seeds = max((len(arms["full"]) for arms in groups.values()), default=0)
    rows = []
    for (name, world), arms in sorted(groups.items()):
        full = {s: x for s, x in arms["full"].items() if not x["failed"] and x["measures"]}
        row = {"name": name, "title": TITLES.get(name, name), "world": world, "seeds": len(full),
               "failed": sum(bool(x["failed"]) for arm in arms.values() for x in arm.values())}
        if full:
            exams = [[x["exams"][k]["right"] for x in full.values()] for k in range(5)]
            row |= {"right": [mean(e) for e in exams], "false": mean([x["exams"][-1]["false"] for x in full.values()]),
                    "stays": name != "chance" and stays(full, arms["without"], seeds)}
            for arm in ("without", "chance"):
                rights = [x["measures"]["right"] for x in arms[arm].values() if x["measures"]]
                if rights:
                    row[arm] = mean(rights)
        rows.append(row)
    at = lives[0].get("judged_at") if lives else None
    return {"label": label, "run": int(run), "at": at, "life": lives[0]["life"] if lives else 0, "lives": len(lives), "rows": rows}


def judged(full: list[dict], without: list[dict]) -> str:
    """One word for one idea in one world, from the lives of one run alone."""
    if without and not full:
        return "control"
    good = {x["seed"]: x for x in full if not x["failed"] and x["measures"]}
    if not good:
        return "unfinished"
    other = {x["seed"]: x for x in without if not x["failed"] and x["measures"]}
    pairs = [(good[s]["measures"], other[s]["measures"]) for s in good if s in other]
    if not pairs:
        return "measured"
    better = all(a["right"] > b["right"] and a["false_share"] <= MOST_FALSE for a, b in pairs)
    return "helps" if better and len(pairs) == len(full) else "no gain"


def lines_of(lives: list[dict]) -> list[dict]:
    groups: dict[tuple[str, str], dict[str, list]] = defaultdict(lambda: defaultdict(list))
    for life in lives:
        groups[life["participant"], life["world"]][life["arm"]].append(life)
    lines = []
    for (name, world), arms in sorted(groups.items()):
        if name == "chance":
            continue
        line = {"name": name, "world": world, "verdict": judged(arms["full"], arms["without"]), "seeds": len(arms["full"])}
        for arm, key in (("full", "right"), ("without", "without")):
            rights = [x["measures"]["right"] for x in arms[arm] if not x["failed"] and x["measures"]]
            if rights:
                line[key] = mean(rights)
        lines.append(line)
    return lines


def research(folders: list[Path], known: dict[int, str], now: str, most: int = 40) -> list[dict]:
    """Every run of the tournament with its result, newest first; a relay is one entry with its newest link."""
    newest: dict[str, tuple[int, int, Path]] = {}
    for path in folders:
        label, _, run = path.parent.name.rpartition("-")
        link = 0
        if label.startswith("relay-") and "-link" in label:
            label, _, number = label.rpartition("-link")
            link = int(number)
        if label not in newest or (link, int(run)) > newest[label][:2]:
            newest[label] = (link, int(run), path)
    entries = []
    for label, (link, run, path) in sorted(newest.items(), key=lambda item: -item[1][1])[:most]:
        lives = json.loads(path.read_text(encoding="utf-8"))
        if not lives:
            continue
        at = lives[0].get("judged_at") or known.get(run) or now
        entry = {"label": label, "run": run, "at": at, "lines": lines_of(lives)}
        if link:
            entry["link"] = link
        entries.append(entry)
    return entries


def build(data: Path, old: dict | None, now: str) -> dict:
    fixed = json.loads((ROOT / "control-center" / "measurements.json").read_text(encoding="utf-8"))
    known = {r["run"]: r["at"] for r in (old or {}).get("rounds", [])}
    rounds = []
    # a run that was stopped and started again under the same name is replaced by the later one
    newest: dict[str, Path] = {}
    for path in sorted((data / "lab" / "tournament").glob("*/outcome.json"), key=lambda p: int(p.parent.name.rpartition("-")[2])):
        newest[path.parent.name.rpartition("-")[0]] = path
    for label, path in newest.items():
        if label.startswith(("trial", "relay")) or label.endswith("-again") or "-plus-" in label:
            continue
        # prototypes of the line beside a round, and repeats, are shown with that round
        repeats = [p.parent for kind in ("again", "plus") for p in path.parents[1].glob(f"{label}-{kind}-*/outcome.json")]
        made = one_round(path.parent, sorted(repeats, key=lambda p: int(p.name.rpartition("-")[2])))
        made["at"] = made["at"] or known.get(made["run"]) or now
        rounds.append(made)
    rounds.sort(key=lambda r: r["run"])
    points = [{**p, "who": "champion"} for p in fixed["champion"]]
    for made in rounds:
        fair = [r for r in made["rows"] if r["world"] == "sequences" and r["seeds"] >= 3 and r["name"] != "chance"
                and r["false"] <= MOST_FALSE * (r["false"] + r["right"][-1])]
        if fair:
            best = max(fair, key=lambda r: r["right"][-1])
            points.append({"at": made["at"], "right": best["right"][-1], "false": best["false"], "who": best["title"],
                           "note": f"best of {made['label']}, mean of {best['seeds']} lives",
                           "source": f"https://github.com/ecooorg/Aether_Lab/actions/runs/{made['run']}"})
    before = {r["run"]: r["at"] for r in (old or {}).get("research", [])}
    entries = research(list((data / "lab" / "tournament").glob("*/outcome.json")), {**known, **before}, now)
    return {"schema": "aether-scoreboard@1", "rows": fixed["rows"], "marks": fixed["marks"], "points": points, "rounds": rounds,
            "titles": TITLES, "research": entries}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--data", type=Path, required=True)
    parser.add_argument("--out", type=Path, default=ROOT / "AETHER_SCOREBOARD.json")
    args = parser.parse_args()
    old = json.loads(args.out.read_text(encoding="utf-8")) if args.out.exists() else None
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    made = build(args.data, old, now)
    if old and {k: v for k, v in old.items() if k != "updated"} == made:
        print("scoreboard unchanged")
        return 0
    args.out.write_text(json.dumps({**made, "updated": now}, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print("scoreboard written")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
