---
title: Connect generic MCP clients
section: Connect agents
order: 2
summary: Connect any streamable-HTTP MCP client to /mcp or /mcp/<profile>, including Cursor, Codex and VS Code.
---

# Connect generic MCP clients

Decoy exposes MCP over **streamable HTTP** at `/mcp` (and `/mcp/{profile}` for a specific
profile). The legacy HTTP+SSE MCP transport is not supported.

Every client authenticates with the agent's bearer token, as an `Authorization: Bearer <token>`
header.

## Cursor

```json
{
  "mcpServers": {
    "gateway": {
      "headers": {
        "Authorization": "Bearer ${env:APP_AGENT_TOKEN}"
      },
      "url": "https://gw.example.com/mcp"
    }
  }
}
```

## Codex

```toml
[mcp_servers.gateway]
url = "https://gw.example.com/mcp"
bearer_token_env_var = "APP_AGENT_TOKEN"
```

## VS Code

```json
{
  "servers": {
    "gateway": {
      "headers": {
        "Authorization": "Bearer ${env:APP_AGENT_TOKEN}"
      },
      "type": "http",
      "url": "https://gw.example.com/mcp"
    }
  }
}
```

## Any other streamable-HTTP MCP client

```json
{
  "mcpServers": {
    "gateway": {
      "headers": {
        "Authorization": "Bearer <agent token>"
      },
      "url": "https://gw.example.com/mcp"
    }
  }
}
```

Replace `<agent token>` with the agent's actual token if your client has no way to read it from
an environment variable.

## `/mcp` vs `/mcp/<profile>`

- `/mcp` connects as the agent with no profile — the agent's default routes and policy apply.
- `/mcp/{profile}` connects through a named profile, which binds the agent to an environment (for
  example `dev`, `ci`, `prod`) and that profile's own route table. Use a profile when you want
  this connection to use different live/twin/deny routing than the agent's default — for example,
  routing to twins in a `dev` profile while `prod` stays live.

## `tools/list` shows only what policy allows

An agent sees only the tools its policy allows — unapproved, denied or not-yet-pinned tools never
appear in `tools/list` at all, regardless of which client connects.

## Related

- [Connect Claude Code](claude-code.md)
- [Agents that only launch stdio servers](stdio-clients.md)
- [MCP endpoint reference](mcp-endpoint.md)
