---
title: Configuration reference
section: Deploy
order: 4
summary: Every server setting, its environment variable, and its default, from apps/server/src/settings.rs.
---

# Configuration reference

Settings load in this order: built-in defaults, then an optional TOML file, then environment
variables. Every environment variable uses the prefix `APP_`, and nested settings use a double
underscore (`__`) — for example `APP_AUTH__MODE`.

## Top-level settings

| Setting | Env var | Default | Meaning |
|---|---|---|---|
| `bind` | `APP_BIND` | `127.0.0.1:7410` | Address the API listens on. |
| `database_url` | `APP_DATABASE_URL` | `postgres://app:app@127.0.0.1:5432/app` | `postgres://...` (the only backend that gets new migrations) or `sqlite:...` (frozen, being removed). |
| `database_max_connections` | `APP_DATABASE_MAX_CONNECTIONS` | `32` | Maximum pooled database connections. Must be positive. |
| `deployment` | `APP_DEPLOYMENT` | `desktop` | `desktop` or `server`. Desktop deployments may only bind loopback. |
| `licence_file` | `APP_LICENCE_FILE` | unset | Path to a licence file read at startup when no licence is installed through the API. Unset means the free tier. |
| `licence_public_key` | `APP_LICENCE_PUBLIC_KEY` | unset | Development builds only: overrides the built-in key that verifies licences. Refused in release builds. |
| `gateway_allowed_hosts` | `APP_GATEWAY_ALLOWED_HOSTS` | `["localhost", "127.0.0.1", "::1"]` | Host names the MCP endpoint answers to (a DNS-rebinding guard). Add your public host name on server deployments. |
| `gateway_search_above` | `APP_GATEWAY_SEARCH_ABOVE` | `40` | Catalogs with more tools than this are offered to agents as `tool_search`/`execute_tool` meta-tools instead of the full list. |
| `public_url` | `APP_PUBLIC_URL` | unset (defaults to `http://<bind>`) | Base URL people and agents use to reach this server: used in setup snippets and to build the company sign-in redirect URL (`<public_url>/auth/sso/callback`). Set it to the exact HTTPS address people open. |
| `ollama_url` | `APP_OLLAMA_URL` | `http://127.0.0.1:11434` | Ollama's base URL, listed in the console's model pickers. Empty turns the listing off. |
| `approval_hold_secs` | `APP_APPROVAL_HOLD_SECS` | `60` | How long a call needing approval is held before failing closed. |
| `approval_ttl_secs` | `APP_APPROVAL_TTL_SECS` | `3600` | How long a decided approval remains valid and reusable for the same call. |
| `call_retention_days` | `APP_CALL_RETENTION_DAYS` | `30` | Days recorded calls are kept; `0` keeps them forever. |
| `event_bus` | `APP_EVENT_BUS` | `auto` | `auto` (Postgres when the database is Postgres, else in-process), `memory` (single node only), or `postgres` (needs a Postgres `database_url`). |
| `flag_reload_secs` | `APP_FLAG_RELOAD_SECS` | `30` | How often feature-flag rules reload from the store, as a fallback for a missed event. Must be positive. |
| `request_timeout_ms` | `APP_REQUEST_TIMEOUT_MS` | `10000` | Per-request timeout, in milliseconds. Must be positive. |
| `ui` | `APP_UI` | `false` | Serve the embedded console UI at `/`. |
| `log_format` | `APP_LOG_FORMAT` | `pretty` | `pretty` or `json`. |

## `auth.*` — authentication

| Setting | Env var | Default | Meaning |
|---|---|---|---|
| `auth.mode` | `APP_AUTH__MODE` | `none` | `none` (allowed only on a loopback bind) or `token` (a single operator bearer token). |
| `auth.operator_token` | `APP_AUTH__OPERATOR_TOKEN` | unset | The operator token for `token` mode; must be at least 32 characters. Never logged. |

A server deployment binding beyond loopback **refuses to start** unless `auth.mode = token` with
a valid operator token — see [Security model](security-model.md).

## `secrets.*` — the secret store

| Setting | Env var | Default | Meaning |
|---|---|---|---|
| `secrets.backend` | `APP_SECRETS__BACKEND` | `auto` | `auto` (keychain on desktop, else none), `vault`, `kubernetes`, `encrypted`, or `none`. |
| `secrets.master_key_file` | `APP_SECRETS__MASTER_KEY_FILE` | unset | File holding the encrypted store's master key (32 bytes, base64). Preferred over `master_key`. |
| `secrets.master_key` | `APP_SECRETS__MASTER_KEY` | unset | The master key value directly, when no file is given. |
| `secrets.vault_address` | `APP_SECRETS__VAULT_ADDRESS` | unset | Vault's URL; required (`http://` or `https://`) for `backend = vault`. |
| `secrets.vault_mount` | `APP_SECRETS__VAULT_MOUNT` | `secret` | KV v2 mount. |
| `secrets.vault_prefix` | `APP_SECRETS__VAULT_PREFIX` | `app` | Path prefix under the mount. |
| `secrets.vault_token_file` | `APP_SECRETS__VAULT_TOKEN_FILE` | unset | File holding the Vault token; falls back to the `VAULT_TOKEN` environment variable. |
| `secrets.kubernetes_secret` | `APP_SECRETS__KUBERNETES_SECRET` | `app-secrets` | The Kubernetes `Secret` object name for `backend = kubernetes`; it must already exist. |

`backend = encrypted` needs both a master key (file or value) **and** a Postgres `database_url`.
`backend = vault` needs an `http(s)` `vault_address`.

## `containers.*` — containers for stdio upstreams

| Setting | Env var | Default | Meaning |
|---|---|---|---|
| `containers.docker_socket` | `APP_CONTAINERS__DOCKER_SOCKET` | unset | The Docker daemon's Unix socket. Unset disables running stdio upstreams in containers; use a dedicated or rootless daemon if you set this. |
| `containers.node_image` | `APP_CONTAINERS__NODE_IMAGE` | `node:22-slim` | Image for a stdio upstream declaring `runtime: node`. |
| `containers.python_image` | `APP_CONTAINERS__PYTHON_IMAGE` | `ghcr.io/astral-sh/uv:python3.12-bookworm-slim` | Image for `runtime: python`. |
| `containers.allowed_images` | `APP_CONTAINERS__ALLOWED_IMAGES` | `[]` | Other images an upstream may name explicitly. |
| `containers.oci_runtime` | `APP_CONTAINERS__OCI_RUNTIME` | unset | An OCI runtime such as `runsc` (gVisor); the daemon's default when unset. |
| `containers.network` | `APP_CONTAINERS__NETWORK` | `app-egress` | The network containers join; must already exist and must not be `host`, `bridge`, or empty. |
| `containers.idle_secs` | `APP_CONTAINERS__IDLE_SECS` | `900` | Seconds an unused container is kept before removal. Must be positive. |
| `containers.instance` | `APP_CONTAINERS__INSTANCE` | unset (`HOSTNAME`, else the process ID) | Names this instance's containers so a restart can clean up its own leftovers. |

Containers run read-only root filesystem, a temporary `/tmp`, user 65534, no extra capabilities,
no mounts, and are capped at 512 MB memory, 1 CPU and 128 processes. Without a configured Docker
socket, stdio upstreams refuse to start at all on a server deployment.

## Loading a settings file

Any of the above may also be set in a TOML file passed at startup, using the same nested
structure (for example a `[secrets]` table with a `backend` key); environment variables always
take precedence over the file.

## Related

- [Security model](security-model.md)
- [Secrets and master-key rotation](secrets-and-master-key-rotation.md)
- [Docker Compose](docker-compose.md)
