# AGENTS.md — ecooorg/Aether

## Repository role

`ecooorg/Aether` is the canonical publication and governance source for shared Aether ecosystem documentation. It is not a fourth research implementation, an evaluator, a runtime host or an operational data store. Genesis and Reverse remain independent competing research platforms; Lab remains the neutral evaluator; private Aether-data remains the operational data and archive repository.

## Strategic Intelligence Injection Engine (SIIE)

- SIIE access events are emitted only by a trusted model-host/GitHub App integration after meaningful repository access is actually granted or refreshed. Reading this file does not itself prove access and must not be represented as an event.
- Producers must use the signed `siie-access-event@1` contract in `docs/SIIE_INTEGRATION.md`; never fabricate model identity, capability tier, repository HEAD SHAs or access scope.
- The coordinator is fail-closed. An event is not eligible for research until the exact provider/model profile is independently measured and explicitly qualified in `config/siie-policy.json`.
- SIIE expands each shared package into four lanes: Genesis→`twin_genesis/`, Genesis→`twin_revers/`, Reverse→`twin_genesis/`, Reverse→`twin_revers/`. Both agents process the same package against both twins with independent native mechanisms.
- `arena_target/` is retired. No workflow or new package may use it.
- Both intake workflows now materialize proposal changes into isolated candidate snapshots under ignored `artifacts/siie-candidates/` and upload artifacts for Lab review. This does not mutate the pinned twin baseline and does not execute candidate code.
- Candidate execution in disposable sandboxes, Lab verdict ingestion, twin-baseline promotion/rollback and outcome learning remain pending. No live-source write or promotion authority is granted.
- SIIE must not change self-evolution switches, execute untrusted candidate code, bypass independent Lab evaluation, or promote candidates.

## Canonical publication

- This repository is the sole canonical source for shared ecosystem strategy, shared governance contracts and cross-project normative documents.
- `AETHER_DEVELOPMENT_ROADMAP.md` is maintained here as the canonical cross-project development sequence. It MUST NOT duplicate the missions, goals, architectural invariants or authority rules defined by the projects' `AGENTS.md` files.
- Shared normative documents published here are mirrored into the repositories that require local copies. A mirror is a distribution copy, never an independent source of authority.
- Changes to canonical shared documents originate here. A release is complete only after every required mirror is updated and verified against the canonical content.
- Local `AGENTS.md` and `NEXT.md` files remain project-specific. This repository does not own the local execution queues of Genesis, Reverse or Lab.
- Do not create parallel roadmaps, alternate task queues, capability/status ledgers or competing canonical copies. The only strategic roadmap is `ecooorg/Aether/AETHER_DEVELOPMENT_ROADMAP.md`. The only consolidated cross-project task/status register is `ecooorg/Aether/AETHER_EXECUTION_REGISTER.md`, maintained here. Project-root `NEXT.md` files remain the detailed local execution queues and source records for task decomposition and evidence; the central register is the single cross-project status view, not a replacement for implementation evidence.

## Ecosystem architecture

- Genesis and Reverse have the same strategic objective: independently develop and improve mechanisms for AI-system self-improvement from different architectural foundations.
- Their competition is intentional and must preserve architectural diversity, freedom to explore alternative mechanisms and the possibility of discovering fundamentally new approaches.
- Reverse's additional program/code-analysis capabilities do not constitute a different strategic mission.
- Lab evaluates both competitors under neutral, comparable conditions. It does not dictate, merge, standardize, promote or terminate either internal mechanism.
- Evidence-backed mechanisms may inform the wider ecosystem only through explicit governance and receiver-side validation. A comparative win does not end the losing platform's independent development.

## Change and verification rules

- Read this file and inspect the current `main` state before changing canonical documents.
- Keep repository-authored text and commit messages in English.
- Preserve provenance: record canonical revision, content digest, source commit and mirror commit for every publication.
- Never claim synchronization until all required mirrors have been checked byte-for-byte.
- Never copy private Aether-data contents, secrets, credentials, tokens or protected evaluation material into this public repository.
- Do not weaken or bypass security, evaluation, privacy or promotion gates.
- Keep this repository's existing GitHub Pages Control Center entry point and same-origin security boundary intact. Governance documentation must not expose diagnostics or private runtime data.
- Use one coherent commit per logical publication. Verify all repository checks that apply to the changed paths before reporting completion.

## Document boundaries

| Document | Authority |
|---|---|
| `AGENTS.md` | Canonical-publication repository rules and ecosystem-level document boundaries |
| `AETHER_DEVELOPMENT_ROADMAP.md` | Cross-project development sequence, milestones and dependencies |
| `docs/` shared normative documents | Canonical shared contracts and requirements |
| Project `AGENTS.md` | Project mission, architecture, authority, safety and local development rules |
| Project `NEXT.md` | Project-local execution queue and evidence-backed task status |

## Binding Gemini provider contract for Genesis and Reverse

- Both agents may call only `gemini-3.5-flash-lite` followed by `gemini-3.1-flash-lite`. Both normal and deep paths use this exact two-model cascade. No third model, hidden fallback, arbitrary environment override, or silent model substitution is permitted.
- Each agent must receive ten distinct Gemini API key values in the slots `GEMINI_API_KEY` and `GEMINI_API_KEY_1` through `GEMINI_API_KEY_9`. Missing or duplicate slots fail closed; never count duplicate values as separate projects.
- Rotate the key on every model attempt. Persist the next-key cursor across workflow runs with the agent's task receipt. The next attempt begins at the successor of the last used key, wrapping only after slot 10.
- Preserve sanitized Google provider status, quota metric/reason, retry delay, and input byte count. Never diagnose a bare HTTP 429 as a schema or model error when Google supplies a quota metric.
- Bound SIIE twin source context to 128 KiB and the complete Gemini prompt to 160 KiB. Do not raise these limits without measuring actual model token counts and validating the relevant per-model TPM ceiling.
- These provider constraints do not authorize candidate execution, mutation of live source trees, promotion, deployment, or changes to self-evolution authority.
