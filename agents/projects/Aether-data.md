## Project rules — Aether-data

### Current program (Owner decisions, 2026-12-29)

**The main work is the seven goals** in [Goals](https://github.com/ecooorg/Aether/blob/main/docs/GOALS.md), checked on the [islands](https://github.com/ecooorg/Aether/blob/main/docs/NEW_WORLD.md) of Aether_Lab. What is under way, next and waiting is in the [development plan](https://github.com/ecooorg/Aether/blob/main/docs/DEVELOPMENT_PLAN.md); how the agent is built in [Agent architecture](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_ARCHITECTURE.md); every idea with its number in [Ideas](https://github.com/ecooorg/Aether/blob/main/docs/IDEAS.md). Read goals and plan before planning any work.

This repository stores the outcomes of all lives, the full history and the archive. The program of number sequences (its [strategy](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_DEVELOPMENT_STRATEGY.md), the champion in two halves, the tournament and the relays) was closed on 2026-12-29: its code is kept and checked, nothing in it is developed or restarted. The stage with twin copies is closed and kept in `ecooorg/Aether-data` under `archive/twin-stage-2026-12-26/`. Do not restart any retired program or process.

- `EXECUTION_REGISTER_VIEW.json` is a generated, read-only private operational summary from `ecooorg/Aether/AETHER_EXECUTION_REGISTER.json`. This repository MUST NOT maintain an execution queue or submit task-status proposals; it remains a data/archive store, not an execution host.
- The canonical register publisher may materialize only `EXECUTION_REGISTER_VIEW.json` and update `MANIFEST.json` metadata for that file; it must not read, copy, or modify operational payloads.
- The canonical documentation publisher writes only the files listed in `AETHER_SYNC_LOCK.json`, the lock itself and `MANIFEST.json` metadata for them; it must not read, copy, or modify operational payloads.

- Aether-data is an operational-data and archive repository, not a project execution queue. It MUST NOT gain a root `NEXT.md`, local roadmap or implementation-status ledger. Cross-project milestones live only in `ecooorg/Aether/AETHER_DEVELOPMENT_ROADMAP.md`; local execution tasks live only in root `NEXT.md` files of the owning Genesis, Reverse and Lab projects. Current implementation truth remains in those projects' code, configuration, tests, workflows and exact-SHA evidence.
- Every path under `branches/` is a historical snapshot, not a live branch or active checkout. Files inside those snapshots—including AGENTS.md, NEXT.md, roadmap documents, source and workflow files—are non-authoritative and MUST NOT be treated as current instructions, implementation state or task status. Use them only for explicitly requested historical comparisons against their original commit.

- Shared rules and the synchronization contract are canonically published from `ecooorg/Aether/docs`; this repository stores private byte-identical mirrors only. Do not originate or publish shared normative changes here.

### First steps

1. This is the private data repository of the Aether projects (`ecooorg/Aether_Reverse`, `ecooorg/Aether_Genesis`, `ecooorg/Aether_Lab`). It holds sensitive data that must never be published or copied to a public repository. Code and workflows live in those repositories, not here.
2. This repository is both the private operational data store and the archive. Running workflows in Aether_Lab and the agent repositories read/write documented paths here; no application code or GitHub Actions workflow executes in this repository. The Lab/ACE ledgers and Reverse live memory are operational stores, while artifacts, branches, slices, workflow logs and chat exports are archived here. Public Aether_Lab retains only the Genesis Stage B shadow population and its manifest.

### What is stored

| Path | Content | Written by |
|---|---|---|
| `chat/messages.jsonl` | The owner's chat with Aether: every chat record, one JSON object per line, unique by key | The chat export of `ecooorg/Aether_Lab` (`data-archive.yml`), fed by `GET /api/export` of the Aether chat Worker |
| `chat/last-export.json` | Time and record count of the last export | Same workflow |
| `artifacts/` | Run artifacts of the three repositories: `artifacts/objects/<sha[:2]>/<sha>` stored once per hash, one manifest per artifact, `index.json` of copied ids | `data-archive.yml` of `ecooorg/Aether_Lab` (started by hand since 2026-12-25) |
| `slices/<repo>/<family>/<file>/<day>.xz` | Daily xz slices of cumulative run files (agent `memory.db`, trial state) | Same workflow |
| `days/<YYYY-MM-DD>.tar.xz` | Everything of one finished UTC day: artifact manifests, the artifact files they name and the workflow logs, under their original paths; loose `artifacts/` and `logs/` files are today only (Owner decision 2026-12-24) | `data-archive.yml` of `ecooorg/Aether_Lab` (`ops/data-archive/bundle.py`) |
| `branches/<repo>/<branch>.tar.xz` | Immutable historical snapshots of former/stray branch heads; never authoritative or current | No workflow reads these as current state |
| `archive/superseded-docs/` | Frozen historical documentation moved from public Reverse, Genesis and Lab repositories; never runtime inputs | Manual archival migration only; no workflow executes or reads these documents |
| `logs/<repo>/workflow-logs/` | Compact workflow logs of the three repositories with index and `_state.json` | `archive_workflow_logs.yml` of `ecooorg/Aether_Lab` (started by hand since 2026-12-25) |
| `archive/documentation-cleanup/` | Documents taken out of the active repositories, by date and repository, with the reason | Assistant, in the change that retires them |
| `archive/proposals-2026-12-28/`, `archive/handover-2026-12-28/`, `archive/language-ceiling-2026-12-28/` | Owner's documents and ideas for the tournament; scripts, memory and logs of the measurements of that day | Assistant, once |
| `lab/lab-ledger/` | Task contract, hash-chained Lab evidence, reports, candidates and signed checkpoints | nobody since the research rounds were retired; kept as history |
| `lab/twin-history/` | Finished attempts and comparisons of the closed twin stage | nobody; kept as history |
| `lab/world-pack/` | Frozen sequence packs of the united agent with licence and manifest (CC BY-SA 4.0, OEIS); never changed after freezing | Assistant, once per version; read by Lab jobs `prepare` and comparison |
| `lab/world-planted/` | Planted right and wrong answers that test the checker and the Critic | Assistant, once |
| `lab/world-boards/` | Full boards of sessions | Lab `archive` job through `ops/store.py` |
| `lab/island/` | Lives on the islands: one folder for each run | Lab `keep` job of `island.yml` through `ops/store.py` |
| `handover/` | Note, log, notes of reading and prototypes for the next conversation | Assistant |
| `lab/tournament/` | Outcomes of the tournament of prototypes: one folder for each round and run | Lab `judge` job of `tournament.yml` through `ops/store.py` |
| `lab/ace-ledger/`, `lab/ace-history/` | ACE learning state and change history | nobody since ACE was retired; kept as history |
| `reverse/`, `reverse/memory-slices/` | Reverse live memory database and daily memory slices | nobody since the workflows of the original were retired; kept as history |
| `arena/`, `diagnostics/` | Cross-arena results and token checks | Arena: nobody, retired; `diagnostics/`: `token-check.yml` of Aether_Lab |

### Rules

- The chat is stored exactly as exported, in its original language (mostly Russian). Never translate, edit, clean or shorten records (Core C2, C6).
- Never store secret values, API keys or login-session tokens here (Core C2). Only names of required secrets may be recorded.
- This repository's Actions secrets hold a backup copy of `AETHER_HOLDOUT_SEED` (the evaluator holdout seed that Aether_Genesis and Aether_Lab read from their own repository secrets), as the Owner arranged. Its value never appears in files, logs or commits; do not delete or rotate it unless the Owner asks. No workflow here uses it. `MANIFEST.json` (file and row counts) is rewritten by every chat export; verify a restore with `ops/data-archive/manifest.py --root . --out MANIFEST.json --depth 1 --check` from `ecooorg/Aether_Lab`.
- Growth: 205 MiB of the 500 MiB ceiling on 2026-12-28. The archive workflows are started by hand since 2026-12-25, so it grows mainly by boards, packs and outcomes. No plan for the oldest `days/` files is decided; bring it to the Owner before 400 MiB (one option: attach them to a GitHub Release that the Owner creates). Do not delete or move them without that decision.
- No workflows and no checks run here (Core C3). The archive writers thin artifacts, slices and workflow logs using the current path-specific tiers implemented in `ecooorg/Aether_Lab/ops/data-archive/slices.py` and `prune.py` (daily slices 3 days, weekly through 38 days, monthly thereafter; failed/timed-out logs full for 7 days, successful/cancelled/skipped for 2 days, then permanent index lines). The 500 MiB archive source-tree guard and the 500 MiB Lab store-write guard are separate fail-closed limits. The writer (`ops/data-archive/merge_chat.py` in `ecooorg/Aether_Lab`) checks that every record parses and that keys are unique before it pushes. `main` is the only branch (Core C2).
