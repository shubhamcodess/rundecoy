---
title: Images
section: Deploy
order: 3
summary: The core and ai-worker container images — how they're built, their labels, and their health checks.
---

# Images

## `core`

Built from the repository `Dockerfile`:

1. **Web build stage** — builds the console (`web/`) with pnpm, producing `web/dist`.
2. **Rust build stage** — builds `apps/server` in release mode with the web build embedded, and
   accepts build args `VERSION` and `GIT_SHA`, which are baked into `server version`'s output
   (`APP_GIT_SHA` at build time).
3. **Runtime stage** — `gcr.io/distroless/cc-debian12:nonroot`: no shell, no package manager, runs
   as a non-root user.

Image metadata (OCI labels): title `core`, description "Gateway, API and console", `version` and
`revision` set from the build args.

Default environment baked into the image:

| Variable | Value |
|---|---|
| `APP_BIND` | `0.0.0.0:7410` |
| `APP_DEPLOYMENT` | `server` |
| `APP_LOG_FORMAT` | `json` |

Exposes port `7410`. Its `HEALTHCHECK` runs `server healthcheck` (interval 10 s, timeout 3 s, a
20 s start period, 3 retries) — not `curl`, since the image has neither a shell nor `curl`. See
[Health checks](health-checks.md).

## `ai-worker`

Built from `workers/ai/Dockerfile`:

1. **Build stage** — `node:22-bookworm-slim`, installs with pnpm, builds and prunes to
   production dependencies.
2. **Runtime stage** — `gcr.io/distroless/nodejs22-debian12:nonroot`: no shell, runs as
   non-root.

Image metadata: title `ai-worker`, description "Builds twins and runs model jobs for the core",
`version` and `revision` from the same build args as `core`. It opens no ports — it pulls jobs
from the core over the core's own API and writes results back the same way.

## Building the images yourself

```bash
docker build -t app-core:dev .
docker build -t app-ai-worker:dev workers/ai
```

(`docker compose build` builds `core` the same way as part of `docker compose up --build`.)

## Where published images come from

The published image names come from the branding configuration rather than being hard-coded —
see [Distribution](distribution.md) for how customers receive these images.

## Related

- [Docker Compose](docker-compose.md)
- [Health checks](health-checks.md)
- [Distribution](distribution.md)
