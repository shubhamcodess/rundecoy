---
title: Connect Claude Code
section: Connect agents
order: 1
summary: Configure Claude Code to reach every tool through one Decoy entry, and group its calls into sessions.
---

# Connect Claude Code

Each agent's **Connect** tab (**Agents → an agent → Connect**) generates this snippet for you with
your agent's real token and gateway URL filled in; the form below shows exactly what it produces.

## Configuration

Claude Code reads MCP servers from `.mcp.json`. Decoy's snippet merges in one entry:

```json
{
  "mcpServers": {
    "gateway": {
      "headers": {
        "Authorization": "Bearer ${APP_AGENT_TOKEN}"
      },
      "type": "http",
      "url": "https://gw.example.com/mcp"
    }
  }
}
```

Set `APP_AGENT_TOKEN` to the agent's token in Claude Code's environment rather than writing the
token into the file. If the agent has profiles, point the URL at `/mcp/{profile}` instead of
`/mcp` to connect through a specific one (see [Routing an agent to a twin](routing-to-a-twin.md)).

## Grouping stateless calls into sessions

Claude Code's MCP client speaks the stateless MCP protocol: it sends no `initialize` and no
`mcp-session-id`, only a per-call tool-use ID. Left as is, Decoy records each of its calls without
a session, so **Calls** can't group them into one run.

To group a run, add a header naming the run, and give each run its own value:

```json
{
  "mcpServers": {
    "gateway": {
      "headers": {
        "Authorization": "Bearer ${APP_AGENT_TOKEN}",
        "X-Session-Id": "${RUN_ID}"
      },
      "type": "http",
      "url": "https://gw.example.com/mcp"
    }
  }
}
```

Claude Code fills `${RUN_ID}` from its own process environment, so set it per run:

```bash
RUN_ID=release-$(date +%F) claude -p --mcp-config decoy.json --allowedTools mcp__gateway "..."
```

Clients that keep a real MCP session (one that sends `mcp-session-id`) need no `X-Session-Id`
header — the protocol session already groups their calls.

See [Example: release readiness with five MCP servers](example-release-readiness.md) for a full
worked run using exactly this setup, including how to launch Claude Code against the gateway on
the command line.

## Related

- [Generic MCP clients](generic-mcp-clients.md)
- [Agents](agents.md)
