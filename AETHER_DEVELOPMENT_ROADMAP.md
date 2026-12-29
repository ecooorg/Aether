# Aether Development Roadmap

**Document version:** 3.1.0  
**Baseline date:** 2026-12-28  
**Status:** Canonical cross-project strategic plan

## 1. Document contract

This document defines the ordered development milestones and cross-project dependencies for the Aether self-improvement system. The consolidated task inventory and evidence-backed status register is maintained in [`AETHER_EXECUTION_REGISTER.json`](AETHER_EXECUTION_REGISTER.json), with a generated owner-facing view in [`AETHER_EXECUTION_REGISTER.md`](AETHER_EXECUTION_REGISTER.md).

It does not redefine ecosystem goals, project missions, architecture, safety rules or authority. Those are normative in the relevant project `AGENTS.md` files and the shared specifications published from this repository.

It is not itself an operational task queue. The central `AETHER_EXECUTION_REGISTER.json` aggregates the cross-project milestones and all current project task entries into one status view; the Markdown projection provides a readable summary and full task table. Project-specific task decomposition, package IDs, blockers, checkboxes and exact-SHA evidence remain detailed in the owning project-root `NEXT.md`; these files are execution records, not competing cross-project status registers. No other project may create a second consolidated register, roadmap or independent capability/status ledger. The ownership, traceability, status lifecycle and validation contract is defined in [`docs/EXECUTION_ARCHITECTURE.md`](docs/EXECUTION_ARCHITECTURE.md). The Markdown projection is regenerated during canonical publication and checked in CI; do not edit it independently.

A milestone is complete only when its acceptance criteria are satisfied by implementation, tests, exact-SHA CI and independently verifiable evidence. A copied checkbox, document, interface or queued workflow is not completion.

## 2. Current program

Owner decision, 29.12.2026: the main work is the seven [goals](docs/GOALS.md), checked in a new world that is designed first.
The milestones below belong to the world of number sequences, now a side line being finished.

Owner decisions, 2026-12-26 and 2026-12-28: the only active program is the [agent development strategy](docs/AGENT_DEVELOPMENT_STRATEGY.md).
Genesis and Reverse become the two halves of one agent, Aether, which learns from a world that answers. Versions of a half
compete, not agents. Steps are in the [development plan](docs/DEVELOPMENT_PLAN.md), gates in the
[evaluation protocol](docs/EVALUATION_PROTOCOL.md).

Since 2026-12-28 the present agent is the paused yardstick, and new concepts compete in a tournament of prototypes inside
WORLD-03. State on that day: WORLD-00 to WORLD-02 finished, WORLD-03 in progress, the rest not started. The current state is in the
[execution register](AETHER_EXECUTION_REGISTER.md).

| Order | Step (`RM-WORLD`) | Depends on |
|---:|---|---|
| 0 | WORLD-00: Foundation: data pack, split, interpreter, checker, message format, new folders, baseline | the strategy |
| 1 | WORLD-01: Solver and Explorer on real sequences, sessions with memory | WORLD-00 |
| 2 | WORLD-02: Dreamer and Critic, the board, first comparison; then the old copies are taken out | WORLD-01 |
| 3 | WORLD-03: First a source of growth, sought by the tournament; then a homeostat that decides what to do, every drive compared with and without | WORLD-02 |
| 4 | WORLD-04: Seven days alone, then the switch-off test | WORLD-03 |
| 5 | WORLD-05: The agent proposes its own challengers | WORLD-04 |
| 6 | WORLD-06: Second world: small open-source functions with tests | WORLD-04 |
| 7 | WORLD-07: Owner decision: the new Aether in place of the frozen originals | WORLD-05 |

The twin experiment (`RM-TWIN`) was the preparatory stage and closed on 2026-12-26; its record and the text of every earlier,
retired milestone are in `ecooorg/Aether-data` under `archive/`.

## 3. Gates

- Live agent sources are not changed; self-evolution of the live agents needs a later Owner decision.
- Code of a candidate or challenger runs only in Aether_Lab's isolation. Stage B stays NO-GO.
- A challenger becomes champion only by a recorded comparison (strategy, section 5); what the winner of the tournament changes is decided by the Owner.
- No check is weakened to get a result.

## 4. Project-local execution

Each agent and Lab keeps its work queue in its root `NEXT.md`; the consolidated status is
`AETHER_EXECUTION_REGISTER.json`.

## 5. Stable roadmap milestone identifiers

These identifiers are the canonical parent references used by the execution register. They are stable interfaces; changing their meaning requires an explicit Roadmap change and migration of affected register references.

| Milestone ID | Roadmap scope |
|---|---|
| `RM-WORLD` | Agent development strategy (the only active milestone; all others below are retired) |
| `RM-TWIN` | Twin experiment, the preparatory stage, closed 2026-12-26 |
| `RM-GOVERNANCE` | Ecosystem governance, shared interfaces and canonical publication |
| `RM-ARCHIVE` | Private operational data, archive integrity and restore readiness |
| `RM-TRACEABILITY` | Requirement-to-implementation traceability and evidence integrity |
| `RM-MR0` | Measured model registry |
| `RM-MR1` | Capability-aware routing |
| `RM-MR2` | Adaptive routing optimization |
| `RM-MR3` | Fail-closed fallback and no-silent-downgrade |
| `RM-ROLES` | Seven-role execution model |
| `RM-LIFECYCLE` | Lifecycle orchestration and receiver-validated handoffs |
| `RM-WHOLE-AGENT` | Whole-agent evaluation and calibrated ECI |
| `RM-RECEIVER` | Receiver-side revalidation, transfer and rollback |
| `RM-INTEGRATION` | Cross-project integration, bidirectional qualification and continuity |
| `RM-SIIE` | Strategic Intelligence Injection Engine |
| `RM-VERIFICATION` | Exact-SHA verification, independent acceptance and release gates |
| `RM-ADOPTION` | Ecosystem adoption and bounded cross-project capability expansion |
