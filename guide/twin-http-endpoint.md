---
title: HTTP twin endpoint
section: Connect agents
order: 4
summary: Call a twin directly over plain HTTP — for clients, scripts and fuzzers that aren't MCP agents.
---

# HTTP twin endpoint

Twins also serve plain HTTP, so non-agent clients (scripts, test harnesses, client fuzzers) can
call them without speaking MCP at all.

## Calling a twin

```
POST /twin/{profile}/{tool}
Authorization: Bearer <agent token>
Content-Type: application/json

{ "...": "tool arguments" }
```

- `{profile}` is the agent's profile whose route table sends `{tool}` to a twin. Only tools that
  profile routes to `twin` are served here — nothing is forwarded to the real upstream through
  this endpoint.
- An optional `x-session-id` header groups calls into one run, the same way `X-Session-Id` does
  for `/mcp` (see [Connect Claude Code](claude-code.md)). Without it, calls from the same agent
  and profile share one run.

## Responses

| Status | Meaning |
|---|---|
| 200 | The tool's response body, as the twin produced it. |
| A declared error status | The twin's own declared error shape and status for that case. |
| 501 | `{"uncovered": true, ...}` — this call shape isn't covered by the twin yet. |
| 500 | `{"broken": true, ...}` — the twin hit an internal fault. |
| 404 | No such tool. |
| 403 | The policy, or a `deny` route, refused the call. |

Serving an upstream's own original HTTP paths (as opposed to this `/twin/{profile}/{tool}` shape)
is not built.

## Related

- [How twins work](how-twins-work.md)
- [Fault injection](fault-injection.md)
