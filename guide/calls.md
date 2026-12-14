---
title: "Console: Calls"
section: Console
order: 2
summary: Find any recorded call, inspect its arguments and result, and build a twin from a filtered set.
---

# Console: Calls

Calls is the flight recorder: every tool call the gateway has handled, searchable and inspectable.

## Filters

- Agent, profile, tool (supports a glob such as `git__*`), route (`live`/`twin`/`deny`), result
  (`ok`/`error`), and a time range (`from`/`to`).
- Filters live in the URL, so a filtered view is linkable and survives a reload.
- Results page with a cursor (`after=<last id>`); the table is virtualized so large result sets
  scroll smoothly.

## Table columns

Time, Route (with the route glyph), Tool, Agent, Result, Latency, Tokens (always with its source
label — `provider`, `tokenizer`, or `estimate`).

## The call inspector

Selecting a call shows:

- Route and the policy decision (and, once available, the specific rule that decided it).
- Arguments and result as redacted JSON.
- Whether a fault was injected, and which kind.
- Timing (queue, upstream, total) and token counts with source.
- The session the call belongs to (once sessions are attached to the call record).

## Live tail

New calls stream in through the live-updates channel. **Pause** stops the tail without losing
your place; resuming catches you back up.

## Build a twin from these calls

The toolbar action **Build Twin From These Calls** takes your current filter (agent, profile,
tool, route, result, time range) plus the upstream, and starts a twin build from exactly those
calls. See [Building a twin](building-a-twin.md) for what happens next — it needs a model name and
the AI worker running.

## Related

- [Approvals](approvals.md)
- [Twins](twins.md)
- [Playground](playground.md) — to run a call by hand instead of searching for one that already
  happened.
