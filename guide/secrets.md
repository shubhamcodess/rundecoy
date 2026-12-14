---
title: "Console: Secrets"
section: Console
order: 8
summary: Set a credential once, reference it by name everywhere else, and never see its value again.
---

# Console: Secrets

## The list

Name (shown in monospace), when it was last updated, and which upstreams use it, with
**Replace** and **Delete** actions per row.

## Adding a secret

**Add Secret** opens a sheet with a name and a write-only value field; the value is cleared from
the form the moment it is saved and is never shown again afterward. Adding a secret never
overwrites an existing name with the same one — use **Replace** for that.

Wherever a credential is needed elsewhere in the console (for example when connecting an
upstream), you pick from the list of stored secret names, or choose **New Secret…** to add one on
the spot.

## Without a secret store

If no secret store is configured (`secrets.backend = none`), this screen explains that
credentials are plain `SECRET_`-prefixed environment variables you set yourself, and there is
nothing to add or edit here.

## Deleting a secret

Delete asks for confirmation, naming every upstream that will stop working once the secret is
gone.

## Related

- [Security model](security-model.md) — how secret values are encrypted at rest.
- [Secrets and master-key rotation](secrets-and-master-key-rotation.md)
- [Upstreams](upstreams.md)
