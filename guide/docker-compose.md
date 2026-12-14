---
title: Docker Compose
section: Deploy
order: 2
summary: Install on one server with one command (HTTPS, AI worker, backups), upgrade, and the two-replica development compose file.
---

# Docker Compose

## Install on a server (one command)

Needs Docker with Compose v2. From a checkout of the repository:

```bash
docker build -t local/core:latest . && docker build -t local/ai-worker:latest workers/ai  # until images are published
sh deploy/install.sh                            # https://localhost
DOMAIN=decoy.example.com sh deploy/install.sh   # public HTTPS certificate from Let's Encrypt
```

The installer:

1. Checks Docker and creates the install folder (`./decoy`, or `INSTALL_DIR`).
2. Generates the sign-in token, database passwords and master key once (`.env`, `master.key`).
3. Starts `deploy/compose.yaml`: Caddy (HTTPS), the core (loopback only), the AI worker,
   Postgres (the core connects as a non-superuser so row-level security applies) and daily backups.
4. Waits until the core is ready and prints the address and the sign-in token.

**Upgrade:** run the installer again (optionally with `VERSION=<version>`), or
`docker compose pull && docker compose up -d` in the install folder. Keys and data are kept.

| Option (environment) | Default | Meaning |
|---|---|---|
| `DOMAIN` | `localhost` | Site address; a real domain gets a public certificate |
| `INSTALL_DIR` | `./decoy` | Where `.env`, `master.key`, `compose.yaml` and `backups/` live |
| `VERSION` | `latest` | Image version |
| `IMAGE_PREFIX` | `local` | Registry and owner of the images |
| `AI_BASE_URL` | `http://host.docker.internal:11434/v1` | OpenAI-compatible model endpoint for the AI worker (Ollama by default) |
| `HTTP_PORT`, `HTTPS_PORT`, `CORE_PORT` | `80`, `443`, `7410` | Host ports (the core's is loopback only) |

The install sets the core's public address to `https://<DOMAIN>`, which [company sign-in](company-sign-in.md) uses for its redirect URL. If you change `HTTPS_PORT` or put Decoy behind another address, set `APP_PUBLIC_URL` on the core to the address people open.
| `RETENTION_DAYS` | `30` | Days recorded calls are kept |

`deploy/smoke.sh` installs into a temporary folder and checks HTTPS, sign-in, an agent's MCP
session, the worker, and backup and restore, then removes everything.

## Development trial (two replicas)

`deploy/compose.dev.yaml` sits on top of the same `deploy/compose.yaml`: it builds both images from
the checkout and adds a second core replica, so you can exercise multi-replica behaviour (events
crossing replicas over Postgres `LISTEN`/`NOTIFY`). There is one compose file for production; the
trial only overrides it. It is not a production HA configuration — a Helm chart is planned for
that (see [Kubernetes/Helm](kubernetes-helm.md)).

```bash
openssl rand -base64 32 > deploy/master.key      # once; git-ignored
export OPERATOR_TOKEN=$(openssl rand -hex 32) POSTGRES_PASSWORD=postgres APP_DB_PASSWORD=app
docker compose -f deploy/compose.yaml -f deploy/compose.dev.yaml up --build -d
curl -H "Authorization: Bearer $OPERATOR_TOKEN" localhost:7410/api/v1/capabilities
```

| Service | What it runs | Port |
|---|---|---|
| `core` | The `core` image, built from the repository `Dockerfile` | `127.0.0.1:7410`, and HTTPS through Caddy |
| `core-b` | The same image and settings, a second replica against the same Postgres | `127.0.0.1:7411` |
| `worker` | The AI worker, built from `workers/ai/Dockerfile` | none |

Postgres, Caddy and the backup job are the production services, unchanged. Sign in on either
replica with `$OPERATOR_TOKEN`. Rotate the master key as for an install (above), with
`-f deploy/compose.yaml -f deploy/compose.dev.yaml` on each command.

## Testing the image against your dev database

`scripts/dev.sh docker` runs the image's `core` on port 7410 against the shared local `core_dev`
database instead of the Compose Postgres — useful for checking the built image without the full
Compose stack. See [Running locally for contributors](local-setup.md).

## Related

- [Images](images.md)
- [Configuration reference](configuration-reference.md)
- [Quickstart](quickstart.md)
