---
title: Fault injection
section: Twins
order: 4
summary: Inject timeouts, slow responses, rate limits and malformed bodies into non-production calls.
---

# Fault injection

Fault injection lets you test how an agent handles a misbehaving tool, without a real tool
actually misbehaving.

## Scope

Faults apply only to `live` and `twin` routes, and only on profiles whose environment is marked
**non-production**. A profile with faults configured on a production environment is rejected
outright — faults cannot accidentally reach real production traffic.

## Fault kinds

| Kind | Effect |
|---|---|
| `timeout` | The call never completes. |
| `slow` | The call completes after an added delay (`ms`, up to 60,000). |
| `rate_limited` | The call fails as if rate-limited. |
| `server_error` | The call fails with a server error (`status`, 400–599). |
| `truncated` | The response body is cut short. |
| `malformed` | The response body is structurally invalid. |

## Configuring faults on a route

A `live` or `twin` route rule can carry up to 10 fault entries, each with a `kind`, a `rate`
(0–1, the probability it fires) and, as appropriate, `ms` or `status`. A `fault_seed` makes the
selection reproducible: the same seed picks the same faults for the same sequence of calls within
a session.

## Forcing a fault on one call

Send `x-fault: <kind>` on a single call to force that fault, instead of relying on the
probabilistic rule. This header is refused (400) on a production profile, or when no profile is
named at all — forced faults, like configured ones, only ever apply where faults are allowed.

## Faults apply after policy

Fault injection happens **after** policy and approval checks have already run — a faulted call
still went through the normal authorization path; the fault only affects what comes back. A
faulted call's record carries a finding such as `fault:<kind>` so it's clear in **Calls** that the
result was manufactured, not real.

## Not built yet

The planned fault library also lists unexpected-but-schema-valid values, empty lists, and
pagination edge cases; these are not implemented.

## Related

- [Routing an agent to a twin](routing-to-a-twin.md)
- [Playground](playground.md) — where you can also select a fault for a single hand-run call.
