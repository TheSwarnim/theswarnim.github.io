---
title: "Cutting observability cost without losing the signal"
description: "Lessons from migrating a high-cardinality metrics stack — what actually moved the bill, and what we refused to trade away."
date: 2026-07-10
updated: 2026-07-10
tags: [observability, sre, kubernetes]
hero: /blog/heroes/inference.svg
author: Swarnim Pratap Singh
draft: false
---

At fintech scale, metrics platforms quietly become one of the most expensive parts of the stack. The bill grows with cardinality, not with "how many dashboards look busy."

This is a short write-up of what mattered when we moved a high-scale metrics platform toward VictoriaMetrics — without giving up the alerts and SLOs people actually relied on.

## Start with who consumes the data

Before any storage swap, map the real consumers: on-call pages, SLO burn alerts, capacity planning, and a few product dashboards that leadership trusts. Everything else is negotiable.

If a series has no owner and no pager, it is a candidate for deletion — not migration.

## Cardinality is the cost lever

Storage engines differ, but high-cardinality labels are what explode series count. Audit label keys that encode user IDs, request paths, or other unbounded values. Cap or drop them at scrape time, then measure again.

A cheaper engine on the same unbounded labels only delays the next invoice.

## Migrate for coverage, then for cost

The sequence that worked:

1. Dual-write or shadow long enough to compare alert parity.
2. Prove Paging and SLO burn rates match on the new stack.
3. Cut the old path only after on-call has lived on the new one.

Cost wins stick when reliability does not regress on week one.

## Treat alerts as product

Natural-language alert helpers and reusable PromQL templates helped teams write fewer bad alerts — which is also a cost and noise win. Cheaper metrics with noisier pages is not a win.

## What I would do again

- Delete unused series before optimizing storage.
- Put a clear owner on every critical alert.
- Measure before/after on **alert fidelity**, not only on bill size.

If you are staring at a similar migration, optimize for the pager first. The invoice follows.
