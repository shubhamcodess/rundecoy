---
title: Modules, feature flags and licensing
section: Concepts
order: 3
summary: How a feature gets enabled — deployment, licence tier, workspace flag, rollout, dependencies — and what the grace period means.
---

# Modules, feature flags and licensing

Decoy is a small always-on core (identity and tenancy, storage, policy engine, module registry,
flag and licence service, the control-plane API and the UI shell) plus **modules** — self-
contained features that talk to the rest of the system only through the event bus, the policy
engine and declared interfaces.

## Enablement order

A module (or part of one) is enabled only when every one of these is true, checked on the server
— never only in the UI:

1. **Deployment allows it** — some capabilities are desktop-only or server-only.
2. **Licence tier includes it** — see the tier table in
   [Licensing and paid features](licensing.md).
3. **Workspace flag is on** — a per-workspace feature flag.
4. **Rollout matches** — a flag can be scoped to specific agents, profiles or a percentage
   rollout.
5. **Dependencies are enabled** — a module that depends on another module only runs if that
   module is enabled too.

`GET /api/v1/capabilities` reports, in dependency order, every registered module and whether it is
enabled (and why not, when it isn't). The console reads this endpoint and renders only what it
allows; hiding something in the UI is never the actual control.

## A disabled module

A disabled module registers no routes, tools, jobs or screens. Its data is not deleted — it
reappears when the module is re-enabled.

## Feature flags

Flags are changed through the console (**Settings → Feature Flags**) or the API
(`GET`/`PUT`/`DELETE …/tenants/{tenant}/flags`), are applied to every running replica without a
restart, and (per the product's architecture rules) take effect through the same kind of atomic
pointer swap used for routing and policy changes — no server restart, no dropped sessions.

## Licence tiers

See [Licensing and paid features](licensing.md) for the full tier table and the exact upload and
verification flow. In short:

- Every install ships every feature in the binary; the licence only turns tiers on.
- A licence verifies **offline** (a key built into the server), so air-gapped installs work.
- After a licence expires, paid features stay on for a **14-day grace period**; after that the
  install falls back to the free tier. Expiry never deletes data and never stops live traffic.

## Planned

- Third-party plug-in modules (sandboxed, with declared permissions) are planned for later; the
  modules that exist today are compiled into the server binary.
