# Aether Control Center

The canonical, owner-authenticated, read-only diagnostics dashboard for the Aether ecosystem.

- Public entry point: https://cc.ecooorg.workers.dev
- Canonical source repository: https://github.com/ecooorg/Aether
- Dashboard: `control-center/ui/diagnostics.html`
- Worker API: `control-center/worker.js`
- Collector: `.github/workflows/aether_diagnostics.yml` and `scripts/aether_diagnostics.py`
- Execution inventory: `AETHER_EXECUTION_REGISTER.md`

## Architecture and security

The Control Center runs as its own Cloudflare Worker named `cc`, separate from the Aether Chat Worker. It has an isolated `AETHER_CONTROL_CENTER` KV namespace. The dashboard requires GitHub OAuth for the `ecooorg` owner account. The Worker stores only an encrypted, short-lived diagnostics snapshot and an encrypted owner session. The collector publishes aggregate diagnostics; private Lab ledger rows, credentials, and source payloads are never sent to the browser.

The collector is read-only. It inspects Reverse state, Genesis population history, Lab evidence from the private Aether-data repository, and recent GitHub Actions runs. It does not start agents, modify project state, or grant promotion authority.

## Deployment prerequisites

Configure these GitHub Actions repository secrets in `ecooorg/Aether`:

- `CLOUDFLARE_API_TOKEN` — Cloudflare token with Workers Scripts and Workers KV permissions.
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID.
- `APP_CLIENT_ID` and `APP_CLIENT_SECRET` — credentials for a dedicated GitHub App named Aether Control Center. Set `https://cc.ecooorg.workers.dev/auth/callback` as its callback URL, enable user authorization, grant Actions read/write access, and install it for `ecooorg/Aether`. Use a separate app from the existing Aether Chat app so its callback configuration does not disrupt chat sign-in.
- `SESSION_ENCRYPTION_KEY` — strong random secret used for encrypted sessions and cache.
- `AETHER_WORKFLOW_SECRET` — random webhook secret shared with the diagnostics collector workflow.

The collector also requires `ECOOORG_DATA_TOKEN` with read-only access to private `ecooorg/Aether-data`. The deploy workflow provisions the isolated KV namespace and deploys Worker `cc`. Cloudflare account workers.dev subdomain must be `ecooorg` for the requested hostname `cc.ecooorg.workers.dev`.

## Verification

The deploy workflow checks the Worker health endpoint and the dashboard HTML. After deployment, verify owner OAuth, `GET /api/diagnostics`, refresh/collector publication, the execution register JSON, and all navigation links. Unauthenticated API reads must return HTTP 401 and unauthenticated publication must return HTTP 401.
