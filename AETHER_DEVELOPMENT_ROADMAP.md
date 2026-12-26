# Aether Development Roadmap

**Document version:** 2.0.0  
**Baseline date:** 2026-12-25  
**Status:** Canonical cross-project strategic plan

## 1. Document contract

This document defines the ordered development milestones and cross-project dependencies for the Aether self-improvement system. The consolidated task inventory and evidence-backed status register is maintained in [`AETHER_EXECUTION_REGISTER.json`](AETHER_EXECUTION_REGISTER.json), with a generated owner-facing view in [`AETHER_EXECUTION_REGISTER.md`](AETHER_EXECUTION_REGISTER.md).

It does not redefine ecosystem goals, project missions, architecture, safety rules or authority. Those are normative in the relevant project `AGENTS.md` files and the shared specifications published from this repository.

It is not itself an operational task queue. The central `AETHER_EXECUTION_REGISTER.json` aggregates the cross-project milestones and all current project task entries into one status view; the Markdown projection provides a readable summary and full task table. Project-specific task decomposition, package IDs, blockers, checkboxes and exact-SHA evidence remain detailed in the owning project-root `NEXT.md`; these files are execution records, not competing cross-project status registers. No other project may create a second consolidated register, roadmap or independent capability/status ledger. The ownership, traceability, status lifecycle and validation contract is defined in [`docs/EXECUTION_ARCHITECTURE.md`](docs/EXECUTION_ARCHITECTURE.md). The Markdown projection is regenerated during canonical publication and checked in CI; do not edit it independently.

A milestone is complete only when its acceptance criteria are satisfied by implementation, tests, exact-SHA CI and independently verifiable evidence. A copied checkbox, document, interface or queued workflow is not completion.

## 2. Current program

Owner decision, 2026-12-25: the only active program is the [twin experiment](docs/TWIN_EXPERIMENT.md). Genesis and
Reverse each evolve isolated copies of both agents with their own mechanism; Lab judges. Every earlier milestone is
retired; its text is in `ecooorg/Aether-data` under `archive/superseded-docs/Aether/`.

| Order | Step (`RM-TWIN`) | Depends on |
|---:|---|---|
| 1 | TWIN-01: automatic loop of candidate, exam, promotion and post-check | the chain built on 2026-12-24 |
| 2 | TWIN-02: one full round of the loop | TWIN-01 |
| 3 | TWIN-03: baseline tag (Owner authorization) and fresh twins | TWIN-02 |
| 4 | TWIN-04: 72 hours of twin evolution by both agents, then comparison with the baseline | TWIN-03 |

Next program, not started: the [agent development strategy](docs/AGENT_DEVELOPMENT_STRATEGY.md) (direction approved by
the Owner on 2026-12-26). Its phases enter this roadmap and the register when the Owner starts it.

Before the 72-hour run the health check and the data and log archives are turned on again (Core C2).

## 3. Gates

- Live agent sources are not changed; self-evolution of the live agents needs a later Owner decision.
- Candidate code runs only in Aether_Lab's `siie-behavior-evaluate.yml`. Stage B stays NO-GO.
- A round counts only when its promotion receipt is `passed`.
- No check is weakened to get a result.

## 4. Project-local execution

Each agent and Lab keeps its work queue in its root `NEXT.md`; the consolidated status is
`AETHER_EXECUTION_REGISTER.json`.


## 15. Stable roadmap milestone identifiers

These identifiers are the canonical parent references used by the execution register. They are stable interfaces; changing their meaning requires an explicit Roadmap change and migration of affected register references.

| Milestone ID | Roadmap scope |
|---|---|
| `RM-TWIN` | Twin experiment (the only active milestone; all others below are retired) |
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
