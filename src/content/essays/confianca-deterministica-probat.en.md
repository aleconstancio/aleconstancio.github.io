---
slug: confianca-deterministica-probat
lang: en
title: Deterministic Boundaries for Probabilistic Systems
summary: In regulated and autonomous workflows, trust is not a property of the model; it requires separating deliberation from commit, anti-TOCTOU binding, and verifiable privacy.
date: 2026-12-02
axis: ai
kind: note
maturity: stable
mocs: [ethics]
tags: [verifiability, human-agency, privacy]
projects: [probat]
note: Human sign-off in AI workflows must bind exact content, arguments, and evidence via canonical hashing (anti-TOCTOU) while supporting erasure without breaking auditability.
linksTo: [homem-como-computador-etica-ia, orcamento-atencao-agentes, tempo-logico-falhas-parciais]
---

Most discussions about agents in production start from the wrong question: *"is the model trustworthy?"* In systems touching money, healthcare, contracts, or personal data, the right question is different: **what happens structurally when the model fails?**

The answer cannot depend on low temperature or polite prompt instructions. Whenever a probabilistic model interacts with external state, trust must live in the deterministic boundary surrounding it.

## Deliberation is not commit

A language model is valuable because it deliberates: it summarizes context, compares options, drafts proposals, and surfaces hypotheses. None of that should trigger immediate external side effects. The most common architectural mistake is collapsing deliberation and execution into a single step — the model "decides" and the tool immediately mutates a database or external API.

A sound architecture separates two regimes across an explicit **commit boundary**:

1. **Before the boundary (probabilistic regime):** exploration, synthesis, evidence gathering, and explicit declaration of `unknowns`.
2. **At the boundary (deterministic regime):** policy validation, authority checks, binding human approval, and idempotent execution.

## TOCTOU: silent drift between review and execution

Even systems with human-in-the-loop approval often carry a classic concurrency vulnerability: **TOCTOU** (*time-of-check to time-of-use*). The state approved by the reviewer is no longer the state executed by the system.

No sophisticated attacker is required — ordinary concurrency is enough:

1. An agent drafts an action citing two pieces of evidence.
2. A human operator reviews and approves it.
3. Between review and execution, another process alters the payload or revokes one piece of evidence.
4. The system commits using the stale approval.

The protocol-level defense is binding human approval not to an abstract record ID, but to a **canonical digest of the entire relevant context** (for instance, via RFC 8785 JSON canonicalization + SHA-256):

```text
ChallengeHash = SHA-256(
  JCS({
    artifact_sha256,
    canonical_args,
    evidence_hashes: sorted([...]),
    claim_ids: sorted([...]),
    unknowns: sorted([...]),
    policy_digest
  })
)
```

If a single byte of the artifact, arguments, evidence, or policy shifts between review and commit, the recomputed digest diverges and execution **fails closed** (`ErrStaleApproval`). There is no "close enough."

## Separation of duties and offline proof

A second failure class cannot be solved by hashing alone: self-approval. If the same agent or identity that proposes an action can also sign its release, the approval gate becomes compliance theater. Separation of duties (`proposer ≠ approver`) must be an invariant of the underlying substrate, not merely a hidden UI button.

Likewise, an ordinary row in a mutable application log is just internal narrative. For external auditability, the record must form a self-contained artifact: hash-chained entries, canonicalized and signed with asymmetric cryptography (such as Ed25519), allowing **offline** verification using only the exported public key.

## The immutability vs. erasure paradox

Regulated systems face a genuine structural tension: audit trails demand immutability (history cannot be rewritten), while privacy laws such as LGPD and GDPR require erasing personal data on request (*right to be forgotten*).

Relaxing immutability destroys audit integrity; refusing erasure violates privacy. The classic cryptographic resolution separates **chain integrity** from **content access** through *crypto-shredding*:

| Layer | What remains | Effect after key erasure |
| :--- | :--- | :--- |
| **Public envelope / ledger** | Structural metadata, hash chain, signatures | The chain remains mathematically verifiable |
| **Sensitive payload (PII)** | Encrypted under a scoped `(tenant_id, subject_id)` key | Personal data becomes cryptographically unrecoverable |

Proof that a decision followed a valid policy survives; exposure of the data subject ceases to exist.

## Conclusion

Deterministic trust is not gratuitous distrust of AI. It is respect for the fact that probabilistic models are strong proposal engines and poor invariant guardians. The model may deliberate in natural language; the commit boundary must speak contract, hash, and signature.
