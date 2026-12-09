---
slug: esquema-como-contrato
lang: en
title: The Schema as Contract in Migrations and Field Data
summary: Migrating over a hundred legacy databases shows that data inconsistency is rarely a syntax bug: it is institutional ambiguity left unenforced in the schema.
date: 2026-12-06
axis: data
projects: [postgres-rls, probat]
note: Any table without explicit constraints delegates integrity to human memory — and real systems fail exactly where exceptions become routine.
tags: [sql, migration, data, rls, modeling]
linksTo: [fogo-moderno-interface-contrato, confianca-deterministica-probat]
---

When people think about data migrations or analytical pipelines, they often picture mechanical translation: read from a source, cast types, and write into a target table. In practice, that is the final step — and rarely the hardest one.

In databases accumulated over years of operation, the schema records the organizational history of compromises. Optional columns turned mandatory by habit, codes reused for accounting exceptions, canceled invoices stored as reversals in one branch and soft-deletes in another. Before there is an ETL problem, there is a meaning problem.

## The myth of the neutral table

No table is neutral. Every column decides what an organization chooses to distinguish and what it allows to blur.

While migrating over a hundred legacy clinical and fiscal SQL Server databases to the cloud, the same pattern repeated reliably: the legacy system accepted almost any combination of state to avoid blocking front-desk operations, and the cost surfaced years later during financial reconciliation. Copying rows without explicit cleansing rules simply exports old ambiguity into new infrastructure.

The reliable way through is turning T-SQL staging and reconciliation into an explicit pre-cutover contract:

- **Blocking errors:** balance mismatches, orphan fiscal keys, or duplicates with no deterministic tie-breaker.
- **Deterministic normalization:** formats, inherited enums, and equivalent states mapped through explicit lookup tables.
- **Human sign-off:** ambiguous records where only domain operators can confirm which fact stands.

## Source validation vs. cosmetic cleanup

The same rule governs field data collection and cloud analytics pipelines. When incomplete or contradictory records reach BigQuery or an operational dashboard, BI teams are tempted to patch around them inside the reporting layer so the chart looks clean.

That shortcut quietly erodes trust. Every ad-hoc dashboard filter creates two competing truths: the raw record ingested and the smoothed number presented.

Fixing quality at the boundary — with clear collection protocols, deterministic Airflow DAGs, and loud failures when invariants break — trades short-term convenience for the hardest asset in analytics: knowing the exact lineage of every metric on screen.

## Isolation cannot rely on memory

In multi-tenant PostgreSQL architectures, the exact same lesson shows up in security. Hoping every engineer remembers `WHERE tenant_id = $1` on every future query is not architecture; it is optimism.

Enforcing `FORCE ROW LEVEL SECURITY` inside the database moves the boundary from application discipline to schema contract. Even when application code omits a filter, the database refuses to cross tenant lines. Paired with append-only audit triggers and selective PII encryption, the schema stops being passive storage and enforces the system's promises.

## Conclusion

Strong data engineering is not only fast queries. It is finding where operational reality contradicts itself, settling on one explicit definition, and encoding that boundary where the system cannot silently break it.
