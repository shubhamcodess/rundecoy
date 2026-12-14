---
title: Secrets and master-key rotation
section: Operate
order: 3
summary: Rotate the encrypted secret store's master key without downtime, using the server CLI.
---

# Secrets and master-key rotation

## Why rotate

With the `encrypted` secrets backend, every stored secret value is wrapped by a master key kept
outside the database (a file named by `secrets.master_key_file`, or a base64 value in
`secrets.master_key`). Rotating that key re-wraps every secret's data key under a new master key,
without needing to know or touch the secret values themselves.

## Rotating with Docker Compose

```bash
openssl rand -base64 32 > master.new.key
docker compose run --rm -v ./master.new.key:/run/new.key:ro core-a \
  secrets rotate-master --new-key-file /run/new.key
mv master.new.key master.key && docker compose up -d --force-recreate
```

`OPERATOR_TOKEN` must still be set in the environment for this command, the same as for normal
`docker compose up`. The core runs as a non-root user inside the container, so the key files must
be readable by it.

## Rotating a bare server binary

```bash
server secrets rotate-master --new-key-file <path-to-new-key>
```

This is the full set of arguments the server binary accepts for this command — the subcommand
itself reads the *current* master key from the server's normal settings
(`secrets.master_key_file`/`secrets.master_key`) and re-wraps every tenant's data keys to the key
at `--new-key-file`.

## After rotating

Replace the old key file with the new one and **restart every replica** so each one picks up the
new master key. Until every replica restarts with the new key, replicas still running on the old
key cannot read the re-wrapped secrets.

## Back up the master key

Keep a backup of the current master key file separate from the database at all times. Losing the
master key with no backup makes every stored secret permanently unreadable — there is no recovery
path other than re-entering every credential by hand.

## Related

- [Console: Secrets](secrets.md)
- [Security model](security-model.md)
- [CLI reference](cli.md)
