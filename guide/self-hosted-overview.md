---
title: Self-hosted overview
section: Deploy
order: 1
summary: What runs where in a self-hosted Decoy deployment, and what to read next.
---

# Self-hosted overview

A self-hosted Decoy deployment is three pieces, from one codebase:

| Piece | Image/binary | Role |
|---|---|---|
| Core server | `core` image (`Dockerfile`) | The gateway, control-plane API, and the console UI (embedded, served when `APP_UI=true`). The only process that touches the database. |
| AI worker | `ai-worker` image (`workers/ai/Dockerfile`) | Builds twins and runs other model-assisted jobs, pulled from the core over its API. Stateless. |
| Database | Postgres 16 | Required — the only backend new migrations target. |

Nothing else is required to run Decoy self-hosted today. Blob storage beyond the database, a
Vault instance, and Kubernetes are all optional, used only if you choose those specific
configuration options (see [Configuration reference](configuration-reference.md)).

## What's built today vs. planned

| | Status |
|---|---|
| One-command install on one server (HTTPS, core, AI worker, Postgres, daily backups) | Built — see [Docker Compose](docker-compose.md). |
| Core and AI worker images, versioned and health-checked | Built — see [Images](images.md). |
| Licensing (upload a `.lic` file, offline verification, grace period) | Built — see [Licensing and paid features](licensing.md). |
| Helm chart for Kubernetes | **Planned**, not built — see [Kubernetes/Helm](kubernetes-helm.md). |
| Daily database backups and a documented restore | Built — see [Retention, backups and restore](retention-backups-restore.md). |
| Published images and a public install URL | **Planned** — until then, build the images locally. |
| Company login (OIDC) | Built — Settings → Company Login; SAML and roles are planned. |
| Metrics/OpenTelemetry export | **Planned**, not built. |

## Where to go next

1. [Docker Compose](docker-compose.md) — the deployment this repository ships and documents in
   full today.
2. [Configuration reference](configuration-reference.md) — every setting, its environment
   variable, and its default.
3. [Licensing and paid features](licensing.md) — unlocking paid tiers.
4. [Distribution](distribution.md) — how customers receive images and licences.
