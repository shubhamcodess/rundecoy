---
title: "Console: Agents"
section: Console
order: 4
summary: Create agents, set their routes and policy, and hand each one a working connection snippet.
---

# Console: Agents

## The list

Name, number of profiles, calls in the last 24 hours, and when the agent was last seen.

## Creating an agent

**Create Agent** creates the agent and shows its token **once**, in a sheet with a copy button and
"You won't see this again." Closing without copying needs confirmation. If you lose a token,
rotate it (**Settings → Rotate Token**) — rotation invalidates the old token and shows the new one
the same way.

## The agent inspector

Three tabs:

- **Routes** — one row per upstream/tool with a Live / Twin / Deny control. For a `twin` route,
  also choose what happens when the twin doesn't cover a given call: **On Uncovered: Error** (the
  default) or **Live** (fall through to the real upstream for that call only). A route change
  applies on the agent's **next call** — no reconnect needed.
- **Policy** — a Cedar policy editor (with server-side validation errors shown inline) for the
  agent's allowed tools, effect-class rules, and which effect classes require approval.
- **Connect** — pick a client (Claude Code, Cursor, Codex, VS Code, or a generic/stdio client) and
  get a ready-to-paste configuration snippet. See [Connect agents](claude-code.md) for the exact
  snippet formats.

> The current console beta ships the Connect tab and a Settings section (Rotate Token, Delete
> Agent). Routes and Policy editing in the UI follow; until then, set routes and policy through the
> API (see [HTTP API overview](http-api.md)).

## Deleting an agent

Delete asks you to confirm, naming the agent and what depends on it.

## Related

- [Upstreams](upstreams.md) — what an agent's routes point at.
- [Twins](twins.md) — what `twin` routes serve from.
- [Connect agents](claude-code.md)

## Safe Mode

**Create Agent** has **Safe Mode** on by default. It gives the new agent a policy where every tool may be called, reads pass straight through, and writes and deletes wait for a person on **Approvals** (or an approval channel such as Slack). Change it any time on the agent's **Policy** tab.
