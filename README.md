<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/mark-dark.svg">
  <img src=".github/assets/mark-light.svg" width="88" alt="Decoy">
</picture>

# Decoy

**Let agents use real tools. Stay in control of every call.**

A self-hosted gateway between your AI agents and every tool they use. It records, governs and replays
each call, and lets you test agents on verified twins of your tools before they touch production.

[![Private beta](https://img.shields.io/badge/status-private%20beta-161615?style=for-the-badge)](https://cal.com/shubham-prakash-0x6uz1)
[![Join the beta](https://img.shields.io/badge/join%20the%20beta-%E2%86%92-efefeb?style=for-the-badge&labelColor=161615)](https://shubhamcodess.github.io/rundecoy/beta)
[![Website](https://img.shields.io/badge/website-visit-efefeb?style=for-the-badge&labelColor=161615)](https://shubhamcodess.github.io/rundecoy/)
[![Docs](https://img.shields.io/badge/docs-read-efefeb?style=for-the-badge&labelColor=161615)](https://shubhamcodess.github.io/rundecoy/docs/install/)
[![Install](https://img.shields.io/badge/install-one%20command-efefeb?style=for-the-badge&labelColor=161615)](src/docs/install.md)
[![Docker images](https://img.shields.io/badge/docker-v0.1.0%20%C2%B7%20latest-1D63ED?style=for-the-badge&logo=docker&logoColor=white&labelColor=161615)](src/docs/docker-images.md)

[Website](https://shubhamcodess.github.io/rundecoy/) · [Install](https://shubhamcodess.github.io/rundecoy/docs/install/) · [Docs](https://shubhamcodess.github.io/rundecoy/docs/install/) · [Join the beta](https://shubhamcodess.github.io/rundecoy/beta/) · [Book a demo](https://cal.com/shubham-prakash-0x6uz1) · [Security](#security-and-privacy) · [Releases](https://github.com/shubhamcodess/rundecoy/releases)

<br>

<img src=".github/assets/site-hero.png" alt="Decoy: an agent's tool calls, allowed, approved or blocked as they happen" width="100%">

</div>

## The console

<img src=".github/assets/console-overview.png" alt="Overview: calls, twins, denials and tokens; what needs you; who calls what" width="100%">

<table>
<tr>
<td width="50%"><img src=".github/assets/console-calls.png" alt="Calls: every tool call with route, result, latency and tokens"></td>
<td width="50%">

**Every call, on the record.** Tool, agent, route (live or twin), result, latency and tokens, redacted
before it is stored. Search it, export it, or build a twin from it.

**What needs you, first.** Approvals waiting, tools awaiting review and twin gaps sit at the top of the
Overview.

</td>
</tr>
</table>

## What it does

| | |
|---|---|
| **Connect** | One endpoint for every MCP server and HTTP API (OpenAPI) your agents use. Agents get their own tokens; credentials stay in the gateway. |
| **Govern** | Policy on every call. Destructive calls can wait for a person in Slack, email or the console, and are denied if nobody answers. New or changed tools wait for review. Safe Mode makes any agent read-only. |
| **Record** | Arguments, results, latency and tokens for each call, redacted before storage, kept as long as you choose. |
| **Test on twins** | A twin is a stand-in for one of your tools, compiled from recorded calls and checked against the real responses. Deterministic: the same seed gives the same answers. What the recordings don't cover is flagged, never made up. |

## Use cases

- **Coding agents near production.** Let Claude Code or Cursor query databases and run tools, with writes held for approval and every call recorded.
- **Support and ops copilots.** Refunds, account changes and ticket updates go through policy; a person signs off in Slack.
- **Release and CI agents.** Run the agent against twins of GitHub, Stripe or your internal APIs before it ever touches the real ones.
- **Incident replay.** Re-run what an agent did against a twin to see why it went wrong, without side effects.
- **Prompt and model changes.** Compare agent behaviour before and after a change on the same recorded tools.
- **Cost and usage.** See calls and tokens per agent, tool and upstream, with failures and latency.

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/how-it-works-dark.png">
  <img src=".github/assets/how-it-works-light.png" alt="Agents and people connect to the gateway, which identifies the agent, checks policy, asks a person if needed, routes to live tools or twins, and records the call" width="100%">
</picture>

The gateway is written in Rust and adds a few milliseconds per call; no model runs on the request path.
Twins are built by the AI worker from recorded calls, with any model you configure (a local Ollama by default).

## Install

On a Linux server or a Mac with Docker:

```bash
curl -fsSL https://github.com/shubhamcodess/rundecoy/releases/latest/download/install.sh | sh
```

For a public HTTPS certificate on your own domain:

```bash
curl -fsSL https://github.com/shubhamcodess/rundecoy/releases/latest/download/install.sh | DOMAIN=decoy.example.com sh
```

It sets up the gateway, the console, the AI worker, Postgres, HTTPS and daily backups, then prints the
address and your sign-in token. Run it again to upgrade. Then
[add a tool and connect an agent](src/docs/install.md#3-add-a-tool).

Works with any MCP client: Claude Code, Cursor, VS Code, Windsurf, the OpenAI Agents SDK and your own.

### Or run the Docker images yourself

[![core](https://img.shields.io/badge/ghcr.io%2Fshubhamcodess%2Fdecoy%2Fcore-latest%20%C2%B7%20v0.1.0-1D63ED?style=flat-square&logo=docker&logoColor=white&labelColor=161615)](https://github.com/users/shubhamcodess/packages/container/package/decoy%2Fcore)
[![ai-worker](https://img.shields.io/badge/ghcr.io%2Fshubhamcodess%2Fdecoy%2Fai--worker-latest%20%C2%B7%20v0.1.0-1D63ED?style=flat-square&logo=docker&logoColor=white&labelColor=161615)](https://github.com/users/shubhamcodess/packages/container/package/decoy%2Fai-worker)

```bash
docker pull ghcr.io/shubhamcodess/decoy/core:latest
docker pull ghcr.io/shubhamcodess/decoy/ai-worker:latest
```

The same images the installer uses, for amd64 and arm64. Pull `latest`, or pin a version
(`v0.1.0`) for production; every release keeps its tag. Setting them up by hand, with your own
Postgres or proxy, or without internet access:
**[Run the Docker images yourself](src/docs/docker-images.md)** ·
[all versions](https://github.com/users/shubhamcodess/packages/container/package/decoy%2Fcore) ·
[release history](https://github.com/shubhamcodess/rundecoy/releases)

## Private beta

We are onboarding a few solution teams at a time.

| | |
|---|---|
| **What you get** | Help installing it on your servers, a direct line to the engineers building it, and a say in what comes next. |
| **Cost** | Free during the beta. Individuals and small teams stay free afterwards; enterprise is by agreement. |
| **Runs on** | Docker Compose on one Linux server or Mac (amd64 and arm64), with the installer or [the images by hand](src/docs/docker-images.md). |
| **Enterprise** | We deploy it with you: Kubernetes and high availability, air-gapped installs, your own Postgres, proxy, Vault and identity provider. |
| **Sign-in** | An operator token, or your company's identity provider over OIDC (Okta, Entra ID, Google). |
| **Status** | Beta: features and APIs may change between releases. Upgrades keep your keys and data; take a backup first. |
| **Support** | Shared channel with the team during the beta; replies within one business day. |

**[Request beta access →](https://shubhamcodess.github.io/rundecoy/beta/)** · [Book a 30-minute call](https://cal.com/shubham-prakash-0x6uz1)

## Security and privacy

- **Self-hosted, no telemetry.** Agent traffic, recordings, twins and secrets stay in your database. It talks only to the tools you register, the model providers you configure and your identity provider.
- **Secrets** are encrypted (AES-256-GCM, per-workspace keys under a master key kept outside the database), never logged or returned by the API.
- **Access**: a token per agent, policy on every call, approvals that fail closed, quarantine for new or changed tools.
- **Isolation**: every row is scoped to a workspace, enforced again by Postgres row-level security.
- **Images** are distroless and run as non-root.

Found a vulnerability? Please report it privately through a
[security advisory](https://github.com/shubhamcodess/rundecoy/security/advisories/new), not a public issue.

## Documentation

| Start here | Run it | Use it |
|---|---|---|
| [What is Decoy](guide/what-is-decoy.md) | [Install on your server](src/docs/install.md) | [Agents](guide/agents.md) |
| [Release history](https://github.com/shubhamcodess/rundecoy/releases) | [Run the Docker images yourself](src/docs/docker-images.md) | [Playground](guide/playground.md) |
| [Quickstart](guide/quickstart.md) | [Docker Compose](guide/docker-compose.md) | [Upstreams](guide/upstreams.md) |
| [Key concepts](guide/concepts-glossary.md) | [Upgrades](guide/upgrades.md) | [Approvals](guide/approvals.md) |
| [Architecture](guide/architecture.md) | [Backups and restore](guide/retention-backups-restore.md) | [Twins](guide/twins.md) |
| [Security model](guide/security-model.md) | [Company sign-in](guide/company-sign-in.md) | [Connect Claude Code](guide/claude-code.md) |
| [Troubleshooting](guide/troubleshooting.md) | [Configuration reference](guide/configuration-reference.md) | [HTTP API](guide/http-api.md) |

## FAQ

<details><summary><b>Is Decoy open source?</b></summary>

No. It is closed source and runs on your own infrastructure. This repository holds the website, the
documentation and the release downloads.
</details>

<details><summary><b>Does any of our data leave our network?</b></summary>

No. There is no telemetry. Model calls for building twins go only to the provider you configure, which can be a local model.
</details>

<details><summary><b>Does it slow our agents down?</b></summary>

Barely: the gateway adds a few milliseconds per call, and no model runs on the request path.
</details>

<details><summary><b>Which agents work with it?</b></summary>

Any agent that speaks MCP. HTTP APIs reach agents as MCP tools through their OpenAPI document.
</details>

## This repository

The product website (Astro) and documentation, and the place releases are published. To run the site locally:

```bash
nvm use && pnpm install && pnpm dev   # http://localhost:4321
```

`pnpm build` also builds the docs search index. Demo and beta requests from the site go to Formspree;
`leads/` holds an optional worker that files them as issues in a private repository instead.

---

<div align="center">
<sub>© 2026 Decoy · Self-hosted · In private beta</sub>
</div>
