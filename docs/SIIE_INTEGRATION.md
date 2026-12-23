# Strategic Intelligence Injection Engine — integration contract

## Current implementation boundary

The access-event intake is implemented as an authenticated, idempotent GitHub
Actions entry point. It records only safe event metadata and exact repository
HEAD SHAs. It does not infer that a model has read a file, invoke a model,
generate a package, or write to Genesis/Reverse.

Research is deliberately disabled in `config/siie-policy.json`, and `research_adapter_ready` is false until a real provider-backed worker and its tests exist. No model is
considered "strong" merely because an integration labels it that way. A profile
must be measured, independently reviewed, and explicitly added to
`qualified_models` before research can be enabled.

## Event producer

The model host or GitHub App integration must emit `repository_dispatch` with
event type `siie.access` and client payload:

```json
{
  "event": {
    "schema": "siie-access-event@1",
    "event_id": "globally-unique-event-id",
    "session_id": "stable-session-id",
    "occurred_at": "2026-12-23T12:00:00Z",
    "actor": "authenticated-actor-id",
    "model": {
      "provider": "provider-id",
      "id": "immutable-model-id-or-version"
    },
    "capability_tier": "strong",
    "access_scope": "read",
    "repositories": {
      "ecooorg/Aether": "40-character-commit-sha",
      "ecooorg/Aether_Genesis": "40-character-commit-sha"
    },
    "signature": "hex-hmac-sha256"
  }
}
```

The signature is HMAC-SHA256 over canonical UTF-8 JSON of every event field
except `signature`: keys sorted lexicographically, compact separators, Unicode
preserved. The producer and workflow must share `SIIE_EVENT_HMAC_SECRET`.
Never put this secret in the event payload or repository files.

A normal `repository_dispatch` request is not proof that a model read a
repository. The trusted producer must emit the event only after access is
actually granted or a meaningful snapshot is loaded. Repeated reads should be
coalesced by the producer; duplicate deliveries are additionally deduplicated
by event ID.

## Activation prerequisites

1. Configure a high-entropy `SIIE_EVENT_HMAC_SECRET` as an Actions secret.
2. Install a trusted model-host/GitHub App event producer with repository
   `contents:read` for observed repositories and `contents:write` plus
   `repository_dispatch` capability on this orchestration repository.
3. Add a model profile only after independent measurements establish provider,
   immutable model identity, capability tier, evidence, validity and policy.
4. Enable `research_enabled` only after the provider adapter, budget controls,
   source snapshot reader, package validator, and negative tests are present.
5. Configure narrowly scoped cross-repository dispatch credentials only after
   the receiver intake contracts and target paths are reconciled.

## Target contract

The intended experimental targets are exactly:

- `ecooorg/Aether_Genesis/twin_genesis/`
- `ecooorg/Aether_Reverse/twin_revers/`

The package transport must remain proposal-only. It must never modify agent
live source trees, execute untrusted candidates, promote a candidate, or alter
self-evolution switches. The receiver must validate package provenance and its
own current target baseline.

Reverse's current active trial documentation also describes `arena_target/`
as its authorized evolution surface. This is a known policy mismatch, not
permission for SIIE to redirect packages. The receiver-side twin application
lane must be explicitly reconciled and independently tested before enabling
automatic package delivery or edits.

## Durable event record

`state/siie/events.jsonl` is an append-only public metadata ledger. It must
contain no prompt contents, private user data, tokens, credentials, protected
evaluation material, or repository file contents. Event IDs are immutable;
reusing an ID with different signed content fails closed.
