---
slug: esquema-como-contrato
lang: en
title: The Schema as Institutional Contract
summary: Before there is an ETL bug or a slow query, every database encodes unresolved operational disputes inside overly permissive tables.
date: 2026-12-06
axis: data
kind: note
maturity: stable
mocs: [contracts]
tags: [contracts, consistency, verifiability]
projects: [erp-migration, postgres-rls]
note: Any table without explicit constraints delegates integrity to human memory — and real systems fail exactly where exceptions become routine.
linksTo: [tempo-logico-falhas-parciais, fogo-moderno-interface-contrato, ontologias-grafos-significado]
---

When people think about data migrations or analytical pipelines, they often picture mechanical translation: read from a source, cast types, and write into a target table. In practice, that is the final step — and rarely the hardest one.

In real databases accumulated over years, the schema records the political history of the operation. Optional fields turned mandatory by habit, codes reused for accounting exceptions, canceled invoices modeled as reversals in one unit and soft deletes in another. Before there is an ETL problem, there is a meaning problem.

## The myth of the neutral table

No table is neutral. Every column decides what the organization agrees to distinguish and what it prefers to blur.

While migrating over a hundred legacy clinical and fiscal SQL Server databases, the pattern repeated with clinical regularity: the legacy system accepted nearly any state combination so front-desk intake would never stall, and the cost of that flexibility surfaced years later during financial reconciliation. When a migration simply copies rows without making cleansing rules explicit, it imports the old conflict straight into the new architecture.

The reliable path is turning the T-SQL and reconciliation stage into a deterministic contract that fails closed before cutover:

```sql
-- Pre-cutover invariant: no settled invoice may exist
-- without matching payment backing or with balance drift.
WITH ledger_check AS (
  SELECT
    i.invoice_id,
    i.net_amount,
    COALESCE(SUM(p.paid_amount), 0) AS total_paid
  FROM legacy.invoices AS i
  LEFT JOIN legacy.payments AS p
    ON p.invoice_id = i.invoice_id
   AND p.voided_at IS NULL
  WHERE i.status = 'SETTLED'
  GROUP BY i.invoice_id, i.net_amount
)
SELECT invoice_id, net_amount, total_paid
FROM ledger_check
WHERE ABS(net_amount - total_paid) > 0.01;
```

If this query returns even one row, the pipeline halts before writing to target. Silence ceases to be an option.

## Triaging code, rules, and human judgment

Not every inconsistency can be repaired by script. Applying an automatic heuristic over an ambiguous accounting record does not clean the database — it manufactures a new error disguised as cleanliness. Every cleansing pipeline must classify anomalies into three queues:

| Anomaly class | Concrete example | Contractual handling |
| :--- | :--- | :--- |
| **Blocking error** | Balance mismatch, orphan foreign key on fiscal document, unresolvable duplicate | Fail closed pre-cutover; requires fix or explicit sign-off |
| **Deterministic normalization** | Heterogeneous formats, legacy codes with 1:1 mapping | Explicit mapping table preserving data lineage |
| **Domain ambiguity** | Same tax ID with two incompatible histories or partial reversal without reason | Human resolution queue ahead of final load |

## Validation at the source vs. makeup at the destination

The same principle holds for field data collection and cloud analytical pipelines. When incomplete or contradictory records reach a warehouse or operational dashboard, teams often patch the visualization layer so the numbers "close" in time for a meeting.

That shortcut erodes trust quietly. Every ad-hoc filter in a report creates two truths: the raw data that entered and the cosmetic number presented upward.

Resolving inconsistencies at the boundary — with clear collection protocols, idempotent DAGs, and loud failures when an invariant breaks — incurs immediate friction, but preserves data lineage: knowing precisely where each displayed figure came from and which rule transformed it.

## Isolation cannot rely on developer discipline

In modern multi-tenant PostgreSQL systems, the same lesson reappears at the boundary between customers. Hoping every engineer remembers to append `WHERE tenant_id = $1` to every new query is not architecture — it is optimism.

```sql
ALTER TABLE operational.records ENABLE ROW LEVEL SECURITY;
ALTER TABLE operational.records FORCE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON operational.records
  USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
```

With `FORCE ROW LEVEL SECURITY`, the rule moves from application-layer intention into the database engine contract. Combined with append-only audit triggers and selective PII encryption, the schema stops being a passive bucket and begins enforcing system guarantees.

## Conclusion

Good data engineers do not merely write fast queries. They uncover where operational reality is contradictory, negotiate a single definition, and encode that definition into constraints the system refuses to violate silently.
