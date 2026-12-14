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

## Development compose (two replicas)


The repository's `compose.yaml` runs Postgres plus **two** core server replicas that share it,
so you can exercise multi-replica behaviour (events crossing replicas over Postgres
`LISTEN`/`NOTIFY`). It is a trial setup, not a production HA configuration — a Helm chart is
planned for that (see [Kubernetes/Helm](kubernetes-helm.md)).

## Prerequisites

```bash
openssl rand -base64 32 > master.key
export OPERATOR_TOKEN=$(openssl rand -hex 32)
docker compose up --build -d
```

`master.key` must contain the generated key — an empty file breaks the encrypted secret store.
Back it up separately from the database (see
[Secrets and master-key rotation](secrets-and-master-key-rotation.md)).

## Services

| Service | What it runs | Port |
|---|---|---|
| `postgres` | `postgres:16`, database `core`, initialized by `deploy/postgres-init.sql` | internal only |
| `core-a` | The `core` image, built from the repository `Dockerfile` | `127.0.0.1:7410` |
| `core-b` | The same image, a second replica against the same Postgres | `127.0.0.1:7411` |

Both core replicas share one `x-core` environment block:

| Variable | Value | Why |
|---|---|---|
| `APP_DATABASE_URL` | `postgres://app:app@postgres:5432/core` | Both replicas use the same database. |
| `APP_UI` | `true` | Serve the console UI from the core. |
| `APP_AUTH__MODE` | `token` | Operator-token authentication is required to bind beyond loopback. |
| `APP_AUTH__OPERATOR_TOKEN` | `${OPERATOR_TOKEN}` | Must be set — Compose refuses to start otherwise. |
| `APP_SECRETS__BACKEND` | `encrypted` | Secrets are stored AES-256-GCM-encrypted in Postgres. |
| `APP_SECRETS__MASTER_KEY_FILE` | `/run/secrets/master_key` | The Compose secret mounted from `./master.key`. |

Postgres's own health check (`pg_isready`) gates both core replicas' startup.

## Starting and checking it

```bash
docker compose up --build -d
curl -H "Authorization: Bearer $OPERATOR_TOKEN" localhost:7410/api/v1/capabilities
```

Then open <http://localhost:7410> (or `:7411` for the second replica) and sign in with
`$OPERATOR_TOKEN`.

## Rotating the master key under Compose

```bash
openssl rand -base64 32 > master.new.key
docker compose run --rm -v ./master.new.key:/run/new.key:ro core-a \
  secrets rotate-master --new-key-file /run/new.key
mv master.new.key master.key && docker compose up -d --force-recreate
```

`OPERATOR_TOKEN` must be set in the environment for this command too. See
[Secrets and master-key rotation](secrets-and-master-key-rotation.md) for the full procedure.

## Testing the image against your dev database

`scripts/dev.sh docker` runs the image's `core` on port 7410 against the shared local `core_dev`
database instead of the Compose Postgres — useful for checking the built image without the full
Compose stack. See [Running locally for contributors](local-setup.md).

## Related

- [Images](images.md)
- [Configuration reference](configuration-reference.md)
- [Quickstart](quickstart.md)
