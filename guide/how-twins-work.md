---
title: How twins work
section: Twins
order: 1
summary: What a twin contains, how it is compiled and validated, and how it answers calls deterministically.
---

# How twins work

A twin is a deterministic, compiled simulation of one upstream's tools. It contains:

- **A state schema** — entities, keys, fields and relations.
- **Seed state** — starting data.
- **Transitions** — per-tool rules (in Decoy's own DSL) describing preconditions, reads, writes,
  response shape and declared error cases.
- **A coverage map** — which tools, argument shapes and error branches are backed by recorded
  evidence, by spec alone, or not at all.
- **A fidelity score per tool** — see [Fidelity](fidelity.md).

## Proposed by a model, decided by deterministic gates

Building a twin uses a model (in the AI worker) to *propose* a state schema and transitions from
an upstream's schema and its recorded traffic. The proposal is never trusted on its own. Before
anything is stored or served:

1. **Deterministic gates** check the proposal: every field reference resolves, types are
   compatible, and — critically — **every recorded call for that upstream is replayed against the
   candidate twin**, and the twin's response must match the recorded one (allowing for things like
   IDs and timestamps that are expected to vary and are normalized).
2. Only a twin that passes this replay gate is published. A tool that doesn't get a
   gate-passing proposal is left out of the twin, not guessed at — it becomes **uncovered**, with
   the reason recorded, and stays visible in the console rather than being hidden.

This is why a twin is never "an LLM pretending to be the API": nothing in a published twin's
behaviour is unverified against real recorded traffic for that tool.

## Serving calls

Once published, a twin is served by the core server's own twin runtime (one DSL interpreter, in
Rust) — **not** by calling a model per request. Each run (an agent session, or a replay) gets its
own isolated copy of the twin's state, so runs never share mutable state with each other.

Twins are seeded for determinism: IDs come from a seeded generator and the clock is a per-run
virtual clock rather than the wall clock, so the same seed plus the same sequence of calls always
produces the same responses.

## Uncovered calls

If an agent makes a call the twin doesn't cover — a tool, or an argument shape, that wasn't backed
by evidence at compile time — the twin returns the tool's declared error shape with an
`uncovered` marker, rather than inventing a plausible-looking answer. Depending on the agent's
route configuration, an uncovered call on a tool-level `twin` route can instead fall through to
the live upstream (**On Uncovered: Live** — see [Routing an agent to a twin](routing-to-a-twin.md)).

## Twins from a spec alone

A twin can also be built from just an upstream's schema, with no recorded traffic yet. It is
marked `coverage: spec-only`, and its fidelity is `unmeasured` until real traffic (or shadow
sampling) gives something to compare against.

## Related

- [Building a twin](building-a-twin.md)
- [Fidelity](fidelity.md)
- [Fault injection](fault-injection.md)
