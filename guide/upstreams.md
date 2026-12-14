---
title: "Console: Upstreams"
section: Console
order: 5
summary: Connect MCP servers and OpenAPI APIs, approve their tools, and watch their health.
---

# Console: Upstreams

## The list

Name, kind, number of tools, health (a symbol plus a word — never colour alone), p95 latency, and
when health was last checked.

## Connecting an upstream

**Connect Upstream** opens a sheet to register:

- An **MCP server over streamable HTTP** (`mcp-http`) — give its URL.
- An **HTTP API described by OpenAPI** (`openapi-http`) — give the spec as a URL, an uploaded
  file, or pasted text. Each operation in the document becomes one MCP tool.
- An **MCP server over stdio** (`mcp-stdio`, desktop and container-enabled server deployments) —
  give the command to run it.

Any credential the upstream needs is a reference to a name in **Secrets** — never a value typed
directly into this form. Validation errors from the server show inline, next to the field they
apply to.

## The upstream inspector

Name, kind, address, health, then four segments:

- **Tools** — every tool the upstream exposes, with its effect class and pin state. A tool starts
  **Pending** and is hidden from agents until you **Approve Pin**. A changed tool definition (a
  different schema or description) or a duplicate name goes back to quarantine and needs
  re-approval — this is how Decoy stops a tool from silently changing behaviour underneath an
  agent that already trusts it.
- **Certs** — TLS trust for the upstream: a private CA bundle, a client certificate for mTLS, and
  an optional pinned leaf fingerprint. Certificates are versioned (active + next, so you can
  rotate without downtime); the inspector flags certificates expiring within 30 days.
- **Cache** — response caching rules (read-only tools only).
- **Settings** — the upstream's own configuration.

## Health

An unreachable upstream shows a danger symbol and its last error message, right in the list and
in the inspector.

## Deleting an upstream

Delete asks for confirmation, naming the upstream and the agents that use it.

## Related

- [Secrets](secrets.md) — where credentials live.
- [Agents](agents.md) — routing a tool live, to a twin, or denying it.
- [Twins](twins.md) — what gets built from an upstream's recorded traffic.
