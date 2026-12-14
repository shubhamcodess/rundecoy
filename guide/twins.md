---
title: "Console: Twins"
section: Console
order: 6
summary: See how faithful each twin is, what it can't model yet, and rebuild it.
---

# Console: Twins

## The list

Twin name (with the twin glyph — a dashed outline, the product's one brand hue), version, a
coverage meter, fidelity, and when it was last built.

## The twin inspector

- Per-tool status: **covered** (backed by recorded evidence and replayed successfully) or
  **uncovered** (with the reason) — uncovered tools are always listed, never hidden by a default
  filter.
- The twin's versions.
- **Rebuild**, which shows live job progress (queued/running/done/failed) rather than a fake
  progress bar.

## Building and rebuilding

A twin is built from an upstream's approved tools plus a filtered set of recorded calls (see
[Calls → Build Twin From These Calls](calls.md) and [Building a twin](building-a-twin.md)).
Rebuilding re-runs the same compile pipeline against the upstream's current recorded traffic.

## Related

- [How twins work](how-twins-work.md)
- [Building a twin](building-a-twin.md)
- [Fidelity](fidelity.md)
- [Routing an agent to a twin](routing-to-a-twin.md)

## When a build fails

A failed build shows **Last build failed** with an ⓘ. Hover it for the reason, the questions the compiler could not answer, and what to try. The most common fix is **Rebuild From** a shorter time (1H, 24H or 7D): calls recorded before a change to the tool, or to Decoy, can disagree with newer ones. Letting the agent make more varied calls first also helps. Answering review questions in the console is planned.

The line at the top of **Twins** shows the build queue and what the model server is running. A build queued for more than two minutes means no AI worker is running; the standard install always runs one.

## Deleting a twin

Open the twin and choose **Delete Twin**: every version is removed, along with its finished builds. A first build that failed opens to its reason, with **Try Again** and **Delete**. Profiles that route to a deleted twin fall back as their rules say (live or an error). A twin cannot be deleted while a build of it is queued or running.
