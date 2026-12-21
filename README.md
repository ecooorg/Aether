# Aether

The public GitHub Pages entry point for the Aether ecosystem Control Center.

- Portal: https://ecooorg.github.io/Aether/
- Authenticated diagnostics: https://aether-chat-api.ecooorg.workers.dev/diagnostics

The portal redirects to the existing Worker-hosted Control Center. This is intentional: the diagnostics API and GitHub OAuth session remain on the Worker origin, preserving the existing same-origin security boundary. No private diagnostics, credentials, or agent data are published in this repository.

The actual diagnostics collector and source-of-truth implementation remain in `ecooorg/Aether_Reverse`; this repository is only the short public entry point.
