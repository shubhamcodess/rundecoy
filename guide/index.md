---
title: Decoy documentation
section: Get started
order: 0
summary: Every page in this guide, grouped by section.
---

# Decoy documentation

Decoy is a self-hosted gateway between AI agents and the tools they call. It authenticates and
authorizes every tool call, records it, and can route any tool to a deterministic, compiled
"twin" for testing and safe experimentation. Start with [What is Decoy](what-is-decoy.md) if
you're new, or jump to [Quickstart](quickstart.md) to run it.

## Get started

- [What is Decoy](what-is-decoy.md)
- [Quickstart](quickstart.md)
- [Key concepts](concepts-glossary.md)

## Concepts

- [Architecture](architecture.md)
- [Security model](security-model.md)
- [Modules, feature flags and licensing](modules-flags-licensing.md)

## Console

- [Overview](overview.md)
- [Calls](calls.md)
- [Approvals](approvals.md)
- [Agents](agents.md)
- [Upstreams](upstreams.md)
- [Twins](twins.md)
- [Playground](playground.md)
- [Secrets](secrets.md)
- [Settings](settings.md)

## Connect agents

- [Connect Claude Code](claude-code.md)
- [Connect generic MCP clients](generic-mcp-clients.md)
- [Agents that only launch stdio servers](stdio-clients.md)
- [HTTP twin endpoint](twin-http-endpoint.md)

## Twins

- [How twins work](how-twins-work.md)
- [Building a twin from recorded traffic](building-a-twin.md)
- [Routing an agent to a twin with profiles](routing-to-a-twin.md)
- [Fault injection](fault-injection.md)
- [Fidelity](fidelity.md)

## Operate

- [Approvals and approval channels](approvals-and-channels.md)
- [Retention, backups and restore](retention-backups-restore.md)
- [Company sign-in (SSO)](company-sign-in.md)
- [Secrets and master-key rotation](secrets-and-master-key-rotation.md)
- [Upgrades](upgrades.md)
- [Troubleshooting](troubleshooting.md)
- [Health checks](health-checks.md)

## Deploy

- [Self-hosted overview](self-hosted-overview.md)
- [Docker Compose](docker-compose.md)
- [Images](images.md)
- [Configuration reference](configuration-reference.md)
- [Licensing and paid features](licensing.md)
- [Distribution](distribution.md)
- [Kubernetes/Helm](kubernetes-helm.md)

## Reference

- [HTTP API overview](http-api.md)
- [MCP endpoint reference](mcp-endpoint.md)
- [CLI reference](cli.md)
- [Example: release readiness with five MCP servers](example-release-readiness.md)

## Develop

- [Running locally for contributors](local-setup.md)
- [Testing](testing.md)
- [Repository layout](repository-layout.md)
- [Contributing rules](contributing.md)
