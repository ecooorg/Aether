# Aether Development Roadmap

**Document version:** 4.0.0  
**Baseline date:** 2026-12-29  
**Status:** Canonical cross-project strategic plan

## 1. Document contract

This document defines the ordered development milestones and cross-project dependencies for the Aether self-improvement system. The consolidated task inventory and evidence-backed status register is maintained in [`AETHER_EXECUTION_REGISTER.json`](AETHER_EXECUTION_REGISTER.json), with a generated owner-facing view in [`AETHER_EXECUTION_REGISTER.md`](AETHER_EXECUTION_REGISTER.md).

It does not redefine ecosystem goals, project missions, architecture, safety rules or authority. Those are normative in the relevant project `AGENTS.md` files and the shared specifications published from this repository.

It is not itself an operational task queue. The central `AETHER_EXECUTION_REGISTER.json` aggregates the cross-project milestones and all current project task entries into one status view; the Markdown projection provides a readable summary and full task table. Project-specific task decomposition, package IDs, blockers, checkboxes and exact-SHA evidence remain detailed in the owning project-root `NEXT.md`; these files are execution records, not competing cross-project status registers. No other project may create a second consolidated register, roadmap or independent capability/status ledger. The ownership, traceability, status lifecycle and validation contract is defined in [`docs/EXECUTION_ARCHITECTURE.md`](docs/EXECUTION_ARCHITECTURE.md). The Markdown projection is regenerated during canonical publication and checked in CI; do not edit it independently.

A milestone is complete only when its acceptance criteria are satisfied by implementation, tests, exact-SHA CI and independently verifiable evidence. A copied checkbox, document, interface or queued workflow is not completion.

## 2. Current program

Owner decision, 29.12.2026: the main work is the seven [goals](docs/GOALS.md), checked on islands whose laws nobody knows beforehand.
Stages, tracks and what is under way are in the [development plan](docs/DEVELOPMENT_PLAN.md); this table only gives them stable names.

| Order | Step (`RM-GOALS`) | Depends on |
|---:|---|---|
| 0 | GOALS-00: The exam checked; the first island, its judge, floor, ceiling and bars | the goals |
| 1 | GOALS-01: One agent that holds goals 1, 3, 4, 5, 6 and 7 on the first island | GOALS-00 |
| 2 | GOALS-02: A richer island on which memory and discovery can be asked | GOALS-00 |
| 3 | GOALS-03: Laws of another form | GOALS-01, GOALS-02 |
| 4 | GOALS-04: Long life with a price of thinking | GOALS-01 |
| 5 | GOALS-05: Ten cycles of changing itself without getting worse | GOALS-03, GOALS-04 |
| 6 | GOALS-06: The big experiment: a week without a command | GOALS-05 and the Owner's word |
| 7 | GOALS-07: The language stage | GOALS-06 and the Owner's word |

The program of number sequences (`RM-WORLD`, WORLD-00 to WORLD-07) was closed on 29.12.2026: 00 to 02 finished, 03 ended with the tournament, 04 to
07 not started and replaced by the steps above. The twin experiment (`RM-TWIN`) was closed on 2026-12-26. The text of retired milestones is in
`ecooorg/Aether-data` under `archive/`.

## 3. Gates

- Live agent sources are not changed; self-evolution of the live agents needs a later Owner decision.
- Code of a candidate or challenger runs only in Aether_Lab's isolation. Stage B stays NO-GO.
- Bars are fixed before an agent is judged and not changed after; a judged island is used once.
- No check is weakened to get a result.

## 4. Project-local execution

Each agent and Lab keeps its work queue in its root `NEXT.md`; the consolidated status is
`AETHER_EXECUTION_REGISTER.json`.

## 5. Stable roadmap milestone identifiers

These identifiers are the canonical parent references used by the execution register. They are stable interfaces; changing their meaning requires an explicit Roadmap change and migration of affected register references.

| Milestone ID | Roadmap scope |
|---|---|
| `RM-GOALS` | The seven goals (the only active milestone; all others below are retired) |
| `RM-WORLD` | Program of number sequences, closed 2026-12-29 |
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
