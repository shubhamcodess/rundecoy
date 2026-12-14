---
title: Fidelity
section: Twins
order: 5
summary: How a twin's accuracy is measured today, and what it will measure once shadow traffic lands.
---

# Fidelity

## What's measured today

Today's fidelity score comes from the **compile-time replay gate**: when a twin is built, every
recorded call for its upstream is replayed against the candidate twin, and each step is scored as
matched or not. A tool's fidelity is reported as `matched / total` for the steps that called it —
shown as a count, not just a ratio, and shown as **"Not measured"** (never `0`) when no recorded
call exercised that tool at all.

`GET …/twins/{name}/fidelity` returns, per tool, its coverage status, matched count, total count,
and the resulting score.

## Planned: shadow fidelity

The fuller fidelity model described in the product's design — sampling a share of live `read`
calls, sending them to the twin as well, and comparing the two responses field by field — is
**not implemented yet**. That design also calls for:

- A target threshold (default 0.9) below which a score drop or a new kind of mismatch opens a
  review item and queues a recompile.
- Never shadowing `write` tools against a live system directly; instead measuring their fidelity
  indirectly, by checking that the next recorded read after a write matches the twin's resulting
  state.

None of this shadow-sampling, review-item, or indirect-write-fidelity machinery exists in the
product today — only the compile-time replay score described above is built.

## Where fidelity shows up

- **Twins** screen: a fidelity column per twin, and per-tool detail in the inspector.
- `GET /api/v1/tenants/{tenant}/twins/{name}/fidelity` — the underlying data.

## Related

- [How twins work](how-twins-work.md)
- [Building a twin](building-a-twin.md)
