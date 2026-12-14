---
title: Security model
section: Concepts
order: 2
summary: Tokens, secrets encryption, redaction, effect classes as untrusted hints, approvals that fail closed, and no telemetry.
---

# Security model

## Agent identity

Agents authenticate to the gateway with a bearer token issued by Decoy (`Authorization: Bearer
<token>`). Tokens are shown once, at creation or rotation, and stored hashed — Decoy itself cannot
show you a token again after that first display.

People sign in to the console with an **operator token** (self-hosted, token auth mode) rather
than individual accounts. See [Console → Settings](settings.md) and
[Configuration reference](configuration-reference.md) for `auth.mode` and
`auth.operator_token`.

## Secrets

- Upstream credentials (API keys, bearer tokens, OAuth client credentials) are stored as named
  secrets and referenced by name from upstream configuration. The agent calling a tool never sees
  the credential — the core injects it when forwarding the call.
- With the `encrypted` secrets backend, secret values are stored in Postgres AES-256-GCM-encrypted
  under per-tenant data keys, which are themselves wrapped by a master key held **outside** the
  database (a file you provide, `secrets.master_key_file`). Losing the master key loses every
  stored secret — back it up separately from the database.
- Other backends: `vault` (HashiCorp Vault, KV v2) and `kubernetes` (a single `Secret` object in
  the pod's namespace). `none` disables the console's secret store entirely; credentials are then
  plain environment variables you set yourself.
- See [Secrets and master-key rotation](secrets-and-master-key-rotation.md) for rotating the
  master key without downtime.

## Redaction

Recorded calls are redacted before they are stored: authorization headers, upstream credentials
and configured secret patterns are replaced, keeping the redacted span's type and length so you
can still see the shape of the data. Credentials are forwarded to upstreams but never persisted.

## Effect classes are untrusted hints

Every tool has an effect class — `read`, `write` or `destructive` — used to decide whether a call
needs approval. Effect classes come from (in order of trust): an explicit policy override, the
HTTP method for OpenAPI-derived tools (`GET`/`HEAD` → read, `POST`/`PUT`/`PATCH` → write, `DELETE`
→ destructive), and MCP annotations (`readOnlyHint`, `destructiveHint`) as the weakest signal,
because an upstream can declare anything it wants in its own annotations. **An unknown effect
class always defaults to `write`**, never to `read`. In the worked example in
[Example: release readiness](example-release-readiness.md), a SQLite MCP server that declares no
annotations at all has every one of its tools — including its read queries — classed as `write`
for exactly this reason.

## Approvals fail closed

A call whose effect class requires approval is held, not denied outright, so a person can approve
it. But if nobody decides in time, **the hold expires and the call fails** rather than silently
proceeding. An approval, once granted, is bound to the exact call (the tool plus a hash of its
arguments) and can be used once — so an agent's retry of the same already-approved call succeeds
without asking again, but a different call needs its own approval. See
[Approvals and approval channels](approvals-and-channels.md).

## No telemetry

Decoy makes network calls only to the upstreams you register, the model providers you configure,
and your identity provider (planned). Nothing is sent to Decoy's maintainers or any third party by
default.

## Transport and binding

- Desktop builds bind loopback only.
- Self-hosted deployments refuse to bind beyond loopback unless authentication is configured
  (`auth.mode = token`, with an operator token of at least 32 characters). This is enforced at
  startup — the server will not start otherwise.
- TLS to upstreams uses `rustls` with the `ring` crypto provider only.

## Planned

- People can sign in with the company's identity provider (OIDC); see [Company sign-in (SSO)](company-sign-in.md). The client secret is encrypted with the master key. SAML and per-person roles are planned: everyone who signs in has full access.
- Audit export to a SIEM is planned.
