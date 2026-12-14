---
slug: tempo-logico-falhas-parciais
lang: en
title: Logical Time, Idempotency, and Partial Failures
summary: Out-of-order webhooks, intermittent mobile networks, and external APIs break the illusion of a global clock — demanding explicit causality and idempotent state machines.
date: 2026-12-08
axis: software
kind: note
maturity: stable
mocs: [contracts]
tags: [consistency, contracts, verifiability]
projects: [postgres-rls]
note: In integrated systems, duplicate deliveries and variable latency are the norm; idempotency and conditional state transitions replace fragile assumptions about wall-clock order.
linksTo: [esquema-como-contrato, fogo-moderno-interface-contrato, confianca-deterministica-probat]
---

> *"A distributed system is one in which the failure of a computer you didn't even know existed can render your own computer unusable."* — Leslie Lamport

Any product wired to external APIs, payment or messaging webhooks, offline-capable mobile clients, or asynchronous queues is already a distributed system — even if its backend runs inside a single container. The classic bug comes from writing code as though network calls shared the atomicity and ordering of an in-memory function call.

In production, packets duplicate, providers deliver the same webhook three times in ten seconds, a client confirms an action out of order, and edge device clocks drift from the server by minutes.

## The illusion of wall-clock ordering

Sorting business events purely by client-generated `created_at` or server arrival timestamps breaks in two ordinary scenarios:

1. **Clock skew:** two servers or an offline mobile device emit timestamps inconsistent with causal order (*A happened before B*).
2. **Delayed retry delivery:** a creation event arrives after a cancellation event due to exponential backoff in an upstream queue.

This is why **logical time** (Lamport clocks and monotonic per-aggregate version numbers) matters in everyday product engineering. Instead of asking *"whose clock ticked later?"*, the system asks *"does the current persisted state authorize this transition?"*

## Idempotency as an edge contract

Across external integrations — especially those dispatching messages, charges, or irreversible mutations — *at-least-once delivery* is the realistic baseline. Relying on the network for *exactly-once* semantics is brittle; the guarantee must live in the [database schema contract](/ensaios/esquema-como-contrato).

```sql
-- Idempotent external event ingestion + guarded transition
INSERT INTO operational.inbox_events (provider, external_event_id, payload)
VALUES ($1, $2, $3)
ON CONFLICT (provider, external_event_id) DO NOTHING
RETURNING id;
```

Pairing an inbox table keyed by `(provider, external_event_id)` with conditional state transitions (`UPDATE ... WHERE id = $1 AND state = 'PENDING'`) ensures that replaying the same webhook five times produces at most one business side effect.

## Partial failures and the product-level CAP trade-off

The CAP theorem is usually taught for large-scale distributed databases, yet the exact trade-off governs any workflow spanning a local database and a third-party API. When a network partition sits between your service and an external provider:

| Strategy under partition | Priority | Operational risk | When to choose |
| :--- | :--- | :--- | :--- |
| **Strict consistency (fail closed)** | Prevent state divergence | Workflow halts until reconciled | Payments, ledger settlement, critical approvals |
| **Availability via outbox queue** | Never drop user intent | State becomes *eventually consistent* | Notifications, analytics sync, field intake |
| **Untracked ambiguous call** | None | External effect occurs without local record | Never — causes duplicate charges or dispatches |

The fatal pattern is the third row: invoking an external API outside transactional tracking without recording intent first (*transactional outbox*), leaving the system blind if the process crashes between the HTTP response and the database `COMMIT`.

## Conclusion

Reliability in product software does not come from hoping networks behave. It comes from treating partial failure as normal behavior: idempotency keys at ingress, conditional state guards in storage, and explicit queues for work that can safely reconcile later.
