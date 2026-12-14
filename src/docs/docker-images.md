---
title: Run the Docker images yourself
section: Get started
summary: Pull the published images from GitHub Container Registry and set Decoy up by hand, pin a version, or install without internet access.
---

# Run the Docker images yourself

The [installer](install.md) is the quickest way in. If you would rather not pipe a script into
your shell, or you run your own Postgres, proxy or orchestrator, use the published images
directly. They are the same images the installer uses.

## The images

| Image | What it runs |
|---|---|
| `ghcr.io/shubhamcodess/decoy/core` | The gateway, the API and the console, in one binary |
| `ghcr.io/shubhamcodess/decoy/ai-worker` | Builds twins and runs model jobs for the core; no ports, no state |

Both are built for `linux/amd64` and `linux/arm64`; Docker pulls the one that matches your
machine. They are distroless, run as a non-root user and carry their version in the
`org.opencontainers.image.version` label.

### Tags

| Tag | Use it when |
|---|---|
| `latest` | You want the newest release, for trying it out |
| `v0.1.0` (any `vX.Y.Z`) | Production: pin a version and upgrade on purpose |

Every release keeps its tag, so earlier versions stay available.

- [All image versions: core](https://github.com/users/shubhamcodess/packages/container/package/decoy%2Fcore)
- [All image versions: ai-worker](https://github.com/users/shubhamcodess/packages/container/package/decoy%2Fai-worker)
- [Release history and notes](https://github.com/shubhamcodess/rundecoy/releases)

```bash
docker pull ghcr.io/shubhamcodess/decoy/core:latest
docker pull ghcr.io/shubhamcodess/decoy/ai-worker:latest
```

## Set it up with Compose

This is what the installer does, step by step.

**1. Download the release files** (pick a version, or use `latest`):

```bash
mkdir decoy && cd decoy
base=https://github.com/shubhamcodess/rundecoy/releases/latest/download
for f in compose.yaml Caddyfile initdb.sh SHA256SUMS; do curl -fsSLO "$base/$f"; done
grep -v install.sh SHA256SUMS | sha256sum -c   # each file prints OK (on a Mac: shasum -a 256 -c)
chmod +x initdb.sh
```

For a specific version, use `https://github.com/shubhamcodess/rundecoy/releases/download/v0.1.0`.

**2. Create the keys and settings.** `.env` holds the sign-in token and database passwords;
`master.key` encrypts every secret Decoy stores. Keep both private and back them up apart from
the database.

```bash
umask 077
cat > .env <<EOF
OPERATOR_TOKEN=$(openssl rand -hex 32)
POSTGRES_PASSWORD=$(openssl rand -hex 32)
APP_DB_PASSWORD=$(openssl rand -hex 32)
SITE_ADDRESS=localhost
IMAGE_PREFIX=ghcr.io/shubhamcodess/decoy
VERSION=latest
EOF
openssl rand -base64 32 > master.key && chmod 644 master.key
```

Set `SITE_ADDRESS` to your domain for a public HTTPS certificate, and `VERSION` to a pinned tag
such as `v0.1.0` for production. Other settings, with their defaults:

| Setting | Default | What it does |
|---|---|---|
| `AI_BASE_URL` | `http://host.docker.internal:11434/v1` | OpenAI-compatible model endpoint for building twins (a local Ollama by default) |
| `AI_API_KEY` | empty | Key for that endpoint, if it needs one |
| `HTTP_PORT`, `HTTPS_PORT` | `80`, `443` | Ports Caddy listens on |
| `CORE_PORT` | `7410` | The core's port on loopback, for health checks |
| `RETENTION_DAYS` | `30` | Days recorded calls are kept |

**3. Start it:**

```bash
docker compose up -d
```

Open `https://<SITE_ADDRESS>` and sign in with the `OPERATOR_TOKEN` from `.env`. Then
[add a tool and connect an agent](install.md#3-add-a-tool).

**Upgrade** by changing `VERSION` in `.env` (or keeping `latest`), then
`docker compose pull && docker compose up -d`. Keys and data are kept; take a backup first.

## Bring your own infrastructure

Already run Postgres, a reverse proxy or an orchestrator? Run the `core` image against them.
What it needs:

- **Postgres 16 or newer**, with a database owned by a role that is **not** a superuser, so
  row-level security applies (see `initdb.sh`). Set `APP_DATABASE_URL`.
- **The master key** as a file: `APP_SECRETS__BACKEND=encrypted` and
  `APP_SECRETS__MASTER_KEY_FILE`. Vault and Kubernetes secrets are also supported.
- **Authentication** before it listens beyond loopback: `APP_AUTH__MODE=token` with
  `APP_AUTH__OPERATOR_TOKEN`, then [company sign-in](company-sign-in.md) for people.
- **`APP_PUBLIC_URL`**, the address people open, for sign-in redirects.
- **HTTPS** in front of port `7410`, passing streaming responses through unbuffered.

Point the `ai-worker` at the core with `CORE_URL` and `CORE_TOKEN`. Every setting is in the
[configuration reference](configuration-reference.md).

## Without internet access

On a machine with access, save both images and the release files, carry them over, then load:

```bash
docker pull ghcr.io/shubhamcodess/decoy/core:v0.1.0
docker pull ghcr.io/shubhamcodess/decoy/ai-worker:v0.1.0
docker save ghcr.io/shubhamcodess/decoy/core:v0.1.0 ghcr.io/shubhamcodess/decoy/ai-worker:v0.1.0 -o decoy-v0.1.0.tar
# on the offline machine
docker load -i decoy-v0.1.0.tar
```

Then follow [Set it up with Compose](#set-it-up-with-compose) with `VERSION=v0.1.0`, and point
`AI_BASE_URL` at a model server inside your network. A licence verifies fully offline.

## We can deploy it with you

On the Enterprise plan we install it with your team: Kubernetes and high availability, air-gapped
installs and mirroring to your private registry, your own Postgres, proxy, Vault and identity
provider, plus upgrades and support with response times.
[Talk to us](/demo?plan=enterprise).
