---
title: Architecture
section: Concepts
order: 1
summary: The components, the request path of a tool call, recording, events, twins and storage.
---

# Architecture

## Components

| Component | Language | Role |
|---|---|---|
| Core server (`apps/server`) | Rust (axum, tokio, rustls with the `ring` provider) | The agent-facing gateway, the control-plane API, the twin runtime, recording, policy, secrets, and (when `APP_UI=true`) the console UI. The **only** process that reads or writes the database. |
| AI worker (`workers/ai`) | TypeScript (Node 22) | Pulls jobs from the core over its HTTP API (for example compiling a twin from recorded traffic) and writes results back through the API. Holds no state of its own. |
| Stdio shim (`apps/stdio-shim`) | Rust | Bridges stdio MCP clients (ones that can only launch a stdio server) to the core's streamable-HTTP `/mcp` endpoint. See [Agents that only launch stdio servers](stdio-clients.md). |
| Console (`web`) | TypeScript (React) | The browser UI, built once and embedded in the core server's binary; served at `/` when `APP_UI=true`. |
| Postgres | — | The relational store: catalog, policies, sessions, calls, twins, audit. |

```mermaid
flowchart LR
    agent[AI agent] -- MCP over HTTP --> core[Core server]
    core -- HTTP/JSON jobs --> worker[AI worker]
    core <--> db[(Postgres)]
    core -- live calls --> upstreams[Upstream MCP servers / HTTP APIs]
    core -- twin calls --> twin[Compiled twin, served from core]
    browser[Console] -- /api/v1 --> core
```

## Request path of a tool call

1. An agent sends `tools/call` to `/mcp` (or `/mcp/{profile}`) with its bearer token.
2. The core authenticates the token and resolves the agent, profile (if named) and session.
3. Policy decides: is the tool allowed for this agent/profile? What is its effect class
   (`read`/`write`/`destructive`)? Does it need approval?
4. If approval is required, the call is held (**Approvals**) until a person decides or the hold
   times out — approvals fail closed.
5. The route table decides where the call goes: the live upstream, a twin, or deny.
6. On a `live` route, the core forwards the call to the upstream with its credentials injected
   (the agent never sees them) and screens the response before it goes back to the agent.
7. On a `twin` route, the core's own twin runtime answers the call deterministically — no model
   call happens on this path.
8. The call is recorded (redacted) through a bounded async batch writer so recording never blocks
   the call itself.

See [Security model](security-model.md) for how tokens, credentials and redaction fit in, and
[How twins work](how-twins-work.md) for the twin runtime.

## Recording pipeline

Every call is recorded with its session, agent, profile, tool, arguments, result (or a blob
reference for large bodies), status, timing, route, policy decision, cache hit and token counts.
Redaction runs before storage: authorization headers, upstream credentials and configured secret
patterns are replaced; redacted spans keep their type and length so the shape of the data is still
visible without its content.

## Event bus across replicas

The console subscribes to a server-sent events stream per workspace
(`GET /api/v1/tenants/{tenant}/events`) for live updates: new calls, approval decisions, twin job
progress, flag changes and upstream health. With Postgres as the event bus, these events cross
replicas over `LISTEN`/`NOTIFY`, so every replica's console sees the same live stream regardless
of which replica handled a given call.

## Twins and the AI worker

Building a twin is model-assisted but runs ahead of time, never on the request path:

1. The core gathers recorded calls and approved tool definitions for an upstream and hands them to
   the AI worker as a job.
2. The AI worker proposes a twin document (state schema, transitions, seed data) and the core
   validates it with deterministic gates, including replaying every recorded call against the
   candidate twin.
3. Once validated, the twin document is published and served by the core's own twin runtime — a
   single Rust interpreter, with no model call per request.

See [How twins work](how-twins-work.md) and [Building a twin](building-a-twin.md).

## Storage and tenancy

- Postgres is the only backend that receives new schema migrations; SQLite is frozen (not used in
  self-hosted deployments covered by this guide).
- Every table carries a tenant identifier, and the storage layer enforces that every query goes
  through a tenant scope. Postgres row-level security is a second line of defence.
- Large call bodies and twin artifacts go to blob storage rather than inline rows.

## Determinism

Twins are seeded: the same seed plus the same sequence of calls produces identical responses. IDs
inside a twin come from a seeded generator and the clock is a per-run virtual clock, not the wall
clock, so twin behaviour is fully reproducible across runs.

## Planned

- OpenTelemetry export and a metrics endpoint are not implemented yet.
- A NATS-based event bus for high-volume streaming across replicas is planned; Postgres
  `LISTEN`/`NOTIFY` is what ships today.
