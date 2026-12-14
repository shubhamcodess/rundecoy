---
title: Agents that only launch stdio servers
section: Connect agents
order: 3
summary: Bridge an agent that can only launch a stdio MCP server to Decoy's HTTP endpoint with stdio-shim.
---

# Agents that only launch stdio servers

Some MCP clients can only launch a local command and speak MCP over its stdin/stdout — they
cannot connect to an HTTP URL directly. `stdio-shim` bridges that gap: the client launches
`stdio-shim`, which speaks MCP on stdin/stdout and forwards every call to Decoy's `/mcp` endpoint
over HTTP.

## Configuration

```json
{
  "mcpServers": {
    "gateway": {
      "command": "stdio-shim",
      "args": [
        "https://gw.example.com/mcp"
      ],
      "env": {
        "APP_AGENT_TOKEN": "<agent token>"
      }
    }
  }
}
```

`stdio-shim` reads the gateway URL from its first command-line argument (defaulting to the local
gateway if omitted) and the agent's token from the `APP_AGENT_TOKEN` environment variable. It
writes nothing but the MCP protocol to stdout — all diagnostics go to stderr, so they never
corrupt the protocol stream.

## Running it directly

```bash
APP_AGENT_TOKEN=<agent token> stdio-shim https://gw.example.com/mcp
```

## Where the binary comes from

`stdio-shim` is a small Rust binary (`apps/stdio-shim`), bundled with the desktop app and
distributed as a separate download for self-hosted use.

## Related

- [Connect generic MCP clients](generic-mcp-clients.md)
- [MCP endpoint reference](mcp-endpoint.md)
