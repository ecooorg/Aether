# Aether Control Center — Architecture

The Control Center is owned and deployed from `ecooorg/Aether`; Reverse remains a monitored project, not the dashboard host.

- UI: `control-center/ui/diagnostics.html`, `diagnostics.css`, `diagnostics.js`.
- API and owner OAuth: `control-center/worker.js`.
- Collector: `.github/workflows/aether_diagnostics.yml` and `scripts/aether_diagnostics.py`.
- Canonical execution register: `AETHER_EXECUTION_REGISTER.md`.

The UI reads `GET /api/diagnostics` and refreshes with `POST /api/diagnostics/refresh`. Both require the owner GitHub OAuth session; refresh additionally enforces same-origin mutation protection. The Worker dispatches one read-only collector workflow only when the snapshot is stale, with a KV cooldown and in-flight workflow check.

The collector reads Reverse's trial state and configuration, Genesis public population history, Lab status/evidence from the private Aether-data ledger via sparse checkout, and recent Actions runs. It publishes only a compact aggregate `aether-diagnostics@1` snapshot to `POST /api/diagnostics/publish`, authenticated by `AETHER_WORKFLOW_SECRET`.

The Control Center uses a dedicated Cloudflare Worker and KV namespace, independent of the Aether Chat Worker and its private conversation storage. The browser never receives private ledger rows, candidate source, access tokens, or webhook secrets. No diagnostic action starts agents, changes configuration, writes project repositories, or grants promotion authority.
