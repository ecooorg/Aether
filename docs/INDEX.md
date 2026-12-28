# Documents of Aether

Every document of this repository, each with the one question it answers. Rules for assistants are in [AGENTS.md](../AGENTS.md). What no longer
holds is in private `Aether-data` under `archive/`.

## For the Owner

- [Control Center](https://ecooorg.github.io/Aether) — progress, standstill or regress at a glance, what runs, the buttons.
- [Execution register](../AETHER_EXECUTION_REGISTER.md) — the state of every phase and step as a table.

## The current program

Read in this order; a new assistant starts with the [handover](HANDOVER.md).

1. [Strategy](AGENT_DEVELOPMENT_STRATEGY.md) — why and what, with the change of course of 28.12.2026.
2. [Development plan](DEVELOPMENT_PLAN.md) — what is under way, next and waiting.
3. [Results](RESULTS.md) — what was built, measured and decided so far.
4. [Tournament](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md) (Aether_Lab) — the bench, the prototypes and the rules of the rounds.
5. [Ideas](ASYMMETRIC_IDEAS.md) — untested ideas and what became of the tested ones.

The present agent, now the paused yardstick:

- [Architecture](UNITED_AGENT_ARCHITECTURE.md) — halves, chains, board, homeostat, memory, one session.
- [World specification](WORLD_SPECIFICATION.md) — data, language of programs, checker, baselines.
- [Evaluation protocol](EVALUATION_PROTOCOL.md) — measures, comparisons, gates.
- [Autonomy and self](AUTONOMY_AND_SELF.md) — what an own idea is, the ladder of levels, tests of a self.

Running it:

- [Operations](OPERATIONS.md) — starting, stopping, repairing, reporting.
- [Control Center](AETHER_CONTROL_CENTER.md) — what the page shows, where each number comes from, what the buttons do.

## Order in the documents and tasks

- [Roadmap](../AETHER_DEVELOPMENT_ROADMAP.md) — milestones across the projects and their stable identifiers.
- [Execution architecture](EXECUTION_ARCHITECTURE.md) — which file is the source of what.
- [Versioning standard](../VERSIONING_STANDARD.md) — one `VERSION` file per repository.

## General rules shared by all repositories

Written for the original agents and for work by outside models. For the agent Aether the current program is more exact and counts first.

- [Self-improvement system](SELF_IMPROVEMENT_SYSTEM_SPECIFICATION.md), [model orchestration](AI_MODEL_ORCHESTRATION.md),
  [roles](AI_AGENT_ROLES_AND_RESPONSIBILITIES.md), [lifecycle](SELF_IMPROVEMENT_LIFECYCLE.md), [capability evaluation](CAPABILITY_EVALUATION.md),
  [memory and knowledge](EVOLUTION_MEMORY_AND_KNOWLEDGE.md), [documentation compliance](DOCUMENTATION_COMPLIANCE.md)
- [Requirements](SELF_IMPROVEMENT_REQUIREMENTS.json) and their [traceability](SELF_IMPROVEMENT_TRACEABILITY_MATRIX.md)
- [Synchronization contract](SELF_IMPROVEMENT_SYNC.md), its [manifest](SELF_IMPROVEMENT_SYNC.json) and the [evidence](SYNC_EVIDENCE.json), written only
  by the verification workflow
