---
title: Approvals and approval channels
section: Operate
order: 1
summary: Configure how long calls wait for approval, and where approval requests are sent.
---

# Approvals and approval channels

## How long a call waits

Two settings govern approval timing (see [Configuration reference](configuration-reference.md)
for every setting and its environment variable):

| Setting | Default | Meaning |
|---|---|---|
| `approval_hold_secs` | 60 | How long a call waits for a decision before it fails closed. |
| `approval_ttl_secs` | 3600 | How long a *decided* approval stays valid and usable by the agent's retry of the same call. |

An approval that is not decided within the hold window is treated as denied — see
[Security model](security-model.md) for why approvals fail closed rather than fail open.

## Deciding approvals

- In the console: **Approvals** (see [Console: Approvals](approvals.md)).
- Through signed, expiring decision links: `GET`/`POST /api/v1/decide/{token}` — `GET` shows a
  confirmation page; only `POST` actually decides. These endpoints sit outside normal operator
  authentication, so they can be used from email or a notification.
- From Slack, through a signed webhook: `POST /api/v1/hooks/slack/{tenant}/{channel}`.
- From the agent's own MCP client, via elicitation, when the client supports it.

## Approval channels

A tenant can configure channels so approval requests reach people where they already work:

- **Console** — always available; no configuration needed.
- **Signed webhook** — Decoy posts a signed request to your URL; you respond through the signed
  decision link.
- **Slack** — Decoy posts to a channel using a signing secret you configure; the webhook above
  verifies the signature on the way back.
- **Email** — sent through configured SMTP settings.

Each channel has a rule choosing which approvals go to it (by effect class, tool pattern, or
profile). A decision made through any channel, on any replica, wakes the agent's waiting call —
approvals are not tied to a specific replica.

Configure channels through `…/tenants/{tenant}/approval-channels` (create, list, delete) via the
API; the console's beta Approvals screen ships the Waiting and Decided lists today — a dedicated
Channels management section is planned.

## Related

- [Console: Approvals](approvals.md)
- [Console: Agents](agents.md) — which effect classes require approval, per agent.
- [Security model](security-model.md)
