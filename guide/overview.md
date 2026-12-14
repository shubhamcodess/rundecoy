---
title: "Console: Overview"
section: Console
order: 1
summary: The headline screen — what needs you, recent traffic, routing and upstream health.
---

# Console: Overview

The Overview screen answers "is anything wrong, and what do I do?" at a glance, then shows
traffic, routing and health underneath.

## What you see

- **Time range control** — 1H / 24H / 7D.
- **Headline sentence** — "Nothing needs you." or "N things need you."
- **Four figures** — calls (with failures), share of calls served by twins, calls denied, and
  tokens (always labelled by source — see [Key concepts](concepts-glossary.md)).
- **How calls were routed** — one stacked bar of Live / Twin / Denied with counts.
- **Needs You** — shown only when something needs a person: pending approvals (each with a
  countdown to its fail-closed deny and Approve/Deny actions), upstreams that are failing (with
  their last error), and twin tools that are uncovered. Hidden entirely when there is nothing to
  show, and the headline says so.
- **Recent Calls** and **Upstreams** — quick views; open **Calls** or **Upstreams** for the full
  screen.

## Actions

- Approve or deny a held call directly from the Needs You list or its inspector.
- Jump to **Create Agent** when there is no traffic yet.

## Empty and error states

- No calls yet: "No calls yet. Connect an agent to see traffic." with a shortcut to create an
  agent.
- Each panel fails independently if its own data can't be loaded, rather than blanking the whole
  screen.

## Related

- [Calls](calls.md) — every recorded call with full detail.
- [Approvals](approvals.md) — the full approvals queue and decision history.
- [Upstreams](upstreams.md) — connection and health detail.

## Flagged results and usage by agent

- **Needs You** also lists recent calls whose results were flagged by screening (for example a link, or text that reads like instructions to the agent). Open one to read the result.
- **Usage by Agent** shows each agent's calls, failures and tokens for the range. Tokens are labelled with their source; `estimate` means they were counted without the model's own tokenizer, so treat cost from them as approximate. Name the model on the agent's profile to count exactly.
