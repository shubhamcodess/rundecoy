---
title: Quickstart
section: Get started
order: 2
summary: Run Decoy locally with Docker Compose, sign in, connect a first agent and see your first recorded call.
---

# Quickstart

This installs Decoy on one machine with Docker: Postgres, the core, the AI worker and HTTPS. The
same command is the production install; see [Self-hosted overview](self-hosted-overview.md) for
what else a real deployment needs.

## 1. Prerequisites

- Docker with Docker Compose v2.

## 2. Start Decoy

```bash
curl -fsSL https://github.com/shubhamcodess/trydecoy/releases/latest/download/install.sh | sh
```

It creates `./decoy`, generates the sign-in token and the master key once (`.env`,
`master.key`), starts everything and prints the address and token. Back up `master.key`
separately from the database: losing it loses every secret Decoy has stored. See
[Docker Compose](docker-compose.md) and
[Secrets and master-key rotation](secrets-and-master-key-rotation.md).

## 3. Sign in

Open <https://localhost> and sign in with the token the install printed. The token is kept in
`decoy/.env` (readable only by you) and never logged; keep a copy in a password manager too.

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
