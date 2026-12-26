# Strategic Intelligence Injection Engine — integration contract

> **History.** Retired on 2026-12-26: the SIIE intake and coordinator no longer exists. Its code is kept in `ecooorg/Aether-data` under
> `archive/twin-stage-2026-12-26/`. Current: [agent development strategy](AGENT_DEVELOPMENT_STRATEGY.md).

## Current implementation boundary

The access-event intake workflow was retired on 2026-12-25 together with the other old automatic
processes; nothing emits or records access events. Its last version and the previous text of this
contract are kept in the private archive. The validator in the coordinator script (in the archive) and the
receipts already written to `state/siie/events.jsonl` remain. Research stays disabled in
`config/siie-policy.json`.

## Target contract

The intended experimental targets are exactly:

- `twin_genesis/` and `twin_revers/` in `ecooorg/Aether_Genesis`
- `twin_genesis/` and `twin_revers/` in `ecooorg/Aether_Reverse`

Each agent's repository holds both twins, and each agent works on both (four lanes).

The package transport must remain proposal-only. It must never modify agent
live source trees, execute untrusted candidates, promote a candidate, or alter
self-evolution switches. The receiver must validate package provenance and its
own current target baseline.

`arena_target/` is retired in every repository. Applying a candidate to a twin is
the agent's own gated step (`docs/SIIE_FOUR_LANE_EVOLUTION.md`), never part of the
transport. Automatic package delivery stays disabled until the Owner enables it.

