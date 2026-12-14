---
title: Troubleshooting
section: Operate
order: 5
summary: Common problems — an upstream failing, 401s, sessions not grouping calls, and build disk space.
---

# Troubleshooting

## An upstream shows as unreachable

Check its **Health** in [Upstreams](upstreams.md) for the last error message. Common causes:

- A stdio upstream's command or dependencies aren't actually runnable on this host (version
  mismatches between a reference MCP server and its own dependencies are a known cause — see the
  `mcp-server-sqlite` example in
  [Example: release readiness with five MCP servers](example-release-readiness.md), which needed
  specific pinned versions of `mcp` and `pydantic`).
- An HTTP or streamable-HTTP upstream's URL is wrong, or it's unreachable from the core's network.
- A TLS problem: a missing CA bundle or a certificate that's expired — check the upstream's
  **Certs** tab.

## 401 Unauthorized

- From `/mcp` or `/twin/...`: the agent's bearer token is missing, wrong, or was rotated (and the
  client is still using the old one). Reconnect the client with its current token.
- From the console/API (`/api/v1/...`): your session cookie expired (sessions last 12 hours) or
  was never established — sign in again.

## A client's calls don't show up grouped in a session

This is expected for a stateless MCP client (one that sends no `mcp-session-id`) unless you've
added an `X-Session-Id` header. See
[Connect Claude Code](claude-code.md#grouping-stateless-calls-into-sessions) — this is exactly the
problem that header was added to solve, after it was first noticed with Claude Code in
[Example: release readiness with five MCP servers](example-release-readiness.md).

## Unexpected effect classes (a read-only tool shows as `write`)

An upstream whose tools carry no `readOnlyHint`/`destructiveHint` annotations gets every tool
classed `write` by default — Decoy never guesses a safer class than the evidence supports. See
[Security model](security-model.md#effect-classes-are-untrusted-hints). An admin can override a
tool's effect class explicitly on the upstream's **Tools** tab if you know it is genuinely
read-only.

## A twin build runs out of disk space

Twin compilation and the replay gate materialize the upstream's recorded traffic and candidate
state; make sure the AI worker and the core have enough local/working storage for the volume of
calls you're building from (`twins/{name}/build` caps a single build at the newest 5,000 matching
calls for exactly this reason — trim your filter in [Calls](calls.md) if a build is too large).

## Related

- [Health checks](health-checks.md)
- [Security model](security-model.md)
- [HTTP API overview](http-api.md)

## Company sign-in fails

The sign-in page shows the reason. See the table in [Company sign-in (SSO)](company-sign-in.md#when-sign-in-fails); the server log has a `company sign-in failed` line with the detail.
