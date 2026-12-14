# Decoy

The control plane for AI agents' tools: record, govern and replay every call your agents make
to MCP servers and HTTP APIs, and test them on twins before they touch production.

This repository holds the product website and documentation, and will host release downloads
(installer, Compose files, container images). The product itself is closed source.

## Website

Astro site with the docs rendered from `guide/`.

```bash
nvm use          # Node 26 (.nvmrc)
pnpm install
pnpm dev         # http://localhost:4321
pnpm build       # static output in dist/
```

`pnpm sync-guide` refreshes `guide/` from a local checkout of the core repository.
