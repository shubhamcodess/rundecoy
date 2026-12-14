---
title: What is Decoy
section: Get started
order: 1
summary: What Decoy does, who it's for, and how it fits between your agents and their tools.
---

# What is Decoy

Decoy sits between AI agents and every tool they call: MCP servers (over stdio or streamable
HTTP) and HTTP APIs described by an OpenAPI document, exposed to agents as MCP tools. An agent
connects to one Decoy endpoint instead of to each tool separately.

For every tool call, Decoy:

1. **Authenticates** the agent (a bearer token issued by Decoy).
2. **Authorizes** the call against a policy: which tools the agent may see and call, the tool's
   effect class (`read`, `write` or `destructive`), and whether a person must approve it first.
3. **Records** the call — arguments, result, timing, route and policy decision — with secrets and
   other sensitive spans redacted before storage.
4. **Routes** the call to the real ("live") tool, to a **twin** (a deterministic, compiled
   simulation of the tool), or denies it, per agent and per tool.

Decoy is self-hosted: it runs on your own infrastructure (today: Docker Compose; a Helm chart is
planned — see [Kubernetes/Helm](kubernetes-helm.md)). Nothing is sent anywhere else: no
telemetry, and network calls go only to the upstreams you register, the model providers you
configure, and your identity provider.

## What a twin is

A twin is a deterministic simulation of an upstream's tools, built from the upstream's schema and
from traffic Decoy has recorded for it. Twins let you:

- Give an agent a safe copy of a tool to work against instead of the live system.
- Test fault handling (timeouts, 5xx, truncated responses) without touching production.
- Replay recorded sessions against a changed agent, model or prompt.

Twins never call a model on the request path: compilation happens ahead of time in the AI worker,
and the compiled twin answers calls deterministically. See [How twins work](how-twins-work.md).

## The pieces

| Component | What it does |
|---|---|
| Core server (Rust) | The gateway agents connect to, the control-plane API, the console UI (when `APP_UI=true`), the twin runtime, recording, policy and secrets. Owns all state (database and blob storage). |
| AI worker (TypeScript) | Pulls jobs from the core over its API: compiles twins from recorded traffic, and other model-assisted work. Stateless; holds no data of its own. |
| Console | The web UI, served by the core server. |
| Postgres | The database. |

See [Architecture](architecture.md) for the request path through these pieces.

## Who this is for

- **Agent developers** who want one endpoint for every tool their agent uses, and a safe twin to
  develop against.
- **Platform and security teams** who need every tool call authorized, recorded and auditable,
  with destructive calls held for a person.
- **Incident responders** who need to reproduce exactly what an agent saw.

## Paid features

Every Decoy install ships every feature; a signed licence file turns on paid tiers. See
[Licensing and paid features](licensing.md).

## Next

- [Quickstart](quickstart.md): run Decoy locally and connect your first agent.
- [Key concepts](concepts-glossary.md): the vocabulary used throughout this guide.
