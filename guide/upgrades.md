---
title: Upgrades
section: Operate
order: 4
summary: How to upgrade a self-hosted Decoy deployment.
---

# Upgrades

## Self-hosted (Docker Compose)

1. Pull or rebuild the new `core` and `ai-worker` images (see [Images](images.md)).
2. Stop the running deployment and bring it up with the new images:
   ```bash
   docker compose up --build -d
   ```
3. Schema migrations run against Postgres automatically as part of the core starting up.

There is currently no documented zero-downtime, multi-replica rolling-upgrade procedure beyond
what Docker Compose itself provides; the Compose setup in this repository is a single-node trial
configuration (two replicas sharing one Postgres, for exercising multi-replica behaviour, not for
production HA). A Helm-based rolling upgrade across replicas is planned alongside the Helm chart
— see [Kubernetes/Helm](kubernetes-helm.md).

## Checking what version is running

```bash
server version
```

prints the running binary's version, with the git commit appended when the build was stamped with
one (`APP_GIT_SHA`) — see [Images](images.md) for how release builds set this.

## Related

- [Images](images.md)
- [Health checks](health-checks.md)
- [CLI reference](cli.md)
