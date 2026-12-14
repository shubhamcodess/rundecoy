---
title: Key concepts
section: Get started
order: 3
summary: The vocabulary used throughout this guide — agent, upstream, tool, effect class, policy, route, twin and more.
---

# Key concepts

| Term | Meaning |
|---|---|
| **Agent** | A client identity (a bearer token issued by Decoy) that calls tools through the gateway. |
| **Upstream** | A registered tool source: an MCP server (stdio or streamable HTTP) or an HTTP API described by OpenAPI. |
| **Tool** | One callable operation exposed to agents as an MCP tool, named `<upstream>__<tool>`. |
| **Effect class** | `read`, `write` or `destructive`, assigned per tool from MCP annotations (treated as untrusted hints), HTTP method, or an explicit override. An unknown effect defaults to `write`. |
| **Policy** | The rules that decide, per agent and tool, whether a call is allowed, needs approval, or is denied. |
| **Approval** | A held call waiting for a person to approve or deny it. Approvals fail closed: an approval left undecided past its timeout is treated as denied. |
| **Profile** | Binds an agent identity to an environment (for example dev, CI, prod) and a route table. One agent can have several profiles. |
| **Route** | Per profile and tool: `live` (forward to the real upstream), `twin` (serve from a compiled twin), or `deny`. |
| **Twin** | A compiled, deterministic simulation of an upstream's tools, built from its schema and recorded traffic. |
| **Session** | One agent connection or logical run; groups the calls made during it. |
| **Call** | One tool invocation: arguments, result, timing, route, policy decision and tokens. |
| **Workspace / tenant** | An isolated unit of data and configuration (upstreams, agents, policies, calls). The local dev setup seeds two example workspaces, **Acme Agents** and **Globex Labs**. |
| **Licence tier** | What the installed licence unlocks: free, team or enterprise. See [Licensing and paid features](licensing.md). |

## Where each concept shows up in the console

- **Upstreams** screen: register and manage upstreams, approve their tools.
- **Agents** screen: create agents, set their routes and policy, get a connection snippet.
- **Calls** screen: every recorded call, filterable, with full detail.
- **Approvals** screen: calls waiting for a person.
- **Twins** screen: coverage and fidelity per twin, rebuild twins.
- **Playground**: run one tool call by hand, live or on a twin.
- **Secrets**: credentials referenced by name, never shown again after creation.
- **Settings**: licence, feature flags, session.

See [Console](overview.md) for a page per screen.
