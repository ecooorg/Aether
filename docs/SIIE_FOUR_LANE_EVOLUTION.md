# Four-lane twin evolution contract

> **History.** Retired on 2026-12-26: the four lanes of SIIE no longer exists. Its code is kept in `ecooorg/Aether-data` under
> `archive/twin-stage-2026-12-26/`. Current: [agent development strategy](AGENT_DEVELOPMENT_STRATEGY.md).

## Canonical target model

`arena_target/` is a retired legacy target layout. It is not an active evolution
surface, must not receive new candidates or packages, and must not be recreated
by synchronization workflows. Historical records may mention it for provenance
only. The canonical isolated project copies are:

- `twin_genesis/` — pinned source snapshot of Aether_Genesis.
- `twin_revers/` — pinned source snapshot of Aether_Reverse.

Each agent must operate on both copies. Every shared strategic package is
expanded into four independent lanes:

| Executor | `twin_genesis/` | `twin_revers/` |
|---|---|---|
| Genesis | Genesis evolves its own copy | Genesis evolves Reverse's copy |
| Reverse | Reverse evolves Genesis's copy | Reverse evolves its own copy |

Thus the same injection is independently adapted and evaluated four times.
Agent identity never overrides target identity. The two agents retain their own
native generation, critique, validation and search mechanisms; no shared
evolution algorithm is imposed.

## Package fan-out and receipts

A package item is expanded to deterministic execution IDs:
`<package_id>:<executor>:<twin_name>:<task_id>`. Each lane records the exact
package digest, executor, twin manifest/source commit, parent tree digest,
candidate digest, tests, independent Lab verdict and rollback receipt.
Duplicate task IDs or unknown target values fail closed. A target-specific
item may be run only against its named twin; a `both` item is run against both.

The four-lane descriptor generator is the target matrix script (in the archive); its
policy mirror is `config/siie-four-lane-matrix.json`. This creates deterministic work descriptors. Both agent intake workflows now
consume the same 200-item package, generate multi-file candidate proposals for
the target twin, materialize each proposal into a separate inert candidate
snapshot under `artifacts/siie-candidates/`, and upload that snapshot as an
artifact. The canonical twin baseline is not mutated by proposal preparation.

## Experiment freedom and hard safety boundary

Within either pinned twin, experiments may propose broad changes, including
multi-file and architectural changes. The proposal generator supports full-tree multi-file updates, file creation
and deletion. Candidate materialization validates parent hashes and the full
tree digest, then writes an isolated artifact snapshot without modifying the
pinned twin. Rename is represented as delete plus create.

After generation a candidate passes these gates, all wired since 2026-12-24:

1. Static validation by Lab.
2. The behavior exam in Lab's `siie-behavior-evaluate.yml`: candidate code runs
   only there, in disposable containers without network, secrets or write access
   (Owner decision 2026-12-24). One verdict per candidate tree.
3. `twin-promote.yml` in the agent's repository: both verdicts must match the
   exact trees; deletions and rewritten existing tests are refused.
4. The post-check by Lab: the resulting twin is exactly the judged candidate and
   not worse than before on new tasks. Without a pass within 48 hours the
   promotion is undone.
5. `twin-rollback.yml` undoes a promotion by hand.

A twin lives for one week; the next generation carries its changes onto the newest
green parent by three-way merge.

No candidate may write outside its selected twin. No candidate may access
secrets, alter external infrastructure, permissions, CI authority, evaluation
holdouts, deployment controls or production state. Candidate code is not run
by the trusted runner process; it runs only in the disposable containers of gate 2 and 4.

## Promotion and eventual self-improvement

The experiment's purpose is to establish whether the agents can reliably
improve both architectures while preserving correctness and security. Live
agent source trees remain immutable to this mechanism throughout the trial.

A future transition to self-source modification is a separate governance gate.
It requires repeated independently replicated quality gains, no critical
security/privacy regressions, reliable rollback and recovery, reproducible
provenance, adversarial evaluation, sustained soak/continuity evidence, and
explicit Owner authorization. Passing a single benchmark or one successful
candidate is insufficient. Until that gate is approved, all self-evolution
flags remain unchanged and false.
