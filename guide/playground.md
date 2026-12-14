---
title: "Console: Playground"
section: Console
order: 7
summary: Run one tool call by hand — live, on a twin, or both — and compare the results.
---

# Console: Playground

Playground runs a single tool call directly from the console, without going through an agent.

## Using it

1. Pick an upstream, then one of its approved tools.
2. Edit the call's JSON arguments.
3. Choose **Run On Live**, **Twin**, or **Both**.
4. For a twin run (non-production environments only), you can also set the fault to inject.

The response pane shows the result; running **Both** shows live and twin results side by side and
highlights the paths where they differ (fields tied to the twin's virtual clock are not yet
excluded from the diff, so expect those to show up as differences).

## Confirmation on live writes

A live call whose tool is `write`, `destructive`, or has an unknown effect class (which is treated
as `write` — see [Security model](security-model.md)) asks you to confirm before running, and
tells you that it will be recorded like any other call.

## Related

- [Playground runs](http-api.md) are themselves recorded as calls by a reserved agent named
  `playground` — look for them in [Calls](calls.md).
- [Twins](twins.md)
- [Fault injection](fault-injection.md)
