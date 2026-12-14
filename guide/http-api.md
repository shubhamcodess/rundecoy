---
title: HTTP API overview
section: Reference
order: 1
summary: Authentication, the main resource groups, and example curl calls for the control-plane API.
---

# HTTP API overview

All control-plane endpoints are under `/api/v1`. The complete, generated API description is at
`GET /api/v1/openapi.json` (built with `utoipa` directly from the server's route handlers, so it
never drifts from the implementation).

## Authentication

- **Operator / automation callers** send `Authorization: Bearer <operator token>`.
- **The console** signs in through `POST /api/v1/session` (see below) and uses a session cookie
  plus a CSRF token instead of the bearer token directly.

```bash
curl -H "Authorization: Bearer $OPERATOR_TOKEN" https://gw.example.com/api/v1/capabilities
```

## Console session endpoints

| Method | Path | Purpose |
|---|---|---|
| `POST` | `/api/v1/session` | Sign in with `{"token": "<operator token>"}`; sets the `app_session` cookie and returns a `csrf_token`. |
| `GET` | `/api/v1/session` | Check the current session; `{"auth":"none"}` when authentication is off. |
| `DELETE` | `/api/v1/session` | Sign out. |

## System

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/v1/capabilities` | Deployment, licence tier, licence summary, and every module's enabled state. |
| `PUT` | `/api/v1/licence` | Install a licence: `{"licence": "<file contents>"}`. |
| `GET` | `/api/v1/openapi.json` | The generated OpenAPI document. |
| `GET` | `/healthz` | Liveness. |
| `GET` | `/readyz` | Readiness (checks the database). |

## Workspaces (tenants)

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/v1/tenants` | List workspaces. |
| `POST` | `/api/v1/tenants` | Create a workspace: `{"name": "..."}`. |

Every other resource below is scoped to one workspace: `/api/v1/tenants/{tenant}/...`.

## Agents

| Method | Path | Purpose |
|---|---|---|
| `GET`/`POST` | `.../agents` | List / create agents. |
| `GET`/`DELETE` | `.../agents/{agent}` | Read / delete an agent. |
| `POST` | `.../agents/{agent}/rotate` | Rotate its token (shown once in the response). |
| `GET`/`PUT` | `.../agents/{agent}/policy` | Read / replace its policy. |
| `GET` | `.../agents/{agent}/profiles` | List its profiles. |
| `GET`/`PUT` | `.../agents/{agent}/profiles/{profile}` | Read / replace a profile (including its route table). |
| `GET` | `.../agents/{agent}/setup?client=<claude-code\|cursor\|codex\|vscode\|generic\|stdio>` | A ready-made connection snippet — see [Connect agents](claude-code.md). |

## Upstreams

| Method | Path | Purpose |
|---|---|---|
| `GET`/`POST` | `.../upstreams` | List / register upstreams. |
| `GET`/`PATCH`/`DELETE` | `.../upstreams/{upstream}` | Read / update / delete one. |
| `GET` | `.../upstreams/{upstream}/tools` | List its tools (effect class, pin state, schemas). |
| `GET`/`POST` | `.../upstreams/{upstream}/pins` | Pending tool pins. |
| `POST` | `.../upstreams/{upstream}/pins/{tool}/approve` | Approve a pending tool definition. |
| `GET`/`POST` | `.../upstreams/{upstream}/certs` | TLS certificates for the upstream. |
| `POST` | `.../certs/{cert}/{action}` | `promote` or `revoke` a certificate. |
| `*` | `.../upstreams/{upstream}/cache` | Response-cache rules. |
| `GET` | `.../health/upstreams` | Health of every upstream in the workspace. |

## Calls, approvals, flags, jobs

| Method | Path | Purpose |
|---|---|---|
| `GET` | `.../calls` | List recorded calls (filters: `agent`, `profile`, `tool`, `route`, `result`, `from`/`to`; cursor `after`, `limit` ≤ 500). |
| `GET` | `.../calls/{call}` | One call, in full (including its fault, if any). |
| `GET` | `.../approvals` | List approvals. |
| `GET`/`DELETE` | `.../approvals/{approval}` / `.../approval-channels/{channel}` | Read an approval / remove a channel. |
| `POST` | `.../approvals/{approval}/decision` | Approve or deny. |
| `GET`/`POST`/`DELETE` | `.../approval-channels` | Manage approval channels. |
| `GET` | `.../flags` | This workspace's feature-flag rules. |
| `PUT`/`DELETE` | `.../flags/{key}` | Set or clear a flag rule: `PUT {"enabled": true}`. |
| `GET` | `.../jobs?kind=twin` | Background jobs (status, attempts, subject; no payloads). |

## Secrets

| Method | Path | Purpose |
|---|---|---|
| `GET` | `.../secrets` | Names, update times, and which upstreams use each one. |
| `PUT`/`DELETE` | `.../secrets/{name}` | Set / delete a secret value. Values are never returned by any route. |

## Twins

| Method | Path | Purpose |
|---|---|---|
| `GET` | `.../twins` | List twins. |
| `PUT` | `.../twins/{name}` | Publish a twin document (the DSL body); 400 lists every validation problem with its path. |
| `GET` | `.../twins/{name}` | One twin's detail. |
| `GET` | `.../twins/{name}/fidelity` | Per-tool status, matched/total counts and score, from the latest version's compile-time replay. |
| `GET` | `.../twins/{name}/versions` | Its version history. |
| `POST` | `.../twins/{name}/compile` | Start a compile job from an already-gathered surface. |
| `POST` | `.../twins/{name}/build` | Build (or rebuild) from recorded calls: `{"upstream", "model", "agent"?, "profile"?, "tool"?, "route"?, "result"?, "from"?, "to"?}`. |
| `POST` | `.../twin-replay` | Replay a trace against a published twin or a draft document, with a per-step report. |

## Usage and the live stream

| Method | Path | Purpose |
|---|---|---|
| `GET` | `.../usage` | Token and call totals. |
| `GET` | `.../usage/tools` | Usage broken down by tool. |
| `GET` | `.../usage/flows` | Usage broken down by flow. |
| `GET` | `.../events` | Server-sent events: `call`, `approval`, `twin_job`, `flags`, `health`, `resync`. |

## Playground and public decision endpoints

| Method | Path | Purpose |
|---|---|---|
| `POST` | `.../playground/call` | Run one live call as the reserved `playground` agent: `{"tool", "arguments"?}`. |
| `GET`/`POST` | `/api/v1/decide/{token}` | A signed, expiring approval decision link — `GET` shows a confirmation page, `POST` decides. |
| `POST` | `/api/v1/hooks/slack/{tenant}/{channel}` | Slack's signed callback for an approval decision. |

## Worker endpoints

Used by the AI worker to pull and complete jobs — not for operator use:

```
POST /api/v1/worker/jobs/claim
POST /api/v1/worker/jobs/{id}/heartbeat
POST /api/v1/worker/jobs/{id}/complete
POST /api/v1/worker/jobs/{id}/fail
```

## Example: list recent calls

```bash
curl -H "Authorization: Bearer $OPERATOR_TOKEN" \
  "https://gw.example.com/api/v1/tenants/$TENANT/calls?limit=50"
```

## Example: approve a held call

```bash
curl -X POST -H "Authorization: Bearer $OPERATOR_TOKEN" -H "Content-Type: application/json" \
  -d '{"decision": "approve"}' \
  "https://gw.example.com/api/v1/tenants/$TENANT/approvals/$APPROVAL_ID/decision"
```

## Related

- [MCP endpoint reference](mcp-endpoint.md)
- [CLI reference](cli.md)
- [Security model](security-model.md)

## Company sign-in

`GET`, `PUT` and `DELETE /api/v1/sso` read, save and remove the company sign-in settings (the client secret is write-only). The browser flow uses `/auth/sso`, `/auth/sso/login` and `/auth/sso/callback`. See [Company sign-in (SSO)](company-sign-in.md#api).
