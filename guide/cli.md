---
title: CLI reference
section: Reference
order: 3
summary: The server binary's own subcommands — healthcheck, version, and master-key rotation.
---

# CLI reference

The `server` binary (`apps/server`) is both the long-running process and a small CLI for a few
self-contained operations. Running it with no arguments starts the server; the subcommands below
end immediately instead.

```
server [healthcheck | version | secrets rotate-master --new-key-file <path>]
```

| Command | What it does | Exit code |
|---|---|---|
| `server` (no arguments) | Starts the server and serves traffic. | — (runs until stopped) |
| `server healthcheck` | Connects to this host's own `APP_BIND` port and checks that `GET /readyz` answers `200` within 2 seconds. Used as the Docker image's `HEALTHCHECK`. | `0` healthy, `1` unhealthy |
| `server version` | Prints the crate version, with the git commit appended when the build set `APP_GIT_SHA`. | `0` |
| `server secrets rotate-master --new-key-file <path>` | Re-wraps every tenant's secret data keys from the currently configured master key to the key at `<path>`. See [Secrets and master-key rotation](secrets-and-master-key-rotation.md). | `0` on success |

These commands are evaluated before settings are fully loaded, specifically so `healthcheck` and
`version` still answer even if the rest of the configuration is broken.

## An internal-only tool: `licensing`

There is also a `licensing` binary (`apps/licensing`) used to generate the signing key and issue
`.lic` files. **It is internal tooling and never ships to customers** — see
[Licensing and paid features](licensing.md#issuing-a-licence-internal-use) for its two commands
(`keygen`, `issue`).

## Related

- [Health checks](health-checks.md)
- [Secrets and master-key rotation](secrets-and-master-key-rotation.md)
- [Configuration reference](configuration-reference.md)
