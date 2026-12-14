---
title: Install on your server
section: Get started
summary: Run Decoy on your own server with Docker Compose in a few minutes, then connect your first tool and agent.
---

# Install on your server

Decoy runs entirely on your infrastructure. One installer sets up the core, the AI worker,
Postgres, HTTPS and daily backups with Docker Compose. Nothing is sent to us.

## Before you start

- A Linux server or a Mac with **Docker** and **Docker Compose v2** (`docker compose version` works).
- Ports **80** and **443** free on that machine.
- Optional: a domain name pointing at the server, for a public HTTPS certificate.
- Optional: an OpenAI-compatible model endpoint for building twins. A local
  [Ollama](https://ollama.com) works and is the default.

## 1. Run the installer

```bash
curl -fsSL https://github.com/shubhamcodess/rundecoy/releases/latest/download/install.sh | sh
```

For a real domain with a certificate from Let's Encrypt:

```bash
curl -fsSL https://github.com/shubhamcodess/rundecoy/releases/latest/download/install.sh | DOMAIN=decoy.example.com sh
```

The installer:

1. Checks Docker and creates the install folder (`./decoy`).
2. Generates the sign-in token, database passwords and encryption key once, into `.env` and `master.key`.
3. Downloads `compose.yaml` and pulls the images.
4. Starts Caddy (HTTPS), the core, the AI worker, Postgres and the backup job.
5. Waits until Decoy is ready and prints the address and your sign-in token.

```text
Decoy is running.
  Open:      https://localhost
  Sign in:   3f9c…
  Folder:    /home/you/decoy  (back up .env and master.key: without them the secrets are lost)
```

> Back up `.env` and `master.key` somewhere safe. Secrets stored in Decoy are encrypted with
> that key and cannot be recovered without it.

## 2. Sign in

Open the address the installer printed and paste the sign-in token. To let your team sign in
with their company accounts instead, set up [company sign-in](company-sign-in.md).

## 3. Add a tool

In **Upstreams**, choose **Add upstream** and pick how Decoy reaches the tool:

- **MCP server over HTTP**: paste its URL.
- **MCP server over stdio**: give the command that starts it.
- **HTTP API**: paste its OpenAPI spec URL. Every operation becomes a tool.

Decoy lists the tools it finds. Credentials go into **Secrets** and are injected on each call;
agents never see them. See [Upstreams](upstreams.md) for every option.

## 4. Connect an agent

In **Agents**, create an agent and copy its token. Then add Decoy to the agent's MCP settings.
For Claude Code, in `.mcp.json`:

```json
{
  "mcpServers": {
    "decoy": {
      "type": "http",
      "url": "https://decoy.example.com/mcp",
      "headers": { "Authorization": "Bearer ${AGENT_TOKEN}" }
    }
  }
}
```

Other clients connect the same way: [Claude Code](claude-code.md),
[other MCP clients](generic-mcp-clients.md), or [clients that only speak stdio](stdio-clients.md).

## 5. Watch the first calls

Ask the agent to use a tool. The call appears in **Calls** with its arguments, result, latency and
tokens. From here you can add [approvals](approvals.md), switch on Safe Mode in **Agents**, or
[build a twin](building-a-twin.md) from the recorded calls.

## Manual setup

Prefer not to run the installer? The same images are published on GitHub Container Registry
(`ghcr.io/shubhamcodess/decoy/core` and `ai-worker`, tags `latest` and each `vX.Y.Z`).
[Run the Docker images yourself](docker-images.md) covers pulling them, setting up Compose by
hand, using your own Postgres or proxy, and installing without internet access.

## Upgrade

Run the installer again, or in the install folder:

```bash
docker compose pull && docker compose up -d
```

Your keys and data are kept. See [Upgrades](upgrades.md) for version notes.

## Options

| Setting | Default | Meaning |
|---|---|---|
| `DOMAIN` | `localhost` | Site address; a real domain gets a public certificate |
| `INSTALL_DIR` | `./decoy` | Where `.env`, `master.key`, `compose.yaml` and `backups/` live |
| `VERSION` | `latest` | Version to install |
| `AI_BASE_URL` | `http://host.docker.internal:11434/v1` | Model endpoint for the AI worker |
| `RETENTION_DAYS` | `30` | Days recorded calls are kept |

Running on Kubernetes or without internet access? [Talk to us](/demo?plan=enterprise).
