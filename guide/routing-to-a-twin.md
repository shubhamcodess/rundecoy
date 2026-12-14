---
title: Routing an agent to a twin with profiles
section: Twins
order: 3
summary: Switch an agent between the live upstream, a twin, and denied — per profile, per tool, with no reconnect.
---

# Routing an agent to a twin with profiles

## Profiles

A **profile** binds an agent identity to an environment (for example `dev`, `ci`, `prod`) and its
own route table. One agent can have several profiles — typically one per environment — and each
profile's routes are independent, so the same agent can run live in `prod` and against a twin in
`dev` at the same time.

## Route table

For each upstream/tool a profile has exactly one route:

| Route | Meaning |
|---|---|
| `live` | Forward the call to the real upstream, under the normal policy and approval rules. |
| `twin` | Serve the call from the upstream's compiled twin. |
| `deny` | Refuse the call outright. |

For a `twin` route, you also choose what happens when the twin doesn't cover a particular call:

- **On Uncovered: Error** (default) — the twin's `uncovered` response, as described in
  [How twins work](how-twins-work.md).
- **On Uncovered: Live** — fall through to the real upstream for that one call, recorded as a
  `live` call under the normal policy and approvals.

A tool the twin *does* cover is always served by the twin on a `twin` route — the uncovered
fallback only applies to calls the twin doesn't recognize.

## Applying a route change

Switching a route takes effect for the agent's **next call** — no reconnect, no dropped session.

## Connecting through a profile

Point the client at `/mcp/{profile}` instead of `/mcp` (see
[Connect generic MCP clients](generic-mcp-clients.md)) to use that profile's routes and policy.

## Related

- [How twins work](how-twins-work.md)
- [Fault injection](fault-injection.md) — faults apply to `live` and `twin` routes, non-production
  profiles only.
- [Agents](agents.md)
