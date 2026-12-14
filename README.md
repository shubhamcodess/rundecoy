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
`pnpm build` also builds the docs search index (Pagefind); search works on the built site
(`pnpm preview`), not in `pnpm dev`. Set `SITE_URL` (the public address) when building for
deployment: canonical links, `sitemap.xml`, `robots.txt` and `llms.txt` use it.

## Demo requests

The `/demo` form posts to Formspree (`brand.formspree` in `src/brand.ts`). The alternative is
`leads/`, a Cloudflare Worker that turns each request into a GitHub issue; set `brand.leads` to
its URL to use it instead. Its issues hold names and work emails, so point it at a **private**
repository:

```bash
cd leads
npx wrangler secret put GITHUB_TOKEN   # fine-grained: that repository only, Issues read/write
npx wrangler deploy                    # after setting LEADS_REPO and ALLOWED_ORIGINS in wrangler.toml
node worker.test.mjs                   # tests, no network
```
