---
title: "Console: Approvals"
section: Console
order: 3
summary: Decide calls waiting for a person, and see the decision history.
---

# Console: Approvals

## Waiting

Each waiting call shows its tool, agent, effect class, profile and a countdown to its fail-closed
deny, with **Approve** and **Deny** actions right there. An approval that nobody decides in time
is shown as denied once its countdown reaches zero — never as simply missing.

## Decided

The decided list shows each approval's final state — **Approved**, **Approved, used** (the agent's
call completed), **Denied**, or **Expired** — and when it was decided.

## The inspector

Selecting an approval (on phones, its own detail page) shows its full context: the agent, effect
class, profile, the relevant times, who decided it, the reason if one was given, and the call's
arguments. Approve and Deny are available here too while the approval is still waiting.

## How approvals work

An approval is bound to one exact call — the tool plus a hash of its arguments — and, once used,
cannot be reused for a different call. If the agent retries the exact same call after it was
approved, the retry succeeds without asking again. See [Security model](security-model.md) for why
approvals fail closed rather than fail open.

## Approval channels

A tenant can route approval requests to channels beyond the console itself — a signed webhook,
Slack, or email — each with rules for which approvals go where. See
[Approvals and approval channels](approvals-and-channels.md) for configuring channels; the full
channel list and management UI is planned for the console (today's beta slice is the Waiting and
Decided lists described above).

## Related

- [Agents](agents.md) — set which effect classes need approval, on an agent's Policy tab.
- [Approvals and approval channels](approvals-and-channels.md)
