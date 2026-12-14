---
title: Health checks
section: Operate
order: 6
summary: The server's own health endpoints and CLI healthcheck, and how the Docker image uses them.
---

# Health checks

## Endpoints

| Endpoint | Meaning |
|---|---|
| `GET /healthz` | Liveness: the process is up. Always answers `ok` if the server is running at all. |
| `GET /readyz` | Readiness: the server can reach its database. Returns 503 if the database ping fails. |

## CLI healthcheck

```bash
server healthcheck
```

Connects to the server's own `APP_BIND` port on `127.0.0.1` and checks that `GET /readyz` answers
`200` within 2 seconds, then exits `0` (healthy) or `1` (unhealthy). This is what the Docker image
runs as its container `HEALTHCHECK` — the distroless image ships no shell and no `curl`, so the
binary checks itself.

## Version

```bash
server version
```

Prints the version string baked into the binary (the crate version, plus the git commit when the
build set `APP_GIT_SHA`).

## Upstream health

Per-upstream health (connection status, last error, latency percentiles, and the server's own
reported version) is in the console's [Upstreams](upstreams.md) screen and streamed live to it
through the `health` server-sent event.

## Related

- [Upgrades](upgrades.md)
- [Images](images.md)
- [CLI reference](cli.md)
