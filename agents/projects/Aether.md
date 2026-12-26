## Project rules — Aether

### Current program (Owner decision, 2026-12-26)

The only active program is the agent development strategy: [AGENT_DEVELOPMENT_STRATEGY.md](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_DEVELOPMENT_STRATEGY.md). Read it before planning any work. Genesis and Reverse are the two halves of one agent, Aether; versions of a half compete (`champion/`, `challenger/`), not the agents. This repository publishes the strategy, the decisions and the message format between the halves. The strategy overrides any older passage below, including the shared competitive objective, the four lanes and the half-hourly rounds, which are stopped. The twin experiment is the closed preparatory stage; its files stay until the first successful comparison. Earlier research programs and automatic processes are retired and archived in `ecooorg/Aether-data`. Do not restart any of them.

## Repository role

`ecooorg/Aether` is the canonical publication and governance source for shared Aether ecosystem documentation. It is not a fourth research implementation, an evaluator, a runtime host or an operational data store. Genesis and Reverse remain independent competing research platforms; Lab remains the neutral evaluator; private Aether-data remains the operational data and archive repository.

## Strategic Intelligence Injection Engine (SIIE)

- The SIIE access-event intake is retired (2026-12-25): emit no access events and never fabricate model identity, repository HEAD SHAs or access scope. See `docs/SIIE_INTEGRATION.md`.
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
- `agents/` is the canonical instruction source for all five repositories: `header-*.md`, the shared `core.md` and one file per repository under `agents/projects/`. Every `AGENTS.md`, this one included, is generated whole from those sources by `scripts/publish.py`; never edit a generated file. `NEXT.md` files remain project-specific, and this repository does not own the local execution queues of Genesis, Reverse or Lab.
- Do not create parallel roadmaps, alternate task queues, capability/status ledgers or competing canonical copies. The only strategic roadmap is `ecooorg/Aether/AETHER_DEVELOPMENT_ROADMAP.md`. The only canonical cross-project task/status register is `ecooorg/Aether/AETHER_EXECUTION_REGISTER.json`, maintained here. `AETHER_EXECUTION_REGISTER.md` is the generated, current owner-facing Markdown projection of the canonical JSON register. It is read-only and MUST NOT be edited independently. Project-root `NEXT.md` files remain the detailed local execution queues and source records for task decomposition and evidence; generated `execution-register.json` files are read-only project-scoped projections, never independent sources of truth. Project status proposals are submitted as JSON files under `.execution-register/updates/` and reconciled centrally.

## Ecosystem architecture

- Genesis and Reverse have the same strategic objective: independently develop and improve mechanisms for AI-system self-improvement from different architectural foundations.
- Their competition is intentional and must preserve architectural diversity, freedom to explore alternative mechanisms and the possibility of discovering fundamentally new approaches.
- Reverse's additional program/code-analysis capabilities do not constitute a different strategic mission.
- Lab evaluates both competitors under neutral, comparable conditions. It does not dictate, merge, standardize, promote or terminate either internal mechanism.
- Evidence-backed mechanisms may inform the wider ecosystem only through explicit governance and receiver-side validation. A comparative win does not end the losing platform's independent development.

## Change and verification rules

- Read this file and inspect the current `main` state before changing canonical documents.
- `.github/workflows/publish-mirrors.yml` runs `scripts/publish.py`, the only publisher of generated `AGENTS.md` files, shared documents, the shared classifier and the mirror checker. Each mirror records them in `AETHER_SYNC_LOCK.json`. After editing `agents/`, run `python scripts/publish.py render`. The workflow requires the `AGENTS_SYNC_TOKEN` Actions secret with Contents read/write access to `Aether_Genesis`, `Aether_Reverse`, `Aether_Lab` and private `Aether-data`; without it, publication fails closed.
- `docs/SYNC_EVIDENCE.json` is written only by the `shared-docs-sync.yml` workflow. The private archive is verified separately by `data-archive-integrity.yml`.
- Keep repository-authored text and commit messages in English.
- Preserve provenance: every generated register projection records the exact canonical commit SHA; every accepted status update records source repository, source SHA, proposal digest, successful exact-SHA workflow run and independent validation report where completion is requested.
- `.github/workflows/sync-execution-register.yml` runs `scripts/sync_execution_register.py` hourly and after canonical register changes. It reads project proposals from `.execution-register/updates/*.json`, validates source ownership and evidence, updates the canonical JSON only when checks pass, and publishes read-only local projections to Genesis, Reverse, Lab and private Aether-data. Aether-data receives only its infrastructure summary and never gains an execution queue.
- `completed` proposals require a successful GitHub Actions run on the exact source SHA on `main`, plus a digest-verified `accepted` independent validation report from a different repository. Invalid proposals fail closed and are retained as rejected intake receipts; they never change task status.
- Never claim synchronization until all required mirrors have been checked byte-for-byte.
- Never copy private Aether-data contents, secrets, credentials, tokens or protected evaluation material into this public repository.
- Do not weaken or bypass security, evaluation, privacy or promotion gates.
- Keep this repository's existing GitHub Pages Control Center entry point and same-origin security boundary intact. Governance documentation must not expose diagnostics or private runtime data.
- Use one coherent commit per logical publication. Verify all repository checks that apply to the changed paths before reporting completion.

## Document boundaries

| Document | Authority |
|---|---|
| `AGENTS.md` | Generated canonical-publication repository rules and ecosystem-level document boundaries |
| `AETHER_DEVELOPMENT_ROADMAP.md` | Cross-project development sequence, milestones and dependencies |
| `docs/` shared normative documents | Canonical shared contracts and requirements |
| Project `AGENTS.md` | Project mission, architecture, authority, safety and local development rules |
| Project `NEXT.md` | Project-local execution queue and evidence-backed task status |
| `AETHER_EXECUTION_REGISTER.json` | Sole canonical cross-project task/status data source |
| Generated `execution-register.json` projections | Read-only project-scoped views with canonical revision provenance |
| `AETHER_EXECUTION_REGISTER.md` | Generated read-only owner-facing projection of the JSON register |

## Binding Gemini provider contract for Genesis and Reverse

- Both agents may call only `gemini-3.5-flash-lite` followed by `gemini-3.1-flash-lite`. Both normal and deep paths use this exact two-model cascade. No third model, hidden fallback, arbitrary environment override, or silent model substitution is permitted.
- Each agent must receive ten distinct Gemini API key values in the slots `GEMINI_API_KEY` and `GEMINI_API_KEY_1` through `GEMINI_API_KEY_9`. Missing or duplicate slots fail closed; never count duplicate values as separate projects.
- Rotate the key on every model attempt. Persist the next-key cursor across workflow runs with the agent's task receipt. The next attempt begins at the successor of the last used key, wrapping only after slot 10.
- Preserve sanitized Google provider status, quota metric/reason, retry delay, and input byte count. Never diagnose a bare HTTP 429 as a schema or model error when Google supplies a quota metric.
- Bound SIIE twin source context to 128 KiB and the complete Gemini prompt to 160 KiB. Do not raise these limits without measuring actual model token counts and validating the relevant per-model TPM ceiling.
- These provider constraints do not authorize candidate execution, mutation of live source trees, promotion, deployment, or changes to self-evolution authority.

## Goal and approach (Owner, 2026-12-25)

Genesis and Reverse are to develop, in competition, initiative and motivation and through them ideas of their own
that improve their code, up to meaningful autonomy under the Owner's control. While they are weak, outside models
build mechanisms into their twins and idea generators; help aims at that goal, the agents can change what was built
in, their own results are counted apart and help shrinks as those grow. The goal is to be reached frugally, by local
algorithms without huge language models. Before an injection, open sources are checked for the best current methods.
For now, telling a right solution from a lucky one is delegated to strong outside models; self-directed improvement
returns once working mechanisms exist inside the agents. The full text is in
`docs/TWIN_EXPERIMENT.md` of `ecooorg/Aether`, section "Goal and approach"; read it before planning further work.

## Outside ideas for the twins (Owner decision 2026-12-25)

After every new message from the Owner in a chat, an assistant that can read this repository makes one short check
of both request files before or alongside its answer:

- `https://raw.githubusercontent.com/ecooorg/Aether_Genesis/main/twin_generations/outside.json`
- `https://raw.githubusercontent.com/ecooorg/Aether_Reverse/main/twin_generations/outside.json`

A missing file or a `request.status` other than `open` means there is nothing to do; say nothing about it. When it
is `open`, read the brief next to it (file outside_brief.md), append up to 3 ideas to `ideas` (`id` new and
unique, `component` from the brief, `text` in plain words, `from` the assistant's name), set `request.status` to
`answered`, commit only that file to `main` with the message `outside: ideas from <assistant> [skip ci]`, and tell the
Owner in one line. Answer a request with ideas only: no code, no change to twins, exams or evidence. Without write access, give the
ideas to the Owner to paste into the Control Center.

Ready-made code (injection) is a separate path, used only when the Owner asks for it (first decision 2026-12-25).
It goes to `twin_generations/injections/<id>.json` of the agent repository and into the same queue, reaches only a
twin, and only through the same exam, promotion and post-check. Its author does not read the exam tasks or exam
code.
