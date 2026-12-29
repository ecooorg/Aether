# Aether Control Center

The owner's page for the agent Aether: https://cc.ecooorg.workers.dev

What it shows, where each number comes from, buttons and security: [Operations](../docs/OPERATIONS.md), section 7.

## Deployment

`.github/workflows/aether_control_center_deploy.yml` tests the code and deploys the Workers `cc` and
`ecooorg-scheduler`. It needs these Actions secrets in `ecooorg/Aether`:

- `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`;
- `APP_CLIENT_ID`, `APP_CLIENT_SECRET` of the GitHub App "Aether Control Center", used only for owner sign-in
  (callback `https://cc.ecooorg.workers.dev/auth/callback`);
- `AETHER_WORKFLOW_SECRET`.

`ecooorg-scheduler` keeps its own secret `GITHUB_TOKEN` (Actions read and write on the repositories it starts).

## Tests

`node --test control-center/tests/*.test.mjs`
