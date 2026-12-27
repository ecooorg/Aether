#!/usr/bin/env python3
"""Render the owner-facing Markdown execution register from canonical JSON."""
from __future__ import annotations
import argparse, json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
JSON_PATH = ROOT / "AETHER_EXECUTION_REGISTER.json"
MD_PATH = ROOT / "AETHER_EXECUTION_REGISTER.md"
PROGRESS_PATH = ROOT / "AETHER_PROGRESS.json"
PHASE_WORDS = {"finished": "Finished", "progress": "In progress", "ahead": "Parts written ahead", "not_started": "Not started"}
STEP_WORDS = {"done": "Finished", "now": "In progress (current focus)", "next": "In progress", "later": "Not yet", "dropped": "Dropped",
              "written": "Written ahead", "progress": "In progress (written ahead)"}
GROUPS = {"A":"Aether","G":"Aether_Genesis","R":"Aether_Reverse","L":"Aether_Lab","D":"Aether-data","P":"Cross-project"}
ORDER = ("completed","in_progress","queued","blocked","review_required","retired")
BT = chr(96)
def cell(value): return str(value if value is not None else "").replace("|", r"\|").replace("\n", " ")
def program(progress):
    """The state of the current program: every phase, its steps and subtasks."""
    out = ["## Current program: state of phases, steps and subtasks", "",
           f"Updated {progress['updated']} (UTC). Source: `AETHER_PROGRESS.json`; the Control Center shows the same.", "",
           "| Phase | State | Note |", "|---|---|---|"]
    out += [f"| {p['phase']}. {cell(p['title'])} | **{PHASE_WORDS[p['state']]}** | {cell(p['text'])} |" for p in progress["overview"]]
    for title, steps in ((f"Phase {progress['phase']}: steps and subtasks", progress["steps"]),
                         ("Parallel work written ahead (passes no gate)", progress["ahead"])):
        out += ["", f"### {title}", "", "| Step | State | What |", "|---|---|---|"]
        for step in steps:
            out.append(f"| **{step['id']}** {cell(step['title'])} | **{STEP_WORDS[step['state']]}** | {cell(step.get('text'))} |")
            out += [f"| &nbsp;&nbsp;- subtask | {STEP_WORDS[x['state']]} | {cell(x['text'])} |" for x in step.get("sub", [])]
    return out + [""]
def render(data, progress):
    items=data["items"]; labels=data["statuses"]; total=len(items)
    out=["# Aether Ecosystem Execution Register","","> **Live owner-facing view.** Generated from `AETHER_PROGRESS.json` (current program) and `AETHER_EXECUTION_REGISTER.json` (older register); never edit this projection directly.","",*program(progress),"## Register of the earlier program (retired work and older tasks)","",f"**Snapshot:** {data.get('snapshotDate','unknown')}  |  **Tasks:** {total}  |  **Register version:** {data.get('registerVersion','unknown')}","","## Portfolio overview","","| Index | Scope | Total | Completed | In progress | Queued | Blocked | Review required | Retired |","|---|---|---:|---:|---:|---:|---:|---:|---:|"]
    for prefix,scope in GROUPS.items():
        subset=[x for x in items if x.get("task_index","").startswith(prefix+"-")]
        c={s:sum(x["status"]==s for x in subset) for s in ORDER}
        out.append(f"| **{prefix}** | {scope} | {len(subset)} | {c['completed']} | {c['in_progress']} | {c['queued']} | {c['blocked']} | {c['review_required']} | {c['retired']} |")
    c={s:sum(x["status"]==s for x in items) for s in ORDER}
    out += [f"| **Total** | **All repositories** | **{total}** | **{c['completed']}** | **{c['in_progress']}** | **{c['queued']}** | **{c['blocked']}** | **{c['review_required']}** | **{c['retired']}** |","","## Task index standard","","| Prefix | Repository / scope | Assignment rule |","|---|---|---|","| A | `ecooorg/Aether` | Aether-only tasks |","| G | `ecooorg/Aether_Genesis` | Genesis-only tasks |","| R | `ecooorg/Aether_Reverse` | Reverse-only tasks |","| L | `ecooorg/Aether_Lab` | Lab-only tasks |","| D | `ecooorg/Aether-data` | Aether-data-only tasks |","| P | Cross-project | Tasks spanning multiple repositories |","","Indexes are permanent and are not derived from row numbers. Existing `id`, `projectId`, and `RM-*` identifiers remain intact. `owner` remains accountable owner; `task_index` identifies scope.","","## Complete task register","","| Index | Existing ID | Owner | Task | Status | Depends on | Roadmap |","|---|---|---|---|---|---|---|"]
    for x in items:
        deps=", ".join(BT+cell(v)+BT for v in x.get("depends_on",[])) or "—"
        rms=", ".join(BT+cell(v)+BT for v in x.get("roadmap_milestones",[])) or "—"
        out.append(f"| **{cell(x['task_index'])}** | {BT}{cell(x['id'])}{BT} | {BT}{cell(x['owner'])}{BT} | {cell(x['task'])} | **{cell(labels[x['status']])}** | {deps} | {rms} |")
    out += ["","## Reading and maintenance","","- This Markdown document is the current human-readable owner dashboard, not an independent source of task state.","- `AETHER_EXECUTION_REGISTER.json` is the canonical source for task data, status, dependencies, evidence, ownership, scope and stable indexes.","- `NEXT.md` in Genesis, Reverse and Lab remains the detailed local execution queue.","- `RM-*` identifiers connect tasks to strategic Roadmap milestones; they are independent of task indexes.","- Status changes must follow the canonical evidence and acceptance process.","","**Generation:** `python scripts/render_execution_register.py`  |  **Consistency check:** `python scripts/render_execution_register.py --check`",""]
    return "\n".join(out)
def main():
    p=argparse.ArgumentParser(); p.add_argument("--check",action="store_true"); a=p.parse_args()
    data=json.loads(JSON_PATH.read_text(encoding="utf-8")); expected=render(data, json.loads(PROGRESS_PATH.read_text(encoding="utf-8")))
    if a.check:
        if not MD_PATH.exists() or MD_PATH.read_text(encoding="utf-8") != expected: raise SystemExit("Markdown register is stale; regenerate it from canonical JSON.")
        print("Owner-facing Markdown register matches canonical JSON.")
    else:
        MD_PATH.write_text(expected,encoding="utf-8"); print(f"Rendered {len(data['items'])} tasks to AETHER_EXECUTION_REGISTER.md.")
if __name__=="__main__": main()
