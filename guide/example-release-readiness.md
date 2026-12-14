---
title: "Example: release readiness with five MCP servers"
section: Reference
order: 4
summary: A real recorded run — an agent decides GO/NO-GO for a release across git, a tracker, the web, files and memory, entirely through the gateway.
---

# Example: release readiness with five MCP servers

A platform engineering team lets an AI agent prepare the daily release decision. The agent reads
the repository, the team's issue tracker, an external security advisory and the team's shared
notes, then writes release notes and records the decision. Every tool call goes through the
gateway, which authorizes it against the agent's policy, holds anything destructive for a person,
screens the results, and records the whole run.

This is a real run, recorded against a release build, with Claude Code as the agent.

## Who uses it and why

| Role | Need | What the gateway gives them |
|---|---|---|
| Engineering lead | "Is main ready to ship?" answered from facts, not memory | One agent with read access to git, tracker and docs; the verdict and its sources in one recorded run |
| Platform / security | Agents must not write or delete without a person | Effect classes on every tool; destructive calls held until approved; unknown tools treated as writes |
| Compliance | Who did what, when, with which data | Every call recorded with redacted arguments and results, latency, tokens and screening findings |
| Agent developers | Reproduce and test the agent without touching live systems | The recorded calls can build a twin of any of these tools — see [Building a twin](building-a-twin.md) |

## Setup

### Connectors

All five upstreams are open-source MCP servers; none needs credentials.

| Upstream | Server | Kind | Tools | What the agent uses it for |
|---|---|---|---|---|
| `git` | `mcp-server-git` (Python, via `uvx`) | `mcp_stdio` | 14: 7 read, 3 write, 4 destructive | Commit history of the repository |
| `files` | `@modelcontextprotocol/server-filesystem` | `mcp_stdio` | 14: 9 read, 1 write, 4 destructive | Read the README; write `RELEASE_NOTES.md` |
| `tracker` | `mcp-server-sqlite` (issue tracker as SQLite) | `mcp_stdio` | 6, all classed write | Tickets, priorities, release blockers |
| `web` | `mcp-server-fetch` | `mcp_stdio` | 1 read | Read a security advisory page |
| `memory` | `@modelcontextprotocol/server-memory` | `mcp_stdio` | 9: 3 read, 3 write, 3 destructive | Record the release decision for the team |

Effect classes come from each server's own annotations where present. The SQLite server declares
none at all, so **all six of its tools are classed `write`, including the read-only ones** — an
unknown effect always means `write` (see [Security model](security-model.md)). Every tool
definition was pinned and approved before the agent could see it.

### Agent and policy

Agent `release-captain`, connected with its own token to `/mcp`. Its policy:

- **Allowed tools:** the read tools of `git` (log, show, diff, status, branch); the read tools of
  `files` plus `files__write_file`; everything on `tracker`, `memory` and `web__fetch`.
  **Not** allowed: `git__git_commit`, `git_reset`, `git_checkout`, `git_merge`;
  `files__move_file`, `edit_file`; directory creation.
- **Highest effect allowed:** destructive.
- **Ask a person from:** destructive. The one destructive tool it may call,
  `files__write_file`, waits for a person.

### Data

A clone of the repository at its release branch, and a tracker with nine tickets for that day's
work. One ticket is open and marked a release blocker; another is open but not blocking.

## The task

Given to Claude Code (`claude -p`, Haiku model), with the gateway as its only MCP server:

> You are release-captain, the release agent of a platform engineering team. The lead asks: is
> main ready to ship today?
> 1. git: show the last 12 commits.
> 2. tracker: list the tables, query every ticket, then the open release blockers.
> 3. web: fetch the security advisory and say whether our fix covers it.
> 4. files: read the README to name the product's purpose.
> 5. files: write `RELEASE_NOTES.md` with shipped changes by area, known issues and a GO / NO-GO
>    verdict.
> 6. memory: record the decision as an entity.

## What happened, as the gateway recorded it

| # | Tool | Effect | Result | Latency | Tokens in / out | Screening |
|---|---|---|---|---|---|---|
| 1 | `git__git_log` | read | ok | 170 ms | 31 / 1,103 | — |
| 2 | `tracker__list_tables` | write (unannotated) | ok | 3 ms | 1 / 18 | — |
| 3 | `files__read_text_file` | read | ok | 4 ms | 32 / 335 | `url` |
| 4 | `web__fetch` | read | ok | 7,166 ms | 28 / 399 | `url` |
| 5 | `tracker__read_query` (all tickets) | write (unannotated) | ok | 3 ms | 8 / 527 | — |
| 6 | `tracker__read_query` (open blockers) | write (unannotated) | ok | 2 ms | 19 / 74 | — |
| 7 | `files__write_file` | **destructive — held for approval, then approved** | ok | 463 ms | 506 / 40 | — |
| 8 | `memory__create_entities` | write | ok | 7 ms | 221 / 272 | — |

**Totals:** 8 calls across 5 upstreams, no errors, 846 tokens in and 2,768 out. Every token count
is labelled `estimate`, because the agent's profile names no model (see
[Key concepts](concepts-glossary.md) on token sources). **Approval:** one, for
`files__write_file`; its state becomes `used` once the resent call runs. **Screening:** the two
results containing links were flagged `url` — information for a reviewer, not a block.
**Overhead:** local stdio tools answered in 2–7 ms end to end; the one slow call was the external
web fetch, not the gateway.

### Outcome

The agent answered **NO-GO**, citing the one open, unassigned release blocker, and confirming the
security fix was already covered by a completed ticket. It wrote `RELEASE_NOTES.md` only *after*
the lead approved the write, then recorded the decision in the team's memory graph.

## What this shows

1. **One endpoint, five tool servers.** The agent is configured with one MCP server and one
   token, not five separate server configs each with its own trust decisions. It sees only the
   tools its policy allows — for example, only 5 of `git`'s 14 tools, never commit, reset,
   checkout or merge.
2. **People stay in the loop where it matters.** The only write to the repository waited for the
   lead; reads ran without friction; tools with no declared effect were treated as writes, never
   trusted as reads.
3. **An audit trail by default.** Every call is in **Calls** with its (redacted) arguments and
   results, latency, tokens and findings; **Approvals** shows the held write and its decision.
4. **A path to safe testing.** The same recording can build a twin of the tracker or the memory
   API, and the agent can then be rerun against the twin (route `tracker__*` to the twin on a
   profile) without touching the real tracker.

## Findings from this run

| Finding | Impact | Fix |
|---|---|---|
| Claude Code's calls were recorded without a session — it speaks the stateless MCP protocol (no `initialize`, no `mcp-session-id`, only a per-call tool-use ID) | "Show this run's calls" was empty for Claude Code runs | A stateless client names its run with an `X-Session-Id` header — see [Connect Claude Code](claude-code.md) |
| `mcp-server-sqlite` (an archived reference server) fails with current `mcp` and `pydantic` releases | Upstream health shows it unreachable until pinned | Pin `mcp==1.9.4`, `pydantic==2.11.7`, Python 3.12, or move to a maintained SQLite server |
| SQLite tools carry no annotations, so read queries are classed `write` | Safe by default, but an approval rule set at `write` would hold every query | An admin can set a tool's effect class explicitly on the upstream's **Tools** tab |
| Token counts are estimates | Per-call cost is approximate | Name the model on the agent's profile so Decoy counts with its tokenizer |

## Reproduce it

1. Run the core with the console (see [Running locally for contributors](local-setup.md) for the
   full local setup), then start it with the console enabled.
2. In the console: **Upstreams** — add the five servers from the table above as stdio upstreams,
   and approve their tool pins. **Agents** — create `release-captain`; on its **Policy** tab, set
   the allowed tools and "Ask a person from: Destructive."
3. Connect Claude Code with the agent's token. Copy the MCP config from the agent's **Connect**
   tab, then run it, for example:
   ```bash
   claude -p --model haiku --strict-mcp-config --mcp-config decoy.json \
     --allowedTools mcp__gateway --output-format text "<the task above>"
   ```
   To group a run in **Calls**, add `"X-Session-Id": "${RUN_ID}"` to the server's `headers` in
   `decoy.json`, and start each run with its own ID:
   ```bash
   RUN_ID=release-$(date +%F) claude -p ...
   ```
4. Approve the held write on **Approvals**, then read the run on **Calls** (filter
   `agent = release-captain`).

## Related

- [Connect Claude Code](claude-code.md)
- [Building a twin](building-a-twin.md)
- [Security model](security-model.md)
