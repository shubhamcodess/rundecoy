---
title: MCP endpoint reference
section: Reference
order: 2
summary: The agent-facing /mcp and /twin endpoints — transport, authentication, sessions and tool naming.
---

# MCP endpoint reference

## Transport

Decoy exposes MCP over **streamable HTTP**, the only MCP transport it supports (the legacy
HTTP+SSE transport is not implemented).

| Endpoint | Purpose |
|---|---|
| `/mcp` | The gateway endpoint, using the agent's default routes and policy. |
| `/mcp/{profile}` | The same, through a named profile — its own route table and policy. |
| `/twin/{profile}/{tool}` | Call one twin-routed tool directly over plain HTTP, outside MCP — see [HTTP twin endpoint](twin-http-endpoint.md). |

## Authentication

Every request carries `Authorization: Bearer <agent token>`. A missing or invalid token gets a
401 with `WWW-Authenticate: Bearer`. A profile name in the path that doesn't exist for this agent
gets a 404.

## Sessions

- A client that establishes a real MCP session sends `mcp-session-id`; Decoy groups its calls
  under that session automatically.
- A **stateless** client (one that sends no `mcp-session-id` at all — Claude Code is the
  documented example) can group its calls by sending its own `x-session-id` header (1–128
  visible ASCII characters). See
  [Connect Claude Code](claude-code.md#grouping-stateless-calls-into-sessions).
- On the `/twin/...` path, the same grouping header is `x-session-id` directly (there's no
  protocol-level session to prefer over it there).

## Tool naming

Every tool is presented to agents as `<upstream>__<tool>`, so the same tool name can never
collide between two different upstreams, and `tools/list` only ever returns tools the calling
agent's policy allows it to see — denied or not-yet-approved tools are never listed at all, not
just blocked at call time.

## Large catalogs

When an agent's visible catalog exceeds `gateway_search_above` tools (default 40 — see
[Configuration reference](configuration-reference.md)), Decoy offers `tool_search(query, k)` and
`execute_tool(name, args)` meta-tools instead of the full tool list.

## Faults

`x-fault: <kind>` on a request forces a specific fault for that one call. It's refused (400) on a
production profile or when no profile is named — see [Fault injection](fault-injection.md).

## Elicitation for approvals

When a call needs approval and the connecting client supports MCP elicitation, the approval
question is presented to the agent's own client in-band rather than only through the console or
another channel.

## Related

- [Connect generic MCP clients](generic-mcp-clients.md)
- [HTTP twin endpoint](twin-http-endpoint.md)
- [Security model](security-model.md)
