# Aether

The canonical home of shared Aether ecosystem specifications, governance, roadmap, execution register, and the owner-only Control Center.

- **Control Center:** https://cc.ecooorg.workers.dev
- **Canonical execution register:** [AETHER_EXECUTION_REGISTER.md](AETHER_EXECUTION_REGISTER.md)
- **Control Center architecture:** [docs/AETHER_CONTROL_CENTER.md](docs/AETHER_CONTROL_CENTER.md)
- **Public project portal:** https://ecooorg.github.io/Aether/

The Control Center is deployed as a dedicated Cloudflare Worker from this repository. It monitors Aether, Genesis, Reverse, and Research Lab while keeping private operational data in the private Aether-data repository. It is read-only and separate from the Aether Chat Worker.
