# Aether

The public GitHub Pages entry point for the Aether ecosystem Control Center.

- Portal: https://ecooorg.github.io/Aether/
- Authenticated diagnostics: https://aether-chat-api.ecooorg.workers.dev/diagnostics

The portal redirects to the existing Worker-hosted Control Center. This is intentional: the diagnostics API and GitHub OAuth session remain on the Worker origin, preserving the existing same-origin security boundary. No private diagnostics, credentials, or agent data are published in this repository.

The diagnostics collector and operational implementation remain in `ecooorg/Aether_Reverse`. This repository continues to host the public GitHub Pages Control Center entry point; it is also the canonical publication source for shared Aether governance and self-improvement documentation in `docs/`. Operational data and archives remain private in `ecooorg/Aether-data`.
