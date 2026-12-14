---
title: Quickstart
section: Get started
order: 2
summary: Run Decoy locally with Docker Compose, sign in, connect a first agent and see your first recorded call.
---

# Quickstart

This runs the self-hosted trial setup from the repository's `compose.yaml`: Postgres plus two
core server replicas sharing it. It is a trial setup, not a production deployment — see
[Self-hosted overview](self-hosted-overview.md) for what a real deployment needs.

## 1. Prerequisites

- Docker and Docker Compose.
- `openssl` (to generate the master key and operator token).

## 2. Start Decoy

From the repository root:

```bash
openssl rand -base64 32 > master.key        # once; encrypts stored secrets, back it up
export OPERATOR_TOKEN=$(openssl rand -hex 32) # keep it: it is your sign-in
docker compose up --build -d
```

`master.key` must hold the generated key — an empty file breaks stored secrets. Back up
`master.key` separately from the database: losing it loses every secret Decoy has stored. See
[Secrets and master-key rotation](secrets-and-master-key-rotation.md).

## 3. Sign in

Open <http://localhost:7410> and sign in with the value of `$OPERATOR_TOKEN`. The token itself is
never written to disk or logged by the console; keep your own copy somewhere safe (for example a
password manager).

If you are running a build straight from source instead of Compose, see
[Running locally for contributors](local-setup.md).

## 4. Connect an upstream

In the console, go to **Upstreams → Connect Upstream** and register a tool source:

- An MCP server, by command (stdio) or URL (streamable HTTP).
- An HTTP API, by its OpenAPI document (URL, file or paste).

Any credential the upstream needs goes in **Secrets** first and is referenced by name; its value
is never shown again after you save it. See [Secrets](secrets.md) and
[Upstreams](upstreams.md).

## 5. Approve its tools

Open the upstream's **Tools** tab. Agents see a tool only after its definition is approved — new
tools, changed definitions and duplicate names all wait here until a person approves them.

## 6. Create an agent and connect a client

1. **Agents → Create Agent.** Copy the agent's token once — it is shown only this one time.
2. Open the agent's **Connect** tab for a ready-made configuration snippet for Claude Code,
   Cursor, Codex, VS Code, or a generic MCP client. See [Connect agents](claude-code.md) for the
   exact snippets and how stateless clients group their calls into sessions.

## 7. Watch it work

- **Overview** for the headline: what needs you, and recent traffic.
- **Calls** for every call, with its arguments and result.
- **Approvals** for anything held for a person to decide.

## 8. Try a tool by hand

Use **Playground** to call any approved tool directly — live, against a twin, or both side by
side — without going through an agent.

## 9. Build a twin

Once you have some recorded traffic for an upstream, **Calls → Build Twin** (or the upstream's own
build action) compiles a twin from it. Building a twin needs the AI worker (`workers/ai`) running
and a model configured. See [Building a twin](building-a-twin.md).

## Next

- [Key concepts](concepts-glossary.md)
- [Architecture](architecture.md)
- [Example: release readiness with five MCP servers](example-release-readiness.md) — a full
  worked example with a real agent run.
