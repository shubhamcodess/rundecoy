---
title: Kubernetes/Helm
section: Deploy
order: 7
summary: Planned — a Helm chart for Kubernetes deployments is not built yet; Docker Compose is what ships today.
---

# Kubernetes/Helm

> **Planned.** No Helm chart exists in this repository today. This page describes the intended
> direction so you know what to expect; do not treat anything below as available now.

The eventual Helm chart is intended to provide:

- Deployments for the core server and the AI worker, with the sandbox using a hardened runtime
  class (for example gVisor) where available.
- Postgres as an external, recommended dependency rather than something the chart manages itself.
- S3-compatible object storage for blobs.
- Secrets via Vault or native Kubernetes secrets (both already supported as `secrets.backend`
  values at the application-settings level — see [Configuration reference](configuration-reference.md)
  — the chart itself is what's missing).
- An optional bundled Ollama for local model inference.
- Ingress with TLS, `NetworkPolicy` resources, and a restricted `PodSecurity` profile.
- Rolling upgrades across replicas without dropping agent sessions.

## What to use instead, today

[Docker Compose](docker-compose.md) is the deployment this repository actually ships and
documents. If you need to run Decoy inside Kubernetes before the Helm chart exists, you would need
to translate the Compose services and environment variables (see
[Configuration reference](configuration-reference.md)) into your own manifests — this is not a
documented or supported path today.

## Related

- [Self-hosted overview](self-hosted-overview.md)
- [Docker Compose](docker-compose.md)
- [Configuration reference](configuration-reference.md)
