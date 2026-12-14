---
slug: product-debt-entropia
lang: en
title: Product Debt and Entropy in Living Systems
summary: Technical debt slows down code changes; product debt — low-value features imposing continuous toil on engineering and users — corrodes the entire system.
date: 2026-12-10
axis: software
kind: anatomy
maturity: stable
mocs: [governance]
tags: [entropy, contracts]
projects: []
note: Dead code is cheap to delete; the expensive part is live code for a low-value feature that still demands schema migrations, permissions, support, and team attention.
linksTo: [esquema-como-contrato, tempo-logico-falhas-parciais, codigo-juridico-governanca-comuns]
---

Nearly every engineering team understands *technical debt*: code shortcuts, missing tests, or tight coupling that charge compound interest on future work. Yet a quieter, more destructive liability rarely shows up in static analysis tools: **product debt**.

*Product debt* is the accumulation of features, parallel workflows, and legacy commercial exceptions that deliver marginal or negative value to customers while imposing permanent operational toil on engineering, schemas, and support.

## Why product debt costs more than ugly code

Messy code inside an isolated module has a bounded blast radius. An unnecessary feature kept alive inside a product radiates complexity across every layer:

- **Schema entropy:** nullable columns, boolean escape hatches (`is_legacy_mode`, `skip_validation_for_vip`), and special-case states that weaken relational invariants.
- **Multiplied security and test surface:** every permission rule, migration, and deployment must preserve compatibility with screens almost nobody opens.
- **Cognitive drag for users and engineers:** new teammates and new customers spend energy decoding historical exceptions that no longer match the core domain.

Large "technical refactoring" initiatives frequently reveal that the bottleneck was never the language or framework — the team was quietly maintaining five zombie products inside one repository.

## Diagnosis: clinical signs in production

Unlike technical debt, product debt hides behind *"just in case a customer still uses it."* In practice, pairing live telemetry with maintenance cost surfaces it quickly:

| Quadrant | Usage / Revenue | Maintenance Cost | Action |
| :--- | :--- | :--- | :--- |
| **Core engine** | High | High or medium | Invest, simplify flows, guard with tests |
| **Clean leverage** | High | Low | Keep untouched; avoid accidental complexity |
| **Tolerated edge** | Low | Low | Isolate behind clean seam; review periodically |
| **Pure product debt** | Low / zero | High (touches schema, auth, queues) | **Sunsetting with explicit deprecation protocol** |

Sentences like *"that report has been broken for eight months and nobody filed a ticket"* or *"we can't drop that workflow because of one 2022 account"* are classic symptoms of unpaid product debt.

## A safe pruning protocol in production

Paying down product debt requires organizational clarity more than clever code, because it means retiring old promises transparently. At the engineering layer, safe removal follows four deterministic steps:

1. **Telemetry before debate:** measure actual usage per route, endpoint, and table over 30–90 days before negotiating with stakeholders. Production logs beat roadmap nostalgia.
2. **Explicit freeze and exit path:** block new configurations on the deprecated path and provide a deterministic export or migration script into the primary workflow.
3. **Read-only tombstone before `DROP`:** disable writes first while preserving historical reads for a bounded window; drop tables and columns only after verifying zero critical dependencies remain.
4. **Cascading simplification:** use removal as an opportunity to delete orphaned feature flags, tighten access policies, and restore `NOT NULL` or `CHECK` constraints relaxed for the old exception.

## Conclusion

Keeping a software system healthy is not just about shipping features fast. It is about defending the clarity of the domain model against the entropic buildup of exceptions that outlived their purpose. Every well-executed product deletion returns real engineering capacity to what matters.
