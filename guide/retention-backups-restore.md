---
title: Retention, backups and restore
section: Operate
order: 2
summary: How long calls are kept, the daily backups, and how to restore.
---

# Retention, backups and restore

## Retention

`call_retention_days` controls how long recorded calls are kept (default 30 days; `0` keeps them
forever). The core deletes older calls on a schedule. With the one-command install, set
`RETENTION_DAYS` in the install folder's `.env` and run the installer again. See
[Configuration reference](configuration-reference.md).

## Backups

The one-command install ([Docker Compose](docker-compose.md)) runs a `backup` service: it writes a
`pg_dump` of the database to `<install folder>/backups/` when it starts and every 24 hours after,
keeping the newest seven.

Take a backup now:

```bash
cd <install folder>
docker compose exec -T backup pg_dump -h postgres -U postgres -Fc core > backups/core-now.dump
```

**Also back up `.env` and `master.key`** from the install folder, separately from the database
dumps. Without `master.key` every stored secret is unreadable, even with a perfect database
backup. See [Secrets and master-key rotation](secrets-and-master-key-rotation.md).

## Restore

1. Stop the core and the worker: `docker compose stop core worker`.
2. Replace the database with the dump:

   ```bash
   docker compose exec -T postgres dropdb -U postgres core
   docker compose exec -T postgres createdb -U postgres -O app core
   docker compose exec -T postgres pg_restore -U postgres -d core --no-owner --role=app < backups/<file>.dump
   ```
3. Start again: `docker compose up -d`.

Restore onto the same `master.key` the backup was made with. `deploy/smoke.sh` checks
backup and restore end to end on every change to the deployment files.

## Related

- [Configuration reference](configuration-reference.md)
- [Secrets and master-key rotation](secrets-and-master-key-rotation.md)
